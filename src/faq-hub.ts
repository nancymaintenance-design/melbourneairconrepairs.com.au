import { address, email, img, ownerPath, phone, phoneLink, route, t } from './content.ts';
import type { Locale, Text } from './content.ts';
import { escape, link, value } from './layout.ts';
import { faqItems } from './faq-data.ts';
import type { FaqAudience, FaqCategory, FaqItem } from './faq-data.ts';
import { imageDimensions } from './image-dimensions.ts';
import type { Page } from './pages.ts';
import { equipmentDetailPath, equipmentServiceSlugs } from './service-destinations.ts';

const path = '/faq/';
const heroArtwork = 'faq-service-hero';

const categories: readonly {id:FaqCategory; name:Text; intro:Text; art:string}[] = [
  {id:'installation',name:['Installation & replacement','安装与更换'],intro:['New installations, customer-supplied units, changeovers and system choices.','新机安装、自购设备安装、拆旧换新、多房间与全屋系统规划。'],art:'residential-scene'},
  {id:'repairs',name:['Faults, controls & airflow','故障、控制与风量'],intro:['Poor cooling or heating, error codes, communication faults, noise and zoning.','不启动、不制冷、不制热、控制器报错、通讯异常、异响与分区风量问题。'],art:'residential-system'},
  {id:'water',name:['Water, drainage & refrigerant','滴水、排水与冷媒'],intro:['Indoor water leaks, condensate pumps, refrigerant faults and regas enquiries.','室内机和吸顶机滴水、冷凝水泵、冷媒检漏和加冷媒相关问题。'],art:'home-guide-cassette-leak'},
  {id:'maintenance',name:['Cleaning & planned maintenance','清洗与计划保养'],intro:['Filters, coils, seasonal servicing and commercial maintenance agreements.','滤网、盘管、回风、蒸发式空调换季保养，以及商业维保合同。'],art:'home-guide-maintenance'},
  {id:'commercial',name:['Commercial air-side systems','商业末端与空气侧系统'],intro:['Ceiling cassettes, VRF, rooftop units, AHUs, FCUs and work in occupied premises.','吸顶机、VRF 多联机、屋顶整体机、空气处理机组、风机盘管与营业场所故障。'],art:'hvac-ahu'},
  {id:'plant',name:['Chillers, plant rooms & BMS','冷水机组、泵房与 BMS'],intro:['Water circuits, pumps, drives, chiller alarms and building controls.','冷冻水、采暖热水、冷却水、水泵、变频驱动、主机报警与楼控。'],art:'hvac-chiller'}
];

const audiences: Record<FaqAudience | 'all',Text> = {
  all:['All','全部'],homeowner:['Homeowners','住宅业主'],property:['Property & real estate','物业／中介'],business:['Businesses','商业客户'],facility:['Facilities & engineering','设施／工程']
};

const popular: readonly [string,Text][] = [
  ['does-it-need-regas',['Air is blowing but not cold. Is it low on refrigerant?','有风但不冷，是不是缺冷媒？']],
  ['wall-split-leaking-water',['Where do you look when a wall split leaks?','壁挂机沿墙滴水先检查哪里？']],
  ['repair-or-replace',['Repair the old unit or replace it?','旧机维修还是直接更换？']],
  ['commercial-maintenance-agreement',['What information is needed for a maintenance agreement?','商业维保合同需要哪些资料？']],
  ['bms-alarm-controller-failed',['Does a BMS alarm mean the controller failed?','BMS 报警是否代表控制器损坏？']]
];

const chips: readonly {text:Text; query:Text}[] = [
  {text:['Not cooling','不制冷'],query:['not cooling','不制冷']},
  {text:['Indoor water leaks','室内滴水'],query:['water leak','滴水']},
  {text:['VRF / VRV','VRF / VRV'],query:['VRF','VRF']},
  {text:['Maintenance agreements','维保合同'],query:['maintenance agreement','维保合同']},
  {text:['BMS','BMS'],query:['BMS','BMS']}
];

