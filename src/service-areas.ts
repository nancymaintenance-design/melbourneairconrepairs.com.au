import { img, phone, phoneLink, route, t } from './content.ts';
import type { Locale, Text } from './content.ts';
import { escape, form, link, value } from './layout.ts';
import { serviceAreas, serviceAreaEnquiryPath, serviceAreaMatchPath, serviceAreaPath, suburbId } from './service-areas-data.ts';
import type { ServiceArea } from './service-areas-data.ts';
import type { Page } from './pages.ts';

const path = '/service-areas/';
const skyline = 'home-areas-skyline';
const heading: Text = ['Find the right HVAC service for your part of Melbourne.', '我们的服务区域'];
const description: Text = [
  'We install, repair, maintain and replace air conditioning for homes, commercial buildings and industrial facilities across six Melbourne regions.',
  '我们在墨尔本六大区域为住宅、商业楼宇和工业设施提供空调安装、维修、保养、换新与系统优化服务。'
];

function directory(locale: Locale, details = false) {
  return serviceAreas.map(area => `<li><a href="#${area.id}" data-area-link="${area.id}"><strong>${value(area.shortName,locale)}</strong>${details ? `<small>${escape(area.suburbs.slice(0,2).join(' · '))}</small>` : ''}</a></li>`).join('');
}

function regionRow(area: ServiceArea, index: number, locale: Locale) {
  const hub = route(serviceAreaPath(area),locale);
  const items = (list: readonly Text[]) => list.map(item=>`<li>${value(item,locale)}</li>`).join('');
  return `<article class="area-region${index % 2 ? ' area-region-dark' : ''}" id="${area.id}" tabindex="-1" aria-labelledby="area-heading-${area.id}">
    <figure class="area-region-image"><img src="${img(area.image)}" width="${area.imageSize[0]}" height="${area.imageSize[1]}" alt="${value(area.alt,locale)}" loading="lazy" decoding="async"></figure>
    <div class="area-region-content">
      <span class="area-region-number" aria-hidden="true">${String(index + 1).padStart(2,'0')}</span>
      <p class="area-caption">${escape(area.suburbs.slice(0,3).join(' · '))}</p>
      <h3 id="area-heading-${area.id}" class="display">${value(area.shortName,locale)}</h3><p class="area-region-intro">${value(area.intro,locale)}</p>
      <ul class="area-suburb-links" aria-label="${value(['Suburbs we serve', '服务郊区'],locale)}">${area.suburbs.map(suburb=>`<li><a href="${hub}#${suburbId(suburb)}">${escape(suburb)}</a></li>`).join('')}</ul>
      <div class="area-region-facts"><div><h4>${value(['Typical properties','常见物业'],locale)}</h4><ul>${items(area.properties)}</ul></div><div><h4>${value(['Common systems','常见系统'],locale)}</h4><ul>${items(area.systems)}</ul></div></div>
      <div class="area-actions"><a class="area-pill area-pill-petrol" href="${hub}">${value(['View region','查看区域说明'],locale)} <span aria-hidden="true">↗</span></a>
        <a class="area-text-link" href="${escape(route(serviceAreaMatchPath(area),locale))}">${value(['Match services','匹配服务'],locale)} <span aria-hidden="true">→</span></a>
        ${link(['Enquire →','提交咨询 →'],escape(serviceAreaEnquiryPath(area)),locale,'area-text-link')}</div>
    </div>
  </article>`;
}

const coverage: readonly [Text, readonly ['main' | 'site' | 'rare', 'main' | 'site' | 'rare', 'main' | 'site' | 'rare']][] = [
  [['Wall-mounted split and multi-split','壁挂分体机与多联分体机'], ['main','site','rare']],
  [['Ducted air conditioning','风管式空调'], ['main','main','site']],
  [['Ceiling cassette and VRF / VRV','吸顶机与 VRF／VRV 多联机'], ['site','main','site']],
  [['Air handling, fan coil units and BMS','空气处理机组、风机盘管与楼控'], ['rare','main','main']],
  [['Chillers and plant room pumps','冷水机组与机房水泵'], ['rare','site','main']],
  [['Planned maintenance','计划维保'], ['site','main','main']]
];
const coverageStatus: Record<'main' | 'site' | 'rare', Text> = {
  main:['Common','常见'],site:['Depends on the site','视现场而定'],rare:['Uncommon','较少见']
};

