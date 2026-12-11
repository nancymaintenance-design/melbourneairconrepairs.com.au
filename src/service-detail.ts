import { brand, img, ownerPath, owners, phone, phoneLink, t } from './content.ts';
import type { Locale, Owner } from './content.ts';
import { escape, link, ownerCards, value } from './layout.ts';
import { serviceAreas } from './service-areas-data.ts';
import { adviceArticles, articlePath } from './advice-data.ts';
import { faqItems } from './faq-data.ts';
import type { Page } from './pages.ts';
import type { ServiceContent, ServiceSection } from './service-content-types.ts';
import { imageDimensions } from './image-dimensions.ts';
import { equipment as equipmentCatalog } from './equipment-data.ts';
import type { Equipment } from './equipment-data.ts';
import { serviceBreadcrumbs, systemCards } from './service-navigation.ts';

function enquiryPath(slug: string) {
  const audience = slug.replace('-hvac','');
  const query = new URLSearchParams({source:'services'});
  if (['residential','commercial','industrial'].includes(audience)) query.set('audience',audience);
  else query.set('service',slug);
  return '/contact/?' + query + '#enquiryForm';
}

export function serviceChapter(item: ServiceSection, index: number, locale: Locale) {
  const related = item.related?.length ? `<nav class="service-section-links" aria-label="${value(['Related services','相关服务'],locale)}">${item.related.map(entry=>link(entry.label,entry.path,locale)).join('')}</nav>` : '';
  return `<section class="service-chapter" id="${escape(item.id)}" aria-labelledby="${escape(item.id)}-title">
    <div class="service-chapter-heading"><span aria-hidden="true">${String(index+1).padStart(2,'0')}</span><h2 class="display" id="${escape(item.id)}-title">${value(item.title,locale)}</h2></div>
    <p class="service-chapter-intro">${value(item.intro,locale)}</p>
    <div class="service-work">${item.work.map(work=>`<div class="service-work-part"><h3>${value(work.title,locale)}</h3><p>${value(work.text,locale)}</p></div>`).join('')}</div>
    <p class="service-benefit">${value(item.benefit,locale)}</p>${related}
  </section>`;
}