const intents: readonly {query:Text; eyebrow:Text; title:Text; copy:Text; action:Text}[] = [
  {query:['VRF','VRF'],eyebrow:['I know the equipment','我知道设备'],title:['Air conditioning equipment FAQs','空调设备常见问题'],copy:['Split systems, ducted air conditioning, cassettes, VRF, AHUs, FCUs, chillers or pumps.','挂壁机、风管机、吸顶机、VRF、AHU、FCU、冷水机组和水泵。'],action:['Find equipment questions','查看设备问题']},
  {query:['not cooling','不制冷'],eyebrow:['I know the symptom','我只知道症状'],title:['Cooling, leaks and fault codes','不制冷、滴水与设备报警'],copy:['Start with what you can observe, such as poor cooling, a leak or a fault code.','从实际表现入手，例如不制冷、室内滴水或控制器报错。'],action:['Search by symptom','按症状搜索']},
  {query:['maintenance agreement','维保合同'],eyebrow:['I need a quote or agreement','我要报价或合同'],title:['Installation, replacement and procurement','安装、换新与商业采购'],copy:['Installation quotes, changeovers, asset lists, reports and planned shutdowns.','安装报价、拆旧换新、资产清单、服务报告和计划停机。'],action:['View procurement questions','查看采购问题']}
];

const scenarios: readonly {id:string; title:Text; copy:Text; action:Text; art:string}[] = [
  {id:'water-leak-vs-refrigerant-leak',title:['Water leak or refrigerant leak?','滴水：排水问题还是设备故障？'],copy:['The location and timing of visible water help narrow down the condensate checks.','先记录水迹位置与滴水时间，再判断从排水还是设备运行状态查起。'],action:['Read the answer on leaks','查看滴水问答'],art:'home-guide-dripping'},
  {id:'one-zone-not-working',title:['One zone warm: airflow, dampers or controls?','单区不冷：风量、风阀还是控制？'],copy:['Check which rooms are affected and whether the other zones are still cooling.','先确认是哪一个房间或分区受影响，以及其他分区是否正常。'],action:['Read the zoning answer','查看分区问答'],art:'home-guide-zoning'},
  {id:'bms-alarm-controller-failed',title:['BMS alert: controls or equipment?','BMS 报警：控制问题还是机械问题？'],copy:['Record the points, trends and actual equipment status around the time of the alarm.','记录报警点位、趋势和当时设备的实际运行状态。'],action:['Read the BMS answer','查看 BMS 问答'],art:'home-guide-bms'}
];

const prep: readonly [Text,Text][] = [
  [['Equipment type and model','设备名称与型号'],['Include the unit type, make, model or asset number if you can see it safely.','说明是挂壁机、风管机、吸顶机、风机盘管、冷水机组或其他设备，并提供可安全查看的型号或资产编号。']],
  [['Symptoms and error codes','症状与报错'],['Note the fault, first error code, affected areas and when it started.','记录不冷、不热、滴水、异响或跳闸等现象，以及首个报错、发生时间和受影响区域。']],
  [['Property and access','物业与进场条件'],['Tell us the property type and any limits on parking, lifts, roof access or access permits.','说明物业类型，以及停车、吊顶、屋顶、机房通道或进场许可等限制。']],
  [['Timing and shutdown windows','时间与停机窗口'],['Share operating hours, affected tenants and the permitted shutdown or restart window.','说明营业时间、受影响的租户、允许停机和恢复运行的时间。']]
];

