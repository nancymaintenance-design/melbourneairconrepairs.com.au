import { readFile } from 'node:fs/promises';
import { load } from 'cheerio';
import type { CheerioAPI } from 'cheerio';
import { isText } from 'domhandler';
import { brand, email, phone, phoneLink, img, nav, owners, ownerPath, points, route, t } from './content.ts';
import type { Locale, Text } from './content.ts';
import { escape, form, link, value } from './layout.ts';
import { homeBrands } from './home-brands.ts';
import { homeLocation } from './home-location.ts';
import { equipmentServices } from './equipment-services.ts';
import { getServiceContent } from './service-content.ts';
import { buildServiceDetail } from './service-detail.ts';
import { buildEquipmentDetails } from './equipment-detail.ts';
import { buildServiceCategory } from './service-category.ts';
import { equipmentDetailPath, equipmentServiceSlugs, resolveEquipmentLinks } from './service-destinations.ts';
import { equipment } from './equipment-data.ts';
import { buildServiceAreas } from './service-areas.ts';
import { buildServiceAreaRegions } from './service-area-region.ts';
import { serviceAreas, serviceAreaPath } from './service-areas-data.ts';
import { buildAdviceHub, buildAdviceTopics } from './advice-hub.ts';
import { buildAdviceDetails } from './advice-detail.ts';
import { buildFaqHub } from './faq-hub.ts';
import { buildContactPage } from './contact-page.ts';
import { buildAboutPage } from './about-page.ts';
import { withVisibleBreadcrumbs } from './visible-breadcrumbs.ts';
import dictionary from './translations.json' with {type:'json'};

type Schema = Record<string,unknown>;
export interface Page { path:string; title:string; description:string; image:string; html:string; parent?:string; schema?:Schema; }
const translations: Record<string,string> = {
  ...dictionary,
  'Our services':'我们的服务',
  'Melbourne service areas':'墨尔本服务地区',
  'See more advice ↗':'查看更多指南 ↗'
};
const publicCopy: Record<string,string> = {
  'The design intent is to show how the team moves from the occupied space to the equipment, plant room and long-term service plan.':'We look at the space, the equipment serving it and the work needed to keep it operating.',
  'We confirm the suburb, system, access and urgency before booking. The list focuses on serviceable Melbourne districts rather than creating a page for every postcode.':'We confirm the suburb, system, access and urgency before booking. Explore our six Melbourne service areas below.',
  'Use symptoms, equipment and purchasing situations to understand the next sensible step—without treating a forum answer or a single error code as a final diagnosis.':'Start with the symptoms, equipment and type of work you need. These guides explain what to record and where to go next.',
  'A symptom is the start of diagnosis—not the diagnosis.':'Start with what you can observe.',
  '“Not cooling” can involve airflow, controls, fans, compressors or a confirmed refrigerant leak. “Water inside” belongs first to condensate and drainage checks. The service page should explain the checks before recommending parts.':'Poor cooling may involve airflow, controls, fans, compressors or the refrigerant circuit. For water indoors, start with condensate and drainage. A diagnosis helps determine the repair scope.'
};
const serviceAnchors: Record<string,string> = {
  residential:'residential-hvac',commercial:'commercial-hvac',industrial:'industrial-hvac',
  'wall-split':'residential-hvac','floor-console':'residential-hvac','multi-split':'residential-hvac',ducted:'residential-hvac',
  cassette:'commercial-hvac',vrf:'commercial-hvac',rooftop:'commercial-hvac','ahu-fcu':'commercial-hvac',bms:'optimisation',
  chiller:'industrial-hvac','plant-room':'industrial-hvac',condensate:'repairs'
};

function translate($: CheerioAPI, locale: Locale) {
  const keep = locale === 'en' ? 'en' : 'zh';
  const drop = locale === 'en' ? 'zh' : 'en';
  const alreadyTranslated = new Set($('.lang-' + keep).toArray());
  $('.lang-' + drop).remove();
  $('main').find('*').each((_index, element) => {
    $(element).contents().each((_i, node) => {
      if (!isText(node) || alreadyTranslated.has(element)) return;
      const key = node.data.trim().replace(/\s+/g,' ');
      const newText = locale === 'zh' ? translations[key] : publicCopy[key];
      if (newText) node.data = node.data.replace(node.data.trim(),newText);
    });
    const alt = $(element).attr('alt');
    if (alt && locale === 'zh' && translations[alt]) $(element).attr('alt',translations[alt]);
  });
  $('.lang-' + keep).removeClass('lang-' + keep);
  $('.workflow-step small').remove();
}

