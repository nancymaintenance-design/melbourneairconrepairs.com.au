import { img } from './content.ts';
import type { Locale, Text } from './content.ts';
import { escape, link, value } from './html.ts';
import { equipment } from './equipment-data.ts';
import { equipmentDetailPath } from './service-destinations.ts';
import { articleImageSizes, adviceArticles, articlePath } from './advice-data.ts';
import { serviceAreaEnquiryPath, suburbId } from './service-areas-data.ts';
import type { ServiceArea } from './service-areas-data.ts';
import type { RegionGuide } from './service-area-guide-types.ts';

const coverageHeadings: Readonly<Record<ServiceArea['id'],Text>> = {
  inner:['Inner Melbourne service coverage','墨尔本内城区服务覆盖'],
  east:['Service coverage across Melbourne’s east','墨尔本东区服务覆盖'],
  south:['Service coverage across Melbourne’s south','墨尔本南区服务覆盖'],
  north:['Service coverage across Melbourne’s north','墨尔本北区服务覆盖'],
  west:['Service coverage across Melbourne’s west','墨尔本西区服务覆盖'],
  southeast:['Service coverage across Melbourne’s south-east','墨尔本东南区服务覆盖']
};

function sectionHeading(id: string, eyebrow: Text, title: Text, intro: Text, locale: Locale) {
  return `<header class="region-guide-section-header"><p class="region-guide-eyebrow">${value(eyebrow,locale)}</p><h2 class="region-guide-heading" id="${id}">${value(title,locale)}</h2><p class="region-guide-lead">${value(intro,locale)}</p></header>`;
}

function illustration(image: string, alt: Text, locale: Locale, css: string) {
  const size = articleImageSizes[image];
  if (!size) throw new Error(`Missing region-guide image dimensions: ${image}`);
  const [width,height] = size;
  return `<figure class="${css}"><img src="${img(image)}" width="${width}" height="${height}" alt="${value(alt,locale)}" loading="lazy" decoding="async"><figcaption>${value(['Property and equipment illustration','物业与设备示意'],locale)}</figcaption></figure>`;
}