function photo(name: string, css = '', eager = false) {
  const [width,height] = imageDimensions[name];
  return `<img class="${css}" src="${img(name)}" width="${width}" height="${height}" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
}

function search(locale: Locale, hero = false) {
  const label: Text = hero ? ['Search frequently asked questions','搜索常见问题'] : ['Search the question library','搜索问题库'];
  const placeholder: Text = hero ? ['e.g. wall split dripping, VRF alarm or pump vibration','例如 壁挂机滴水、VRF 报警、泵房振动'] : ['Equipment or symptom…','设备或故障现象……'];
  return `<form class="faq-search ${hero ? 'faq-search-hero' : 'faq-search-side'}" role="search" data-faq-search action="${route(path,locale)}#faq-library">
    <input type="search" name="q" aria-label="${value(label,locale)}" placeholder="${value(placeholder,locale)}" maxlength="120">
    <button class="${hero ? 'btn-primary' : 'faq-search-submit'}" type="submit"${hero ? '' : ` aria-label="${value(['Search questions','搜索问题'],locale)}"`}>${hero ? value(['Find answers','搜索问题'],locale) + ' ' : ''}<span aria-hidden="true">→</span></button>
  </form>`;
}

function queryLink(label: Text, query: Text, locale: Locale, arrow = false) {
  const q = t(query,locale);
  const href = route(path,locale) + '?' + new URLSearchParams({q}) + '#faq-library';
  return `<a href="${escape(href)}" data-faq-query="${escape(q)}">${value(label,locale)}${arrow ? ' <span aria-hidden="true">→</span>' : ''}</a>`;
}

function hero(locale: Locale) {
  const navQueries = chips.map(({text,query})=>`<li>${queryLink(text,query,locale)}</li>`).join('');
  return `<section class="faq-hero" data-nav-tone="dark" aria-labelledby="faq-title">
    <div class="faq-hero-media" aria-hidden="true">${photo(heroArtwork,'faq-hero-image',true)}</div>
    <div class="wrap faq-hero-grid"><div class="faq-hero-copy"><p class="eyebrow">${value(['HVAC Frequently Asked Questions','HVAC 常见问题中心'],locale)}</p>
    <h1 class="display" id="faq-title">${locale === 'zh' ? '<span>墨尔本空调与暖通</span><span>常见问题</span>' : 'Melbourne Air Conditioning &amp; HVAC FAQs'}</h1>
    <p class="faq-lead">${value(['Find quick answers about installation, faults, leaks, refrigerant, servicing and commercial equipment. Follow the links to a detailed guide or the right service when you need a next step.','按安装、故障、滴水、冷媒、保养、商业系统和机房设备分类，快速找到答案。需要进一步判断时，可查看完整指南或对应服务。'],locale)}</p>
    ${search(locale,true)}<ul class="faq-hot-searches" aria-label="${value(['Popular searches','热门搜索'],locale)}">${navQueries}</ul></div>
    <aside class="faq-most-asked"><div class="faq-most-head"><div><h2>${value(['Common air conditioning questions','热门空调问题'],locale)}</h2><p>${value(['Short answers from our team','专业团队简短解答'],locale)}</p></div><span>${faqItems.length} FAQ</span></div>
    <ol class="faq-most-list">${popular.map(([id,title],index)=>`<li><a href="#${id}"><span class="faq-most-index" aria-hidden="true">${index + 1}</span><span>${value(title,locale)}</span><span class="faq-most-arrow" aria-hidden="true">→</span></a></li>`).join('')}</ol></aside></div>
  </section>`;
}

function intentSections(locale: Locale) {
  return `<section class="faq-intent" data-nav-tone="light" aria-label="${value(['Ways to find an answer','寻找答案的方式'],locale)}"><div class="wrap faq-intent-grid">
    ${intents.map(({query,eyebrow,title,copy,action})=>`<article class="faq-intent-card"><span class="faq-intent-number" aria-hidden="true"></span>
      <p class="eyebrow">${value(eyebrow,locale)}</p><h2>${value(title,locale)}</h2><p>${value(copy,locale)}</p>
      ${queryLink(action,query,locale,true)}</article>`).join('')}
    </div></section>`;
}

function sidebar(locale: Locale) {
  const all: Text = ['All questions','全部问题'];
  const groups = [{id:'all',name:all},...categories];
  return `<aside class="faq-sidebar" aria-label="${value(['Question filters','问题筛选'],locale)}">
    ${search(locale)}<nav class="faq-categories" aria-label="${value(['Question categories','问题分类'],locale)}">
      ${groups.map(({id,name},index)=>`<button type="button" data-faq-category="${id}" aria-pressed="${id === 'all'}"><span class="faq-category-number" aria-hidden="true">0${index}</span><strong>${value(name,locale)}</strong><small aria-hidden="true">${id === 'all' ? faqItems.length : faqItems.filter(item=>item.category===id).length}</small></button>`).join('')}
    </nav>
    <div class="faq-audiences" role="group" aria-labelledby="faq-audience-label"><p id="faq-audience-label">${value(['Filter by customer type','按客户类型'],locale)}</p>
      <div>${Object.entries(audiences).map(([id,label])=>`<button type="button" aria-pressed="${id === 'all'}" data-faq-audience="${id}">${value(label,locale)}</button>`).join('')}</div></div>
    <p class="faq-sidebar-note">${value(['For a site visit, share the model, error code and affected areas.','预约上门时，请尽量提供设备型号、故障代码和受影响的区域。'],locale)}</p>
  </aside>`;
}

function question(item: FaqItem, index: number, locale: Locale) {
  const text = [...item.question,...item.answer,...item.tags].join(' ');
  const relatedGuide: Text = item.guide.includes('#') ? ['Read the relevant section','阅读指南对应章节']
    : item.guide.startsWith('/advice/topics/') ? ['Browse related guides','查看相关指南'] : ['Read the full guide','阅读完整指南'];
  return `<details id="${item.id}" class="faq-item faq-question" data-faq-item data-category="${item.category}" data-audiences="${item.audiences.join(' ')}" data-system="${item.system ?? ''}" data-search="${escape(text)}">
    <summary><span class="faq-question-number" aria-hidden="true">${String(index + 1).padStart(2,'0')}</span><span>${value(item.question,locale)}</span><span class="faq-question-toggle" aria-hidden="true"></span></summary>
    <div class="faq-answer"><p>${value(item.answer,locale)}</p><div class="faq-answer-links">
      ${link(relatedGuide,item.guide,locale,'faq-guide')}${link(item.serviceLabel ?? ['View the related service','查看对应服务'],item.system && equipmentServiceSlugs[item.system] ? equipmentDetailPath(item.system) : ownerPath(item.owner),locale,'faq-service')}
    </div></div></details>`;
}

function questionGroup(id: FaqCategory, locale: Locale) {
  const listId = 'faq-questions-' + id;
  const more = value(['Show {count} more','展开其余 {count} 条'],locale);
  const less = value(['Show fewer questions','收起其余问题'],locale);
  return `<div class="faq-questions" id="${listId}">${faqItems.filter(item=>item.category===id).map((item,i)=>question(item,i,locale)).join('')}</div>
    <button type="button" class="faq-more" data-faq-more data-more-label="${more}" data-less-label="${less}" aria-controls="${listId}" aria-expanded="false" hidden><span></span><span aria-hidden="true" class="faq-more-icon"></span></button>`;
}

function library(locale: Locale) {
  return `<section class="faq-library" data-nav-tone="light" aria-labelledby="faq-library-title"><div class="wrap" id="faq-library">
    <div class="faq-section-head"><div><p class="eyebrow">${value(['Browse by topic','按主题筛选'],locale)}</p><h2 class="display" id="faq-library-title">${value(['Air conditioning question categories','空调服务问题分类'],locale)}</h2></div>
    <p>${value(['Questions are grouped by equipment and symptom, with links to our detailed HVAC articles.','问题按设备与故障现象分类，并附有详细暖通资讯及对应服务链接。'],locale)}</p></div>
    <div class="faq-library-grid">${sidebar(locale)}<div class="faq-results">
      <div class="faq-results-head"><p role="status" aria-live="polite"><strong data-faq-count>${faqItems.length}</strong> ${value([' matching questions',' 个匹配问题'],locale)}</p><button type="button" data-faq-clear>${value(['Clear filters','清除筛选'],locale)}</button></div>
      <div class="faq-no-results" data-faq-empty hidden><h3>${value(['No questions matched your search','没有找到匹配的问题'],locale)}</h3>
      <p>${value(['Try a shorter search, such as “pump”, “VRF” or “water leak”.','试试更简短的搜索词，例如「水泵」「VRF」或「滴水」。'],locale)}</p></div>
      ${categories.map(({id,name,intro,art},index)=>`<section class="faq-category" data-faq-group="${id}" aria-labelledby="faq-category-${id}">
        <div class="faq-category-banner faq-banner-${id}" data-nav-tone="dark"><div><span class="faq-category-number" aria-hidden="true">0${index + 1}</span><h3 class="display" id="faq-category-${id}">${value(name,locale)}</h3><p>${value(intro,locale)}</p></div>${photo(art)}</div>
        ${questionGroup(id,locale)}</section>`).join('')}
    </div></div></div></section>`;
}

function scenarioSections(locale: Locale) {
  return `<section class="faq-scenarios" data-nav-tone="dark" aria-labelledby="faq-scenarios-title"><div class="wrap">
    <div class="faq-section-head"><div><p class="eyebrow">${value(['Quick checks','故障初步判断'],locale)}</p><h2 class="display" id="faq-scenarios-title">${value(['Common air conditioning faults and causes','常见空调故障与原因'],locale)}</h2></div>
    <p>${value(['The equipment type, fault history and affected area help guide the first checks for a leak, loss of cooling or alarm.','滴水、局部不冷和设备报警，具体排查方向取决于设备类型、故障记录和受影响区域。'],locale)}</p></div>
    <div class="faq-scenario-grid">${scenarios.map(({id,title,copy,action,art},index)=>`<a class="faq-scenario" href="#${id}">${photo(art,'faq-scenario-image')}
      <div class="faq-scenario-copy"><span class="faq-scenario-number" aria-hidden="true">0${index + 1}</span><h3>${value(title,locale)}</h3><p>${value(copy,locale)}</p><span>${value(action,locale)} <span aria-hidden="true">→</span></span></div></a>`).join('')}</div></div></section>`;
}

function prepare(locale: Locale) {
  const contactPath = route('/contact/',locale) + '?source=faq#enquiryForm';
  return `<section class="faq-prepare" id="faq-prepare" data-nav-tone="light" aria-labelledby="faq-prepare-title"><div class="wrap faq-prepare-grid">
    <div class="faq-prepare-copy"><p class="eyebrow">${value(['Service enquiries','服务咨询'],locale)}</p>
    <h2 class="display" id="faq-prepare-title">${value(['Air conditioning service enquiry details','空调服务预约与报价资料'],locale)}</h2>
    <p>${value(['Equipment details, symptoms and site access help our team assess the work and discuss a quote. Asset records and alarm history also help with commercial HVAC and plant enquiries.','设备型号、故障表现和进场条件，有助于专业空调团队评估工作范围与报价。商业物业和机房项目的设备台账、报警记录，也能为技术判断提供依据。'],locale)}</p>
    <div class="faq-prep-contacts"><a href="${phoneLink}">${phone}</a><a href="mailto:${email}">${email}</a><address>${address}</address></div></div>
    <div><ol class="faq-prepare-list">${prep.map(([title,copy],index)=>`<li><span class="faq-prepare-number" aria-hidden="true">0${index + 1}</span><h3>${value(title,locale)}</h3><p>${value(copy,locale)}</p></li>`).join('')}</ol>
      <div class="faq-enquiry"><div><h3>${value(['Still have a question about your system?','还有关于您设备的问题？'],locale)}</h3><p>${value(['Send your equipment, location and symptoms to our team.','把设备、地点和症状发给我们的专业空调团队。'],locale)}</p></div>
      <a class="btn-primary faq-enquiry-link" data-faq-contact href="${contactPath}">${value(['Send an enquiry','提交咨询'],locale)} <span aria-hidden="true">→</span></a></div></div>
    </div></section>`;
}

export function buildFaqHub(locale: Locale): Page {
  const title = t(['Melbourne Air Conditioning & HVAC FAQs','墨尔本空调与暖通常见问题'],locale);
  const description = t(['Answers from our Melbourne air conditioning team about installation, repairs, maintenance and replacement, with related guides for residential, commercial and industrial HVAC.','墨尔本专业空调团队解答空调安装、故障维修、清洗保养与旧机换新常见问题，涵盖住宅、商业及工业暖通设备，并提供相关专业资讯。'],locale);
  const mainEntity = faqItems.map(item=>({'@type':'Question',name:t(item.question,locale),acceptedAnswer:{'@type':'Answer',text:t(item.answer,locale)}}));
  return {path,title,description,image:heroArtwork,parent:'/',html:hero(locale) + intentSections(locale) + library(locale) + scenarioSections(locale) + prepare(locale),schema:{'@type':'FAQPage',mainEntity}};
}