function normaliseLinks($: CheerioAPI, locale: Locale) {
  $('main [href]').each((_i, element)=>{
    const anchor = $(element);
    const href = anchor.attr('href') ?? '';
    const match = /^([a-z]+)\.html(?:#(.+))?$/.exec(href);
    if (!match) return;
    const [,slug,fragment] = match;
    const path = nav.find(item => item.slug === slug)?.path;
    if (!path) throw new Error('Unmapped link ' + href);
    if (slug === 'services' && fragment) anchor.attr('href',route(equipmentServiceSlugs[fragment] ? equipmentDetailPath(fragment) : ownerPath(serviceAnchors[fragment] ?? fragment),locale));
    else if (slug === 'advice' && fragment) anchor.attr('href',route('/advice/' + fragment + '/',locale));
    else anchor.attr('href',route(path,locale) + (fragment ? '#' + fragment : ''));
  });
  $('main img').each((_i, element)=>{
    const image = $(element);
    const src = image.attr('src');
    if (src) image.attr({src:src.startsWith('/') ? src : '/' + src, loading:'lazy', decoding:'async'});
  });
  $('[style*="assets/images/"]').each((_i,element)=>{ $(element).attr('style',($(element).attr('style') ?? '').replace(/(?<!\/)assets\/images\//g,'/assets/images/')); });
}

// Frame source photography separately from the text and controls baked into the design mockups.
type ImageCrop = readonly [sourceWidth: number, sourceHeight: number, x: number, y: number, width: number, height: number];
type HomePhoto = { name: string; crop?: ImageCrop };

const scenarioCovers: [name:string, alt:Text][] = [
  ['home-cover-residential',['Wall split air conditioner in a townhouse lounge','联排住宅客厅内的壁挂式分体空调']],
  ['home-cover-commercial',['Ceiling cassette air conditioner in a commercial corridor','商业场所走廊的天花吸顶式空调']],
  ['home-cover-industrial',['Rooftop chillers at an industrial facility','工业设施屋顶的冷水机组']]
];
const guidePhotos: Record<string, HomePhoto> = {
  'one-room':{name:'home-guide-room'},
  dripping:{name:'home-guide-dripping'},
  'cassette-leak':{name:'home-guide-cassette-leak'},
  'vrf-fault':{name:'advice-04'},
  zoning:{name:'home-guide-zoning'},
  'repair-replace':{name:'home-guide-replacement'},
  'pump-room':{name:'home-guide-pumps'},
  'chilled-water':{name:'home-guide-chilled-water'},
  bms:{name:'home-guide-bms'},
  ppm:{name:'home-guide-maintenance'}
};

function homePhoto(photo: HomePhoto, className: string) {
  let framing = '';
  if (photo.crop) {
    const [sourceWidth,sourceHeight,x,y,width,height] = photo.crop;
    framing = ` style="--source-ratio:${sourceWidth / sourceHeight};--crop-w:${width / sourceWidth};--crop-h:${height / sourceHeight};--crop-x:${(x + width / 2) / sourceWidth};--crop-y:${(y + height / 2) / sourceHeight}"`;
  }
  return `<div class="home-photo ${className}${photo.crop ? ' is-cropped' : ''}" aria-hidden="true"${framing}><img src="${img(photo.name)}" alt="" loading="lazy" decoding="async"></div>`;
}

function homeBackgroundPicture(name: string, priority = false) {
  return `<picture>
    <source media="(max-width: 1100px) and (orientation: portrait)" srcset="${img(name + '-mobile')}" width="941" height="1672">
    <img src="${img(name)}" alt="" width="1672" height="941" ${priority ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>
  </picture>`;
}

const circuit: Text[] = [
  ['Supply water','供水'],['Pump','水泵'],['Coil & heat exchange','盘管换热'],
  ['Air delivery','送风'],['Return water','回水'],['Chiller','主机']
];
const sceneSteps: { className:string; segments:Text[]; label:Text }[] = [
  {className:'residential',segments:[['Return air','回风'],['Refrigerant circuit','冷媒回路'],['Condensate drain','冷凝水排水']],label:['Wall split operating paths','壁挂分体机运行路径']},
  {className:'commercial',segments:[['Four-way airflow','四向送风'],['VRF branch','VRF 支路'],['Tenant zones','租户分区']],label:['Office air delivery and VRF branches','办公室送风与 VRF 支路']},
  {className:'industrial',segments:circuit,label:['Chilled-water system sequence','冷冻水系统运行序列']}
];

function sceneSequence($: CheerioAPI, locale: Locale) {
  for (const scene of sceneSteps) {
    const nodes = scene.segments.map((item,index) => `<li><span aria-hidden="true">${String(index + 1).padStart(2,'0')}</span>${value(item,locale)}</li>`).join('');
    const industrial = scene.className === 'industrial';
    const diagram = industrial ? `<p class="process-indicator">${value(['BMS sequence ·','楼控序列 ·'],locale)} <span>${value(circuit[0],locale)}</span></p>` : '';
    const sceneSection = $(`.scene-section.${scene.className}`);
    sceneSection.prepend(`<div class="home-photo scene-photo" aria-hidden="true">${homeBackgroundPicture('home-scene-' + scene.className)}</div>`);
    sceneSection.find('.scene-copy').append(`<div class="scene-sequence sequence-${scene.className}" aria-label="${value(scene.label,locale)}"><p class="sequence-label">${value(scene.label,locale)}</p><div class="sequence-track" aria-hidden="true"><i></i><b></b></div><ol>${nodes}</ol>${diagram}</div>`);
  }
}

function hotspots($: CheerioAPI, locale: Locale) {
  $('.hotspot-panel').remove();
  $('.insight-card').each((_i, element)=>{
    const article = $(element);
    const system = article.attr('data-system') ?? '';
    const items = points[system].map(item=>({
      ...item,
      service:owners.find(entry=>entry.slug === item.link)!
    }));
    const owner = owners.find(item => item.slug === system + '-hvac')!;
    const photo = {name:'home-detail-' + system};
    const pin = (index: number) => system + '-point-' + (index + 1);
    const title = article.find('.insight-title').text();
    article.html(`<div class="equipment-visual">${homePhoto(photo,'equipment-photo')}
      <h3 class="insight-title">${escape(title)}</h3>
      ${items.map((item,index)=>`<div class="equipment-point" data-position="${index + 1}">
        <a class="hotspot" aria-label="${index + 1} ${value(item.name,locale)}" href="#${pin(index)}" data-pos="${index + 1}">${index + 1}</a>
        <a class="hotspot-callout" href="${route(ownerPath(item.link),locale)}" aria-label="${value(item.name,locale)} · ${value(item.service.name,locale)}">
          <span>${value(item.name,locale)}</span><span class="hotspot-arrow" aria-hidden="true">→</span>
        </a>
      </div>`).join('')}
      </div><div class="point-list">
      ${items.map((item,index)=>`<details id="${pin(index)}" data-point="${index + 1}"${index === 0 ? ' open' : ''}>
        <summary><span>${index + 1}</span>${value(item.name,locale)}</summary><p>${value(item.description,locale)}</p>
        ${link([item.service.name[0] + ' ↗', item.service.name[1] + ' ↗'],ownerPath(item.link),locale)}
      </details>`).join('')}
      ${link([owner.name[0] + ' ↗',owner.name[1] + ' ↗'],ownerPath(owner.slug),locale,'group-link')}
      </div>`);
  });
}

function home($: CheerioAPI, locale: Locale, heroImage: string) {
  $('.hero-media').html(homeBackgroundPicture(heroImage,true));
  $('.scenario-card').each((index, element)=>{
    const owner = owners[index];
    const card = $(element);
    card.find('h3').wrapInner(`<a class="scenario-entry" href="${route(ownerPath(owner.slug),locale)}"></a>`);
    card.find('.eyebrow').remove();
    const [name,alt] = scenarioCovers[index];
    card.children('img').attr({src:img(name),alt:t(alt,locale)});
  });
  $('.systems-rail-shell').attr({tabindex:'0','aria-label':value(['Scrollable equipment list','可横向滚动的设备列表'],locale),role:'region'});
  const equipmentCategories = {residential:['Residential','住宅'],commercial:['Commercial','商业'],industrial:['Industrial and plant','工业与机房']} satisfies Record<string,Text>;
  $('.systems-rail').html(equipment.map((item,index)=>
    `<article class="system-chip"><span class="num">${String(index+1).padStart(2,'0')} · ${value(equipmentCategories[item.category],locale)}</span><div><h3>${value(item.name,locale)}</h3><p>${value(item.scope[0],locale)}</p></div>${link(['View '+item.name[0]+' services ↗','查看'+item.name[1]+'服务 ↗'],equipmentDetailPath(item.id),locale)}</article>`).join(''));
  $('.area-node').each((index,element)=>{ $(element).wrapInner(`<a href="${route(serviceAreaPath(serviceAreas[index]),locale)}"></a>`); });
  $('#advice .advice-card').each((_index, element)=>{
    const slug = ($(element).attr('href') ?? '').split('/').at(-2) ?? '';
    const photo = guidePhotos[slug];
    if (photo) $(element).children('img').replaceWith(homePhoto(photo,'advice-photo'));
  });
  $('#advice .advice-grid').after(`<div class="advice-actions">${link(['Browse our HVAC insights ↗','浏览暖通空调资讯 ↗'],'/advice/',locale,'btn-primary')}${link(['HVAC service FAQs ↗','暖通空调服务常见问题 ↗'],'/faq/',locale,'service-pill')}</div>`);
  // Melbourne skyline photograph by Tat Linh Nguyen, Unsplash photo WOAZdNBePzc.
  $('.area-media').html(homePhoto({name:'home-areas-skyline-wide'},'area-photo'));
  $('#workflow').after(homeBrands(locale));
  $('#contact').after(homeLocation(locale));
  $('#contact').prepend(`<div class="contact-photo" aria-hidden="true">${homeBackgroundPicture('home-contact-hvac')}</div>`);
  $('.contact p').filter((_i,element)=>$(element).text().includes(email)).html(`<a href="${phoneLink}"><strong>${phone}</strong></a><br><a href="mailto:${email}">${email}</a>`);
  sceneSequence($,locale);
  hotspots($,locale);
}

export async function buildPages(locale: Locale): Promise<Page[]> {
  const result: Page[] = [
    ...owners.map(owner=>owner.slug.endsWith('-hvac') ? buildServiceCategory(owner,locale) : buildServiceDetail(owner,getServiceContent(owner.slug),locale)),
    ...buildEquipmentDetails(locale)
  ];
  for (const item of nav) {
    if (item.slug === 'services') {
      const title = t(item.title,locale);
      const description = t(item.description,locale);
      result.push({path:item.path,title,description,image:item.image,html:equipmentServices(locale),parent:'/',
        schema:{'@type':'Service',name:title,serviceType:t(['Air conditioning and HVAC services','空调与暖通服务'],locale),description,
          provider:{'@type':'LocalBusiness',name:brand,telephone:'+61425170688'},areaServed:{'@type':'City',name:'Melbourne'}}});
      continue;
    }
    if (item.slug === 'areas') {
      result.push(buildServiceAreas(locale), ...buildServiceAreaRegions(locale));
      continue;
    }
    if (item.slug === 'advice') {
      result.push(buildAdviceHub(locale), ...buildAdviceTopics(locale), ...buildAdviceDetails(locale));
      continue;
    }
    if (item.slug === 'faq') {
      result.push(buildFaqHub(locale));
      continue;
    }
    if (item.slug === 'contact') {
      result.push(buildContactPage(locale));
      continue;
    }
    if (item.slug === 'about') {
      result.push(buildAboutPage(locale));
      continue;
    }
    const $ = load(await readFile(new URL('./templates/' + item.slug + '.html',import.meta.url),'utf-8'));
    translate($,locale);
    normaliseLinks($,locale);
    if (item.slug === 'index') home($,locale,item.image);
    if (item.slug === 'index') $('#enquiryForm').replaceWith(form(locale));
    $('.map-shell').addClass('office-map');
    $('.page-hero-media').each((_i,element)=>{ $(element).removeAttr('style').html(`<img src="${img(item.image)}" alt="" fetchpriority="high">`); });
    $('.section-title + .section-lead').filter((_i,element)=>$(element).text().trim()==='').remove();
    $('svg, .icon, .map-pin').attr('aria-hidden','true');
    const html = $('main').html() ?? '';
    result.push({path:item.path,title:t(item.title,locale),description:t(item.description,locale),image:item.image,html});
  }
  const pages = result.map(page=>({...page,html:resolveEquipmentLinks(page.html)}));
  return pages.map(page=>({...page,html:withVisibleBreadcrumbs(page,locale,pages)}));
}