function coverageSection(locale: Locale) {
  return `<section class="area-coverage" data-nav-tone="dark" aria-labelledby="coverage-heading"><div class="wrap">
    <p class="eyebrow">${value(['Equipment and properties','设备与物业'],locale)}</p>
    <h2 class="display" id="coverage-heading">${value(['What we service across Melbourne','我们在墨尔本检修的空调系统'],locale)}</h2>
    <p class="area-lead">${value(['Use the table to find the right service for your property. We confirm the scope after reviewing the address, equipment, project size, access and timing.','请按物业类型查看相应服务。我们会结合地址、设备、项目规模、进场条件和排期确认服务范围。'],locale)}</p>
    <div class="area-matrix-scroll" tabindex="0" role="region" aria-labelledby="coverage-heading"><table class="area-matrix">
      <thead><tr><th scope="col">${value(['Equipment or service','设备或服务'],locale)}</th><th scope="col">${link(['Residential','住宅'],'/services/residential-hvac/',locale)}</th><th scope="col">${link(['Commercial','商业'],'/services/commercial-hvac/',locale)}</th><th scope="col">${link(['Industrial','工业'],'/services/industrial-hvac/',locale)}</th></tr></thead>
      <tbody>${coverage.map(([label,statuses])=>`<tr><th scope="row">${value(label,locale)}</th>${statuses.map(status=>`<td><span class="area-coverage-${status}">${value(coverageStatus[status],locale)}</span></td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>
  </div></section>`;
}

const coordination: readonly [Text, Text][] = [
  [['Building access','楼宇进场'], ['We confirm inductions, keys and building management approvals before we arrange the visit.','我们在安排上门前确认进场登记、钥匙及物业审批要求。']],
  [['Parking and equipment access','停车与设备搬运'], ['We check parking, loading bays, goods lifts, roof access and equipment clearances.','我们核对停车、卸货区、货梯、屋顶通道和设备搬运空间。']],
  [['Occupied and multi-tenant sites','在用及多租户物业'], ['We agree on work hours and access with the site contact to help reduce disruption to residents, tenants and trading.','我们与现场联系人协调进场和作业时段，尽量减少对住户、租户及营业的影响。']],
  [['Scheduling and shutdown windows','排期与停机窗口'], ['We confirm which equipment needs to be isolated and coordinate parts, shutdown windows and commissioning with the facility team.','我们确认需隔离的设备，并与设施团队协调配件、停机窗口和恢复运行前的调试。']]
];

function enquirySection(locale: Locale) {
  return `<section class="area-enquiry" id="area-enquiry" data-nav-tone="dark" aria-labelledby="area-enquiry-title"><div class="wrap area-enquiry-inner">
    <div><p class="eyebrow">${value(['Contact our team','联系我们'],locale)}</p><h2 class="display" id="area-enquiry-title">${value(['Can’t see your suburb?','没看到您的郊区？'],locale)}</h2>
    <p class="area-lead">${value(['Tell us where you’re based and what equipment needs attention. Our air conditioning team will confirm what we can arrange for your property.','告诉我们您的位置和需要处理的设备，我们的专业空调团队会确认可安排的服务。'],locale)}</p>
    <div class="area-actions">${link(['View all services','查看全部服务'],'/services/',locale,'area-pill area-pill-outline')}${link(['Contact us','联系我们'],'/contact/',locale,'area-text-link')}<a class="area-text-link" href="${phoneLink}">${phone}</a></div></div>
    ${form(locale)}
  </div></section>`;
}

export function buildServiceAreas(locale: Locale): Page {
  const title = t(['Melbourne Air Conditioning Service Areas','墨尔本空调服务地区'],locale);
  const html = `<section class="area-hero" data-nav-tone="dark" aria-labelledby="area-title">
    <img class="area-hero-image" src="${img(skyline)}" width="2304" height="1536" alt="" fetchpriority="high">
    <div class="wrap area-hero-grid"><div class="area-hero-copy"><p class="eyebrow">${value(['Melbourne service areas','墨尔本服务地区'],locale)}</p>
    <h1 class="display" id="area-title">${value(heading,locale)}</h1><p>${value(description,locale)}</p>
    <div class="area-actions"><a class="area-pill area-pill-orange" href="#regions">${value(['Explore all six regions','浏览六大区域'],locale)} <span aria-hidden="true">↓</span></a>
    <a class="area-pill area-pill-outline" href="#area-enquiry">${value(['Tell us your location','提交地区与需求'],locale)} <span aria-hidden="true">↗</span></a></div></div>
    <nav class="area-quick" aria-labelledby="area-quick-heading"><h2 id="area-quick-heading">${value(['Jump to your region','快速进入地区'],locale)}</h2><ul>${directory(locale,true)}</ul>
      <form action="${route('/contact/',locale)}#enquiryForm" data-suburb-search><label for="area-suburb-search">${value(['Find your suburb','搜索郊区'],locale)}</label><div>
      <input name="suburb" id="area-suburb-search" type="search" list="area-suburbs" placeholder="${value(['e.g. Box Hill','例如 Box Hill'],locale)}" autocomplete="off" maxlength="80" required>
      <button class="area-pill area-pill-outline" type="submit">${value(['Find','查找'],locale)}</button></div></form>
      <datalist id="area-suburbs">${serviceAreas.flatMap(area=>area.suburbs.map(suburb=>`<option value="${escape(suburb)}"></option>`)).join('')}</datalist>
    </nav></div></section>
    <section class="area-catalogue" id="regions" data-nav-tone="light" aria-labelledby="area-catalogue-title"><div class="wrap">
      <nav class="area-index" aria-label="${value(['Melbourne region index','墨尔本地区目录'],locale)}"><ul>${directory(locale)}</ul></nav>
      <div class="area-catalogue-brief"><p class="eyebrow">${value(['Areas we serve','我们的服务范围'],locale)}</p><h2 class="display" id="area-catalogue-title">${value(['Six Melbourne service regions','墨尔本六大服务区域'],locale)}</h2>
      <p class="area-lead">${value(['Choose your region to see the suburbs we serve, common equipment and how we plan work for local properties.','按区域查看我们服务的郊区、常见设备，以及我们如何为不同物业安排作业。'],locale)}</p></div>
      <div class="area-catalogue-grid"><nav class="area-sidebar" aria-label="${value(['On this page','本页地区导航'],locale)}"><p aria-hidden="true">${value(['On this page','本页地区'],locale)}</p><ul>${directory(locale,true)}</ul></nav>
      <div class="area-rows">${serviceAreas.map((area,index)=>regionRow(area,index,locale)).join('')}</div></div>
    </div></section>
    ${coverageSection(locale)}
    <section class="area-coordination" data-nav-tone="light" aria-labelledby="area-coordination-title"><div class="wrap area-coordination-inner"><div>
      <p class="eyebrow">${value(['Planning the visit','现场安排'],locale)}</p><h2 class="display" id="area-coordination-title">${value(['How we arrange work on site','我们如何安排现场作业'],locale)}</h2></div>
      <ul>${coordination.map(([label,copy])=>`<li><h3>${value(label,locale)}</h3><p>${value(copy,locale)}</p></li>`).join('')}</ul>
    </div></section>${enquirySection(locale)}`;
  const descriptionCopy = t(description,locale);
  return {path,title,description:descriptionCopy,image:skyline,html,parent:'/',schema:{'@type':'CollectionPage',name:title,description:descriptionCopy,
    mainEntity:{'@type':'ItemList',itemListElement:serviceAreas.map((area,index)=>({'@type':'ListItem',position:index + 1,name:t(area.name,locale),url:route(serviceAreaPath(area),locale)}))}}};
}
