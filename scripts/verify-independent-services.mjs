import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'cheerio';
import { brand, img, ownerPath, owners, phone, phoneLink, route, t } from '../src/content.ts';
import { equipmentDetailContent, independentEquipment } from '../src/equipment-detail-data.ts';
import { equipmentDetailPath, equipmentServiceSlugs } from '../src/service-destinations.ts';
import { imageDimensions } from '../src/image-dimensions.ts';
import { getEquipmentDelivery } from '../src/equipment-delivery.ts';
import { getEquipmentLedger } from '../src/equipment-ledger.ts';

const root = fileURLToPath(new URL('../',import.meta.url));
const dist = resolve(root,'dist');
const reportDir = resolve(root,'../reports');
const languages = {en:'en-AU',zh:'zh-Hans'};
const locales = Object.keys(languages);
const categoryCounts = {residential:6,commercial:6,industrial:6};
const docs = new Map();
const checkedAssets = new Set();
const checkedLinks = new Set();
const pageReports = [];
const headingSet = new Set();
const titleSet = new Set();
const descriptionSet = new Set();
const articleHashes = new Set();
const deliveryHashes = new Set();
const categoryReports = [];
const detailStylesheet = '/assets/equipment-service-detail.css';
const text = value=>value.replace(/\s+/g,' ').trim();
const words = value=>value.match(/[A-Za-z0-9]+(?:[’'-][A-Za-z0-9]+)*/g)?.length ?? 0;
const han = value=>value.match(/\p{Script=Han}/gu)?.length ?? 0;
const htmlPath = path=>join(dist,decodeURIComponent(path).replace(/^\//,''),...(path.endsWith('/')?['index.html']:[]));
const robotFile = await readFile(join(dist,'robots.txt'),'utf8');
const previewNoindex = /^Disallow:\s*\/$/m.test(robotFile);
let origin;

async function document(path) {
  if (!docs.has(path)) docs.set(path,readFile(htmlPath(path),'utf8').then(html=>load(html)));
  return docs.get(path);
}

function assertUnique(set,value,label) {
  assert.ok(value,label+' is empty');
  assert.ok(!set.has(value),label+' duplicates another equipment page: '+value);
  set.add(value);
}

function verifyMetadata($,path,locale,heading,description,image) {
  assert.equal($('html').attr('lang'),languages[locale],path+' language');
  assert.equal($('h1').length,1,path+' exactly one H1');
  assert.equal(text($('main h1').text()),heading,path+' core service H1');
  assert.equal($('head title').text(),heading+' | '+brand,path+' page title');
  assert.equal($('meta[name="description"]').attr('content'),description,path+' description');
  assert.equal($('link[rel="canonical"]').length,1,path+' one canonical');
  const canonical = new URL($('link[rel="canonical"]').attr('href'));
  origin ??= canonical.origin;
  assert.equal(canonical.origin,origin,path+' common site origin');
  assert.equal(canonical.pathname+canonical.search+canonical.hash,path,path+' self canonical, no fragment');
  assert.ok(!canonical.hash,path+' fragment canonical');
  const englishPath = path.replace(/^\/zh(?=\/)/,'');
  const expectedAlternates = {'en-AU':origin+englishPath,'zh-Hans':origin+route(englishPath,'zh'),'x-default':origin+englishPath};
  assert.equal($('head link[rel="alternate"][hreflang]').length,3,path+' language alternative count');
  for (const [lang,href] of Object.entries(expectedAlternates)) {
    assert.equal($('head link[rel="alternate"][hreflang="'+lang+'"]').attr('href'),href,path+' hreflang '+lang);
  }
  assert.equal($('meta[property="og:image"]').attr('content'),origin+img(image),path+' OG equipment image');
  assert.equal($('meta[name="twitter:image"]').attr('content'),origin+img(image),path+' Twitter equipment image');
  assert.equal($('link[rel="preload"][as="image"]').length,1,path+' hero preload count');
  assert.equal($('link[rel="preload"][as="image"]').attr('href'),img(image),path+' correct hero preload');
  const robots = $('meta[name="robots"]').attr('content') ?? '';
  if (previewNoindex) {
    assert.match(robots,/\bnoindex\b/,path+' local preview noindex');
    assert.match(robots,/\bnofollow\b/,path+' local preview nofollow');
  } else {
    assert.equal(canonical.protocol,'https:',path+' indexable build must use HTTPS');
    assert.ok(!/\bnoindex\b/.test(robots),path+' production unexpectedly noindex');
    assert.match(robotFile,/Allow:\s*\//,path+' production robots allow');
  }
  return canonical;
}

function verifyIds($,path) {
  const ids = $('[id]').toArray().map(el=>$(el).attr('id'));
  assert.ok(ids.every(Boolean),path+' empty HTML id');
  assert.equal(new Set(ids).size,ids.length,path+' duplicate HTML ids');
}

async function verifyAsset(reference,base) {
  if (!reference || /^(?:data:|blob:|#)/.test(reference)) return;
  const url = new URL(reference,base);
  if (url.origin!==origin) return;
  const path = decodeURIComponent(url.pathname);
  if (checkedAssets.has(path)) return;
  const file = join(dist,path.replace(/^\//,''));
  const info = await stat(file);
  assert.ok(info.isFile()&&info.size>0,'Missing or empty asset '+reference);
  checkedAssets.add(path);
  if (extname(path)==='.css') {
    const css = await readFile(file,'utf8');
    for (const match of css.matchAll(/url\(\s*(?:"([^"]+)"|'([^']+)'|([^\s)]+))\s*\)/gi)) {
      await verifyAsset(match[1]??match[2]??match[3],url);
    }
  }
}

async function verifyLinksAndAssets($,base) {
  for (const element of $('a[href]').toArray()) {
    const href = $(element).attr('href')?.trim();
    assert.ok(href&&href!=='#',base.pathname+' empty link');
    if (/^(?:mailto:|tel:)/.test(href)) continue;
    const target = new URL(href,base);
    if (target.origin!==origin) continue;
    const key = target.pathname+target.hash;
    if (checkedLinks.has(key)) continue;
    checkedLinks.add(key);
    if (extname(target.pathname)&&!target.pathname.endsWith('.html')) {
      await verifyAsset(href,base);
      continue;
    }
    const targetDoc = await document(target.pathname);
    if (target.hash) {
      const id = decodeURIComponent(target.hash.slice(1));
      assert.equal(targetDoc('[id]').filter((_,el)=>targetDoc(el).attr('id')===id).length,1,base.pathname+' broken link '+href);
    }
  }
  for (const element of $('img[src],script[src],link[rel="stylesheet"][href],link[rel="icon"][href],link[rel="preload"][href]').toArray()) {
    await verifyAsset($(element).attr('src')??$(element).attr('href'),base);
  }
  for (const element of $('[srcset]').toArray()) {
    for (const candidate of $(element).attr('srcset').split(',')) await verifyAsset(candidate.trim().split(/\s+/)[0],base);
  }
}

function verifyStylesheetScope(css) {
  const source=css.replace(/\/\*[\s\S]*?\*\//g,'');
  let prelude='';
  let quote='';
  let escaped=false;
  let ruleCount=0;
  for(const char of source){
    if(quote){
      prelude+=char;
      if(escaped)escaped=false;
      else if(char==='\\')escaped=true;
      else if(char===quote)quote='';
      continue;
    }
    if(char==='"'||char==="'"){quote=char;prelude+=char;continue;}
    if(char==='}') {prelude='';continue;}
    if(char!=='{'){prelude+=char;continue;}
    const header=prelude.trim();
    prelude='';
    if(header.startsWith('@'))continue;
    let selector='';
    let nesting=0;
    const selectors=[];
    for(const token of header){
      if(token==='('||token==='[')nesting++;
      if(token===')'||token===']')nesting--;
      if(token===','&&nesting===0){selectors.push(selector.trim());selector='';}
      else selector+=token;
    }
    selectors.push(selector.trim());
    for(const entry of selectors) assert.match(entry,/^\.equipment-service-detail(?=[\s.:#[>+~]|$)/,'Equipment detail CSS leaks outside its page scope: '+entry);
    ruleCount++;
  }
  assert.ok(ruleCount>20,'Equipment detail stylesheet contains substantial scoped presentation');
  return ruleCount;
}

function verifyDeliveryExperience($,content,item,locale,path) {
  const wrapper=$('main .equipment-service-detail');
  assert.equal(wrapper.length,1,path+' dedicated service detail experience');
  assert.equal(wrapper.attr('data-service-system'),item.id,path+' correct device experience');
  assert.equal(wrapper.attr('data-service-category'),item.category,path+' correct service category');
  assert.equal($('head link[rel="stylesheet"][href="'+detailStylesheet+'"]').length,1,path+' dedicated equipment stylesheet');
  const overview=wrapper.find('.detail-overview .service-hero-lead');
  assert.equal(overview.length,1,path+' full overview introduction');
  assert.equal(text(overview.text()),text(t(content.intro,locale)),path+' full server-rendered introduction');
  assert.equal(overview.parents('[hidden],[aria-hidden="true"]').length,0,path+' overview is not hidden');
  const delivery=getEquipmentDelivery(item.id);
  const focus=wrapper.find('.detail-focus li');
  assert.equal(focus.length,3,path+' three device engineering focus points');
  assert.deepEqual(focus.toArray().map(el=>{const label=$(el).clone();label.find('[aria-hidden]').remove();return text(label.text());}),delivery.focus.map(label=>text(t(label,locale))),path+' engineering focus belongs to this device');
  const process=wrapper.find('section#service-delivery');
  assert.equal(process.length,1,path+' visible delivery process');
  assert.equal(process.attr('aria-labelledby'),'service-delivery-title',path+' delivery section accessible name');
  const steps=process.find('.detail-delivery-steps > li');
  assert.equal(steps.length,3,path+' planning, commissioning and ongoing care phases');
  const copies=steps.toArray().map(el=>text($(el).children('p').text()));
  assert.deepEqual(copies,[delivery.planning,delivery.commissioning,delivery.care].map(copy=>text(t(copy,locale))),path+' device-specific server-rendered workflow');
  assertUnique(deliveryHashes,createHash('sha256').update(copies.join('\n')).digest('hex'),path+' delivery workflow');
  for(const step of steps.toArray()){
    assert.equal($(step).children('h3').length,1,path+' each delivery phase has a heading');
    assert.equal($(step).children('p').length,1,path+' each delivery phase has a complete paragraph');
  }
  const index=wrapper.find('details.detail-mobile-index');
  assert.equal(index.length,1,path+' native mobile contents disclosure');
  assert.equal(index.attr('open'),undefined,path+' mobile contents closed initially');
  assert.equal(index.children('summary').length,1,path+' native contents summary');
  assert.equal(index.children('nav').length,1,path+' mobile contents navigation');
  assert.ok(index.children('nav').attr('aria-label'),path+' named mobile contents navigation');
  const toc=[...content.sections.map(section=>'#'+section.id),'#service-delivery','#handover','#scope-and-quote'];
  assert.deepEqual(index.find('nav ol a').toArray().map(el=>$(el).attr('href')),toc,path+' complete mobile service contents');
  assert.deepEqual(wrapper.find('.detail-rail-index nav ol a').toArray().map(el=>$(el).attr('href')),toc,path+' matching desktop service contents');
  return {deliveryPhases:copies.length,engineeringFocusPoints:focus.length,mobileContentsEntries:toc.length,workflow:copies};
}

function verifyHeroLedger($,content,item,locale,path) {
  const data=getEquipmentLedger(item.id,content.sections);
  const ledger=$('nav.detail-service-ledger');
  assert.equal(ledger.length,1,path+' native service ledger navigation');
  assert.equal(ledger.attr('aria-labelledby'),'detail-ledger-title',path+' service ledger accessible name');
  assert.equal(ledger.find('h2#detail-ledger-title').length,1,path+' service ledger heading');
  assert.equal(text(ledger.find('h2#detail-ledger-title').text()),text(t(data.title,locale)),path+' device-specific ledger title');
  assert.equal(text($('.detail-overview-heading > h2').text()),text(t(data.overviewTitle,locale)),path+' device-specific overview title');
  assert.equal(ledger.children('ol').length,1,path+' ordered service ledger');
  const entries=ledger.children('ol').children('li');
  assert.equal(entries.length,content.sections.length,path+' ledger has every original service chapter');
  const rendered=[];
  for(const [index,element] of entries.toArray().entries()){
    const entry=$(element);
    const expected=data.items[index];
    const anchor=entry.children('a');
    assert.equal(anchor.length,1,path+' service ledger direct chapter link '+index);
    assert.equal(anchor.attr('href'),'#'+content.sections[index].id,path+' ledger chapter order '+index);
    assert.equal(anchor.attr('href'),'#'+expected.sectionId,path+' ledger source chapter '+index);
    assert.equal($('section.service-chapter').filter((_,el)=>$(el).attr('id')===expected.sectionId).length,1,path+' ledger resolves to a full chapter '+expected.sectionId);
    const copy=anchor.children('.detail-ledger-copy');
    assert.equal(copy.length,1,path+' concise ledger service copy '+index);
    assert.equal(copy.children('strong').length,1,path+' ledger service title '+index);
    assert.equal(copy.children('span').length,1,path+' ledger service summary '+index);
    const title=text(copy.children('strong').text());
    const summary=text(copy.children('span').text());
    assert.equal(title,text(t(expected.title,locale)),path+' device service title '+index);
    assert.equal(summary,text(t(expected.summary,locale)),path+' device service summary '+index);
    const number=anchor.children('.detail-ledger-number');
    assert.equal(number.text(),String(index+1).padStart(2,'0'),path+' ledger numbering '+index);
    assert.equal(number.attr('aria-hidden'),'true',path+' decorative ledger number '+index);
    const arrow=anchor.children('img.detail-ledger-arrow');
    assert.equal(arrow.length,1,path+' external ledger arrow image '+index);
    assert.match(arrow.attr('src')??'',/^\/assets\/icons\/[^/]+\.svg$/,path+' real vector arrow asset '+index);
    assert.equal(arrow.attr('alt'),'',path+' decorative arrow alternative '+index);
    assert.equal(arrow.attr('aria-hidden'),'true',path+' decorative arrow hidden from screen readers '+index);
    rendered.push({sectionId:expected.sectionId,title,summary});
  }
  const directPhone=$('.service-hero-actions > a.detail-hero-phone');
  assert.equal(directPhone.length,1,path+' direct hero phone action');
  assert.equal(directPhone.attr('href'),phoneLink,path+' hero telephone target');
  assert.equal(text(directPhone.text()),phone,path+' visible hero telephone number');
  const project=$('.service-hero-actions > a.detail-project-link');
  assert.equal(project.length,1,path+' primary project enquiry action');
  const enquiry=new URL(project.attr('href'),origin);
  assert.equal(enquiry.origin,origin,path+' same-site primary enquiry');
  assert.equal(enquiry.pathname,route('/contact/',locale),path+' primary enquiry preserves locale');
  assert.equal(enquiry.hash,'#enquiryForm',path+' primary enquiry points to form');
  assert.equal(enquiry.searchParams.get('system'),item.id,path+' primary enquiry device');
  assert.equal(enquiry.searchParams.get('audience'),item.category,path+' primary enquiry category');
  assert.equal(enquiry.searchParams.get('source'),'service-'+item.id,path+' primary enquiry provenance');
  const serviceIntents=['installation','repairs','maintenance','replacement','optimisation'];
  assert.equal(enquiry.searchParams.get('service'),serviceIntents.includes(item.owner)?item.owner:null,path+' primary enquiry service context');
  const image=$('.detail-hero-visual > img.service-hero-image');
  assert.equal(image.length,1,path+' real hero equipment photograph');
  const candidates=(image.attr('srcset')??'').split(',').map(candidate=>candidate.trim().split(/\s+/));
  assert.ok(candidates.length>=2,path+' responsive equipment photograph candidates');
  assert.ok(candidates.every(([src,size])=>src.startsWith('/assets/images/')&&/^\d+w$/.test(size)),path+' valid responsive equipment image descriptors');
  assert.ok(candidates.some(([src])=>src===img(item.image)),path+' native equipment photograph remains a candidate');
  assert.ok(candidates.some(([,size])=>Number(size.slice(0,-1))<imageDimensions[item.image][0]),path+' smaller responsive equipment photograph');
  assert.ok(image.attr('sizes'),path+' responsive equipment photograph sizes');
  return {ledgerTitle:text(t(data.title,locale)),overviewTitle:text(t(data.overviewTitle,locale)),ledgerEntries:rendered,heroEnquiry:enquiry.pathname+enquiry.search+enquiry.hash,heroTelephone:phoneLink};
}

function verifyStructuredData($,canonical,item,heading,locale) {
  const nodes = $('script[type="application/ld+json"]').toArray().flatMap(element=>{
    const data=JSON.parse($(element).text());
    return data['@graph']??[data];
  });
  const services=nodes.filter(node=>node['@type']==='Service');
  assert.equal(services.length,1,canonical.pathname+' one Service schema');
  assert.equal(services[0].name,heading,canonical.pathname+' schema core service');
  assert.equal(services[0].serviceType,t(item.name,locale),canonical.pathname+' schema equipment type');
  assert.equal(services[0].url,canonical.href,canonical.pathname+' schema URL');
  assert.equal(services[0].inLanguage,languages[locale],canonical.pathname+' schema language');
  assert.equal(services[0].provider?.name,brand,canonical.pathname+' schema provider');
  const breadcrumb=nodes.filter(node=>node['@type']==='BreadcrumbList');
  assert.equal(breadcrumb.length,1,canonical.pathname+' breadcrumb schema');
  const expected=['/','/services/',ownerPath(item.category+'-hvac'),equipmentDetailPath(item.id)].map(path=>origin+route(path,locale));
  assert.deepEqual(breadcrumb[0].itemListElement.map(entry=>entry.item),expected,canonical.pathname+' four-level breadcrumb');
  assert.deepEqual(breadcrumb[0].itemListElement.map(entry=>entry.position),[1,2,3,4],canonical.pathname+' breadcrumb order');
  assert.equal($('.service-breadcrumbs li').length,4,canonical.pathname+' visible breadcrumb length');
  assert.deepEqual($('.service-breadcrumbs a').toArray().map(el=>$(el).attr('href')),expected.map(href=>new URL(href).pathname),canonical.pathname+' visible breadcrumb routes');
  assert.equal($('.service-breadcrumbs a[aria-current="page"]').attr('href'),canonical.pathname,canonical.pathname+' current breadcrumb');
}

function verifyContent($,content,item,locale,path) {
  const chapters=$('section.service-chapter');
  assert.ok(chapters.length>=3,path+' substantial service chapters');
  assert.deepEqual(chapters.toArray().map(el=>$(el).attr('id')),content.sections.map(section=>section.id),path+' independently rendered chapters');
  const article=$('.service-article').clone();
  article.find('.service-reading').remove();
  const body=text(article.text());
  assertUnique(articleHashes,createHash('sha256').update(body).digest('hex'),path+' primary content');
  for (const chapter of content.sections) {
    const block=chapters.filter((_,el)=>$(el).attr('id')===chapter.id);
    assert.equal(text(block.find('.service-chapter-heading h2').text()),t(chapter.title,locale),path+' chapter topic '+chapter.id);
    assert.ok(block.find('.service-work-part').length>=2,path+' developed scope '+chapter.id);
    assert.deepEqual(block.find('.service-work-part p').toArray().map(el=>text($(el).text())),chapter.work.map(part=>text(t(part.text,locale))),path+' server-rendered service text '+chapter.id);
    assert.equal(text(block.find('.service-benefit').text()),text(t(chapter.benefit,locale)),path+' client benefit '+chapter.id);
  }
  assert.equal(text($('.service-subtitle').text()),text(t(content.subtitle,locale)),path+' long-tail subtitle');
  assert.equal(text($('.service-quote h2').text()),text(t(content.quote.title,locale)),path+' system-specific quote');
  assert.equal(text($('.service-handover h2').text()),text(t(content.handover.title,locale)),path+' system-specific handover');
  assert.ok($('.service-quote li').length>=3,path+' quote scope detail');
  assert.ok($('.service-handover li').length>=3,path+' handover checks');
  const hero=$('img.service-hero-image');
  assert.equal(hero.length,1,path+' photographic hero');
  assert.equal(hero.attr('src'),img(item.image),path+' matching equipment photograph');
  assert.equal(hero.attr('alt'),t(item.alt,locale),path+' meaningful device photograph alternative');
  assert.ok(text(hero.attr('alt')).length>12,path+' meaningful equipment image description');
  assert.equal(hero.parents('[aria-hidden="true"]').length,0,path+' equipment photograph is not decorative');
  const dimensions=imageDimensions[item.image];
  assert.ok(dimensions?.[0]>=960&&dimensions?.[1]>=500,path+' native image dimensions');
  assert.deepEqual([Number(hero.attr('width')),Number(hero.attr('height'))],dimensions,path+' image aspect metadata');
  assert.equal(hero.attr('fetchpriority'),'high',path+' hero loading priority');
  assert.notEqual(hero.attr('loading'),'lazy',path+' eager hero');
  const intentLinks=$('.service-hero-actions a,.service-inline-cta,.service-rail-contact a').toArray().map(el=>$(el).attr('href')).filter(href=>href.includes('/contact/'));
  assert.ok(intentLinks.length>=2,path+' contact routes');
  for(const href of intentLinks){
    const query=new URL(href,'https://local.test').searchParams;
    assert.equal(query.get('system'),item.id,path+' equipment enquiry context');
    assert.equal(query.get('audience'),item.category,path+' audience enquiry context');
  }
  const renderedWords=words(body);
  const renderedHan=han(body);
  if(locale==='en') assert.ok(renderedWords>=400,path+' substantive independent service content: '+renderedWords+' words');
  else assert.ok(renderedHan>=600,path+' substantive Chinese service content: '+renderedHan+' Han characters');
  return {englishWords:renderedWords,chineseCharacters:renderedHan,chapterCount:chapters.length};
}

assert.equal(independentEquipment.length,18,'18 equipment services');
assert.equal(equipmentDetailContent.length,18,'18 independent content definitions');
assert.deepEqual(new Set(equipmentDetailContent.map(content=>content.equipmentId)),new Set(independentEquipment.map(item=>item.id)),'equipment/content coverage');
assert.equal(new Set(Object.values(equipmentServiceSlugs)).size,18,'distinct descriptive URL slugs');

for (const item of independentEquipment) {
  const content=equipmentDetailContent.find(entry=>entry.equipmentId===item.id);
  const englishPath=equipmentDetailPath(item.id);
  assert.match(englishPath,/^\/services\/[a-z0-9-]+\/$/,item.id+' independent URL without query/fragment');
  assert.ok(!owners.some(owner=>ownerPath(owner.slug)===englishPath),item.id+' does not reuse category/generic page URL');
  for(const locale of locales){
    const path=route(englishPath,locale);
    const $=await document(path);
    const heading=t(content.heading,locale);
    const description=t(content.subtitle,locale);
    assertUnique(headingSet,heading,path+' H1');
    assertUnique(titleSet,$('head title').text(),path+' title');
    assertUnique(descriptionSet,$('meta[name="description"]').attr('content'),path+' description');
    const canonical=verifyMetadata($,path,locale,heading,description,item.image);
    verifyIds($,path);
    verifyStructuredData($,canonical,item,heading,locale);
    const experience=verifyDeliveryExperience($,content,item,locale,path);
    const ledger=verifyHeroLedger($,content,item,locale,path);
    const metrics=verifyContent($,content,item,locale,path);
    await verifyLinksAndAssets($,canonical);
    pageReports.push({equipmentId:item.id,category:item.category,locale,path,canonical:canonical.href,h1:heading,title:$('head title').text(),description,hero:img(item.image),...metrics,...experience,...ledger});
  }
}

for(const locale of locales){
  const hubPath=route('/services/',locale);
  const hub=await document(hubPath);
  const cards=hub('[data-equipment-card]');
  assert.equal(cards.length,18,hubPath+' equipment card count');
  const ctas=cards.toArray().map(el=>hub(el).find('a.equipment-cta').attr('href'));
  assert.equal(new Set(ctas).size,18,hubPath+' each equipment CTA has its own URL');
  for(const item of independentEquipment){
    const card=cards.filter((_,el)=>hub(el).attr('id')===item.id);
    const expected=route(equipmentDetailPath(item.id),locale);
    assert.equal(card.length,1,hubPath+' equipment card '+item.id);
    assert.equal(card.find('.equipment-cta').attr('href'),expected,hubPath+' CTA '+item.id);
    assert.equal(card.find('h3 a').attr('href'),expected,hubPath+' linked heading '+item.id);
    assert.equal(hub('.equipment-jump-links .equipment-system-links a').filter((_,el)=>hub(el).attr('href')===expected).length,1,hubPath+' direct equipment navigation '+item.id);
  }
  await verifyLinksAndAssets(hub,new URL(hubPath,origin));
  for(const [category,count] of Object.entries(categoryCounts)){
    const path=route(ownerPath(category+'-hvac'),locale);
    const $=await document(path);
    const systems=independentEquipment.filter(item=>item.category===category);
    assert.equal(systems.length,count,path+' source category count');
    assert.equal($('.service-system-card').length,count,path+' overview summary count');
    const allowedContext={residential:[],commercial:['commercial-projects'],industrial:['industrial-sites']}[category];
    const overviewChapters=$('.service-chapter').toArray().map(el=>$(el).attr('id'));
    assert.ok(overviewChapters.every(id=>allowedContext.includes(id)),path+' overview contains only site context, not bundled device chapters');
    assert.equal($('h1').length,1,path+' category H1');
    for(const item of systems){
      const summary=$('.service-system-card').filter((_,el)=>$(el).attr('id')===item.id);
      assert.equal(summary.length,1,path+' legacy bookmark summary '+item.id);
      assert.equal(summary.find('a.service-system-link').attr('href'),route(equipmentDetailPath(item.id),locale),path+' independent child '+item.id);
    }
    await verifyLinksAndAssets($,new URL(path,origin));
    categoryReports.push({locale,category,path,systems:count});
  }
}

const sitemap=load(await readFile(join(dist,'sitemap.xml'),'utf8'),{xmlMode:true});
const sitemapLocations=sitemap('url > loc').toArray().map(el=>sitemap(el).text());
for(const page of pageReports){
  assert.equal(sitemapLocations.filter(loc=>loc===page.canonical).length,1,page.path+' discoverable in sitemap once');
}

let htmlCount=0;
let oldTargetCount=0;
let scopedExperiencePages=0;
const expectedExperienceFiles=new Set(pageReports.map(page=>htmlPath(page.path)));
const oldOwners=new Set(['residential-hvac','commercial-hvac','industrial-hvac','optimisation']);
const equipmentIds=new Set(independentEquipment.map(item=>item.id));
async function scanRendered(directory){
  for(const entry of await readdir(directory,{withFileTypes:true})){
    const file=join(directory,entry.name);
    if(entry.isDirectory()){await scanRendered(file);continue;}
    if(!entry.name.endsWith('.html'))continue;
    htmlCount++;
    const $=load(await readFile(file,'utf8'));
    const experience=$('.equipment-service-detail');
    const stylesheet=$('head link[rel="stylesheet"][href="'+detailStylesheet+'"]');
    if(expectedExperienceFiles.has(file)){
      assert.equal(experience.length,1,file+' independent equipment experience marker');
      assert.equal(stylesheet.length,1,file+' independent equipment stylesheet');
      scopedExperiencePages++;
    }else{
      assert.equal(experience.length,0,file+' unrelated page must not use equipment detail experience');
      assert.equal(stylesheet.length,0,file+' equipment detail CSS must not affect unrelated pages');
    }
    for(const el of $('a[href]').toArray()){
      const href=$(el).attr('href');
      if(!href||href.startsWith('#'))continue;
      const url=new URL(href,origin);
      if(url.origin!==origin)continue;
      const match=/^\/(?:zh\/)?services\/([^/]+)\/$/.exec(url.pathname);
      if(match&&oldOwners.has(match[1])&&equipmentIds.has(url.hash.slice(1))){
        oldTargetCount++;
        assert.fail(file+' still links to bundled equipment target '+href);
      }
    }
  }
}
await scanRendered(dist);
assert.equal(scopedExperiencePages,36,'only the 36 equipment detail pages use their dedicated stylesheet and experience');
const scopedCssRules=verifyStylesheetScope(await readFile(join(dist,detailStylesheet.slice(1)),'utf8'));

const result={date:'2026-12-11',result:'passed',origin,indexing:previewNoindex?'intentional local preview noindex; production requires configured HTTPS SITE_URL':'HTTPS indexable build',equipmentPages:pageReports.length,categories:categoryReports,hubEquipmentCards:18,htmlDocumentsScanned:htmlCount,oldBundledEquipmentLinks:oldTargetCount,checkedLocalLinks:checkedLinks.size,checkedAssets:checkedAssets.size,sitemapEquipmentUrls:pageReports.length,scopedExperiencePages,scopedCssRules,uniqueDeliveryWorkflows:deliveryHashes.size,pages:pageReports};
await mkdir(reportDir,{recursive:true});
const target=join(reportDir,'independent-service-verification.json');
await writeFile(target,JSON.stringify(result,null,2)+'\n');
console.log('Independent service verification passed: '+pageReports.length+' equipment pages and workflows, 6 category overviews, 18 distinct hub links, '+checkedLinks.size+' local targets, '+checkedAssets.size+' assets and '+scopedCssRules+' scoped CSS rules.');
console.log('Report: '+target);
