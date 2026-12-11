import { img, t } from './content.ts';
import type { Locale, Text } from './content.ts';
import { escape, link, ownerCards, value } from './layout.ts';
import type { Page } from './pages.ts';
import { serviceAreaEnquiryPath, serviceAreaMatchPath, serviceAreaPath, serviceAreas, suburbId } from './service-areas-data.ts';
import type { ServiceArea } from './service-areas-data.ts';

const areaIndexLabel: Text = ['Melbourne service areas','墨尔本服务地区'];

function regionHero(area: ServiceArea, locale: Locale) {
  const [width,height] = area.imageSize;
  const chapterPath = '/service-areas/#' + area.id;
  return `<section class="page-section dark area-hub-hero" aria-labelledby="area-title" data-nav-tone="dark">
    <div class="wrap two-col area-hub-hero-inner">
      <div class="area-hub-intro">
        <nav class="breadcrumbs" aria-label="${value(['Breadcrumb','当前位置'],locale)}">
          ${link(['Home','首页'],'/',locale)}<span aria-hidden="true">/</span>${link(areaIndexLabel,chapterPath,locale)}
        </nav>
        <h1 class="display" id="area-title">${value(area.heading,locale)}</h1>
        <p>${value(area.intro,locale)}</p>
        <div class="area-hub-actions">
          ${link(['Enquire about this area ↗','提交地区与需求 ↗'],escape(serviceAreaEnquiryPath(area)),locale,'btn-primary')}
          <a class="btn-ghost" href="#served-suburbs">${value(['Find your suburb ↓','查看覆盖郊区 ↓'],locale)}</a>
        </div>
      </div>
      <div class="area-hub-visual"><img src="${img(area.image)}" width="${width}" height="${height}" alt="${value(area.alt,locale)}" fetchpriority="high"></div>
    </div>
  </section>`;
}

function regionServices(area: ServiceArea, locale: Locale) {
  const list = (items: readonly Text[]) => `<ul class="content-list">${items.map(item => `<li>${value(item,locale)}</li>`).join('')}</ul>`;
  return `<section class="page-section area-hub-services" aria-labelledby="area-services-title" data-nav-tone="light">
    <div class="wrap">
      <h2 class="display" id="area-services-title">${value(['Properties and air conditioning systems','服务物业与空调系统'],locale)}</h2>
      <p>${value(area.practicalNote,locale)}</p>
      <div class="two-col area-hub-service-lists">
        <div><h3>${value(['Typical properties','典型物业'],locale)}</h3>${list(area.properties)}</div>
        <div><h3>${value(['Common systems','常见系统'],locale)}</h3>${list(area.systems)}</div>
      </div>
      <div class="area-hub-service-links">
        ${link(['Find matching services ↗','匹配服务 ↗'],escape(serviceAreaMatchPath(area)),locale,'btn-primary')}
        ${ownerCards(locale,[...area.ownerSlugs])}
      </div>
    </div>
  </section>`;
}

function regionSuburbs(area: ServiceArea, locale: Locale) {
  const jumps = area.suburbs.map(suburb => `<a class="service-pill" href="#${suburbId(suburb)}">${escape(suburb)}</a>`).join('');
  const suburbs = area.suburbs.map(suburb => `<li id="${suburbId(suburb)}">
    <h3>${escape(suburb)}</h3>
    ${link([`Enquire in ${suburb} ↗`,`${suburb} 服务咨询 ↗`],escape(serviceAreaEnquiryPath(area,suburb)),locale)}
  </li>`).join('');
  return `<section class="page-section soft area-hub-coverage" id="served-suburbs" aria-labelledby="served-suburbs-title" data-nav-tone="light">
    <div class="wrap">
      <h2 class="display" id="served-suburbs-title">${value(['Suburbs we serve','我们服务的郊区'],locale)}</h2>
      <p>${value(['Tell us your suburb, property type and air conditioning needs so we can confirm coverage and site access.','请告诉我们所在郊区、物业类型和空调需求，方便我们确认服务范围和进场条件。'],locale)}</p>
      <nav class="area-hub-suburb-nav" aria-label="${value(['Jump to a suburb','跳转到郊区'],locale)}">${jumps}</nav>
      <ul class="area-hub-suburbs">${suburbs}</ul>
      <div class="area-hub-actions">${link(['← All Melbourne service areas','← 返回墨尔本服务地区'],'/service-areas/#' + area.id,locale,'service-pill')}</div>
    </div>
  </section>`;
}

export function buildServiceAreaRegions(locale: Locale): Page[] {
  return serviceAreas.map(area => ({
    path:serviceAreaPath(area),
    title:t(area.heading,locale),
    description:t(area.intro,locale),
    image:area.image,
    parent:'/service-areas/',
    html:regionHero(area,locale) + regionServices(area,locale) + regionSuburbs(area,locale)
  }));
}