export function regionGuide(area: ServiceArea, guide: RegionGuide, locale: Locale): string {
  const navigation: readonly {id:string;label:Text}[] = [
    {id:'region-property-scenarios',label:['Property settings','物业场景']},
    {id:'region-equipment-services',label:['Equipment services','设备服务']},
    {id:'region-visit-plan',label:['Planning a visit','上门安排']},
    {id:'served-suburbs',label:['Suburb coverage','郊区覆盖']},
    {id:'region-reading',label:['Technical reading','专业阅读']},
    {id:'region-questions',label:['Local service FAQs','地区服务问答']}
  ];
  const reading = guide.readingSlugs.map(slug=>{
    const article = adviceArticles.find(item=>item.slug === slug);
    if (!article) throw new Error(`Missing ${area.slug} reading article: ${slug}`);
    return article;
  });
  const nav = `<nav class="region-guide-nav" data-nav-tone="light" aria-label="${value(['On this area guide','本地区服务指南'],locale)}"><div class="wrap"><strong>${value(['In this guide','本页内容'],locale)}</strong><ul>${navigation.map(item=>`<li><a href="#${item.id}">${value(item.label,locale)}</a></li>`).join('')}</ul></div></nav>`;
  const propertySection = `<section class="region-guide-section region-guide-scenarios" id="region-property-scenarios" aria-labelledby="region-scenarios-title" data-nav-tone="light"><div class="wrap">
    ${sectionHeading('region-scenarios-title',['Property and site conditions','物业与现场条件'],guide.scenarioHeading,guide.scenarioIntro,locale)}
    <div class="region-guide-scenario-list">${guide.scenarios.map(scenario=>`<article class="region-guide-scenario">${illustration(scenario.image,scenario.alt,locale,'region-guide-scenario-image')}<div class="region-guide-scenario-copy"><h3>${value(scenario.title,locale)}</h3><p>${value(scenario.setting,locale)}</p><p>${value(scenario.approach,locale)}</p><div class="region-guide-scenario-links region-guide-actions">${scenario.links.map(item=>link(item.label,item.path,locale,'region-guide-link')).join('')}</div></div></article>`).join('')}</div>
  </div></section>`;
  const systemsSection = `<section class="region-guide-section region-guide-systems" id="region-equipment-services" aria-labelledby="region-systems-title" data-nav-tone="light"><div class="wrap">
    ${sectionHeading('region-systems-title',['Systems and symptoms','设备与现象'],guide.systemsHeading,guide.systemsIntro,locale)}
    <ol class="region-guide-system-list">${guide.systems.map((item,index)=>{
      const system = equipment.find(unit=>unit.id === item.id);
      if (!system) throw new Error(`Missing ${area.slug} equipment: ${item.id}`);
      return `<li class="region-guide-system"><span class="region-guide-number" aria-hidden="true">${String(index + 1).padStart(2,'0')}</span><div><h3>${value(system.name,locale)}</h3><p class="region-guide-system-symptoms">${value(item.symptoms,locale)}</p><p>${value(item.scope,locale)}</p></div>${link(['View equipment service','查看设备服务'],equipmentDetailPath(item.id),locale,'region-guide-link')}</li>`;
    }).join('')}</ol>
  </div></section>`;
  const planSection = `<section class="region-guide-section region-guide-plan" id="region-visit-plan" aria-labelledby="region-plan-title" data-nav-tone="light"><div class="wrap">
    ${sectionHeading('region-plan-title',['Before the visit','上门之前'],guide.planHeading,guide.planIntro,locale)}
    <ol class="region-guide-plan-list">${guide.steps.map((step,index)=>`<li><span class="region-guide-step-number" aria-hidden="true">${String(index + 1).padStart(2,'0')}</span><h3>${value(step.title,locale)}</h3><p>${value(step.copy,locale)}</p></li>`).join('')}</ol>
  </div></section>`;
  const coverageSection = `<section class="region-guide-section region-guide-coverage" id="served-suburbs" aria-labelledby="served-suburbs-title" data-nav-tone="light"><div class="wrap">
    ${sectionHeading('served-suburbs-title',['Service coverage','服务地区'],coverageHeadings[area.id],guide.coverageIntro,locale)}
    <ul class="region-guide-coverage-list">${area.suburbs.map(suburb=>`<li id="${suburbId(suburb)}"><h3>${escape(suburb)}</h3><p>${value(area.name,locale)}</p>${link([`Enquire in ${suburb}`,`咨询 ${suburb} 服务`],escape(serviceAreaEnquiryPath(area,suburb)),locale,'region-guide-link')}</li>`).join('')}</ul>
    <p class="region-guide-coverage-note">${link(['View all Melbourne service areas','查看墨尔本全部服务地区'],'/service-areas/#' + area.id,locale,'region-guide-link')}</p>
  </div></section>`;
  const readingSection = `<section class="region-guide-section region-guide-reading" id="region-reading" aria-labelledby="region-reading-title" data-nav-tone="light"><div class="wrap">
    ${sectionHeading('region-reading-title',['Technical reading','专业阅读'],guide.readingHeading,guide.readingIntro,locale)}
    <div class="region-guide-reading-list">${reading.map(article=>`<article>${illustration(article.image,article.alt,locale,'region-guide-reading-image')}<div class="region-guide-reading-copy"><h3>${link(article.title,articlePath(article),locale)}</h3><p>${value(article.excerpt,locale)}</p>${link(['Read the technical article','阅读专业文章'],articlePath(article),locale,'region-guide-link')}</div></article>`).join('')}</div>
  </div></section>`;
  const faqSection = `<section class="region-guide-section region-guide-faq" id="region-questions" aria-labelledby="region-faq-title" data-nav-tone="light"><div class="wrap">
    ${sectionHeading('region-faq-title',['Service questions','服务问答'],guide.faqHeading,guide.faqIntro,locale)}
    <div class="region-guide-faq-list">${guide.questions.map(item=>`<details><summary>${value(item.question,locale)}</summary><div class="region-guide-answer"><p>${value(item.answer,locale)}</p></div></details>`).join('')}</div>
  </div></section>`;
  const enquirySection = `<section class="region-guide-section region-guide-enquiry" id="region-enquiry" aria-labelledby="region-enquiry-title" data-nav-tone="dark"><div class="wrap region-guide-enquiry-inner"><div class="region-guide-enquiry-copy"><p class="region-guide-eyebrow">${value(['Discuss your property','沟通您的物业需求'],locale)}</p><h2 class="region-guide-heading" id="region-enquiry-title">${value(guide.enquiryHeading,locale)}</h2><p class="region-guide-lead">${value(guide.enquiryIntro,locale)}</p></div><div class="region-guide-enquiry-actions region-guide-actions">${link(guide.enquiryLabel,escape(serviceAreaEnquiryPath(area)),locale,'btn-primary')}${link(['Browse equipment services','浏览设备服务'],'/services/',locale,'region-guide-link')}</div></div></section>`;
  return nav + propertySection + systemsSection + planSection + coverageSection + readingSection + faqSection + enquirySection;
}