export function buildServiceDetail(owner: Owner, content: ServiceContent, locale: Locale, system?:Equipment): Page {
  const [imageWidth,imageHeight] = imageDimensions[owner.image];
  const path = ownerPath(owner.slug);
  const enquiry = system ? '/contact/?'+new URLSearchParams({audience:system.category,system:system.id,source:'service-'+system.id})+'#enquiryForm' : enquiryPath(owner.slug);
  const areaLinks = serviceAreas.filter(area=>system ? area.equipmentIds.includes(system.id) : area.ownerSlugs.includes(owner.slug));
  const audience = owner.slug.replace('-hvac','');
  const directGuides = adviceArticles.filter(article=>system ? article.systemId===system.id || (system.id==='commercial-ducted' && article.slug==='packaged-vs-ducted-split') : article.owner===owner.slug);
  const guides = (system || directGuides.length ? directGuides : adviceArticles.filter(article=>article.audience===audience)).slice(0,4);
  const questions = faqItems.filter(item=>system ? item.system===system.id : item.owner===owner.slug).slice(0,3);
  const parent = system ? ownerPath(system.category+'-hvac') : '/services/';
  const toc = content.sections.map(item=>`<li><a href="#${escape(item.id)}">${value(item.title,locale)}</a></li>`).join('');
  const title = t(content.heading,locale);
  const description = t(system ? content.subtitle : content.intro,locale);
  const html = `<div class="service-editorial">
    <section class="service-hero" data-nav-tone="dark" aria-labelledby="service-title">
      <img class="service-hero-image" src="${img(owner.image)}" width="${imageWidth}" height="${imageHeight}" alt="" fetchpriority="high">
      <div class="wrap service-hero-copy">
        ${serviceBreadcrumbs({label:owner.name,path},locale,system?.category)}
        <p class="eyebrow">${value(['Ellis Services Group · Melbourne HVAC','Ellis Services Group · 墨尔本暖通'],locale)}</p>
        <h1 class="display" id="service-title">${escape(title)}</h1>
        <p class="service-subtitle">${value(content.subtitle,locale)}</p>
        <p class="service-hero-lead">${value(content.intro,locale)}</p>
        <div class="service-hero-actions">${link(['Discuss your project ↗','咨询服务与报价 ↗'],enquiry,locale,'btn-primary')}<a class="btn-ghost" href="#service-content">${value(['Service scope ↓','服务内容 ↓'],locale)}</a></div>
      </div>
    </section>
    <section class="service-body" id="service-content" data-nav-tone="light"><div class="wrap service-detail-grid">
      <div class="service-article">${content.sections.map((item,index)=>serviceChapter(item,index,locale)).join('')}
        <section class="service-quote" id="scope-and-quote" aria-labelledby="scope-and-quote-title">
          <p class="eyebrow">${value(['Scope and quotation','工作范围与报价'],locale)}</p><h2 class="display" id="scope-and-quote-title">${value(content.quote.title,locale)}</h2>
          <p>${value(content.quote.text,locale)}</p><ul>${content.quote.points.map(point=>`<li>${value(point,locale)}</li>`).join('')}</ul>
          ${link(['Request a project quote ↗','咨询项目报价 ↗'],enquiry,locale,'service-inline-cta')}
        </section>
        <section class="service-handover" id="handover" aria-labelledby="handover-title">
          <p class="eyebrow">${value(['Commissioning and ongoing care','调试交付与后续维护'],locale)}</p><h2 class="display" id="handover-title">${value(content.handover.title,locale)}</h2>
          <p>${value(content.handover.text,locale)}</p><ul>${content.handover.checks.map(check=>`<li>${value(check,locale)}</li>`).join('')}</ul>
        </section>
        ${guides.length || questions.length ? `<section class="service-reading" aria-labelledby="service-reading-title"><h2 class="display" id="service-reading-title">${value(['Related insights and short answers','相关资讯与简短解答'],locale)}</h2><p>${value(['Our articles explain system operation and fault mechanisms in more detail. Our FAQ gives short answers about service scope and common concerns.','专业资讯进一步解释系统原理和故障原因；常见问题提供服务范围与客户关心事项的简短解答。'],locale)}</p><div class="service-reading-grid">${guides.length ? `<div><h3>${value(['Professional insights','专业资讯'],locale)}</h3><ul>${guides.map(guide=>`<li>${link(guide.title,articlePath(guide),locale)}</li>`).join('')}</ul></div>` : ''}${questions.length ? `<div><h3>${value(['Common questions','常见问题'],locale)}</h3><ul>${questions.map(question=>`<li>${link(question.question,'/faq/#'+question.id,locale)}</li>`).join('')}</ul></div>` : ''}</div></section>` : ''}
      </div>
      <aside class="service-rail" aria-labelledby="service-index-title"><div class="service-rail-inner">
        <h2 id="service-index-title">${value(['On this page','本页服务内容'],locale)}</h2><nav aria-labelledby="service-index-title"><ol>${toc}<li><a href="#scope-and-quote">${value(['Scope and quotation','工作范围与报价'],locale)}</a></li><li><a href="#handover">${value(['Handover and maintenance','交付与维护'],locale)}</a></li></ol></nav>
        <div class="service-rail-contact"><strong>${value(['Our professional air conditioning team','我们的专业空调团队'],locale)}</strong><p>${value(['We discuss the equipment, site and the result you need before agreeing the work.','我们结合设备、现场条件及您希望达到的使用效果，确认工作范围。'],locale)}</p>${link(['Contact us ↗','联系我们 ↗'],enquiry,locale,'btn-primary')}<a class="service-call" href="${phoneLink}">${phone}</a></div>
        ${areaLinks.length ? `<div class="service-coverage"><h3>${value(['Melbourne service areas','墨尔本服务区域'],locale)}</h3>${areaLinks.map(area=>link(area.shortName,'/service-areas/#'+area.id,locale)).join('')}</div>` : ''}
      </div></aside>
    </div></section>
    <section class="service-related" data-nav-tone="light"><div class="wrap"><h2 class="display">${value(['Related air conditioning services','相关空调服务'],locale)}</h2>${system ? systemCards(equipmentCatalog.filter(item=>item.category===system.category && item.id!==system.id).slice(0,3),locale) : ownerCards(locale,owner.next.filter(slug=>owners.some(item=>item.slug===slug)))}</div></section>
  </div>`;
  return {path,title,description,image:owner.image,html,parent,schema:{'@type':'Service',name:title,serviceType:t(owner.name,locale),description,provider:{'@type':'LocalBusiness',name:brand,telephone:'+61425170688'},areaServed:{'@type':'City',name:'Melbourne'}}};
}
