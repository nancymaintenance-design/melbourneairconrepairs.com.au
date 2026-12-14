import { img, t } from './content.ts';
import type { Locale, Text } from './content.ts';
import { escape, link, value } from './layout.ts';
import type { Page } from './pages.ts';
import { serviceAreaEnquiryPath, serviceAreaPath, serviceAreas } from './service-areas-data.ts';
import type { ServiceArea } from './service-areas-data.ts';
import { regionGuide } from './service-area-guide.ts';
import { regionGuides } from './service-area-guides.ts';

const areaIndexLabel: Text = ['Melbourne service areas','墨尔本服务地区'];

function regionHero(area: ServiceArea, locale: Locale) {
  const [width,height] = area.imageSize;
  const chapterPath = '/service-areas/#' + area.id;
  return `<section class="page-section dark area-hub-hero region-guide-hero" aria-labelledby="area-title" data-nav-tone="dark">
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

export function buildServiceAreaRegions(locale: Locale): Page[] {
  return serviceAreas.map(area => ({
    path:serviceAreaPath(area),
    title:t(area.heading,locale),
    description:t(area.intro,locale),
    image:area.image,
    parent:'/service-areas/',
    html:regionHero(area,locale) + regionGuide(area,regionGuides[area.id],locale)
  }));
}
