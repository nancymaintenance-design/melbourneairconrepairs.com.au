import { brand, email, img, ownerPath, phone, phoneLink, t } from './content.ts';
import type { Locale, Owner, Text } from './content.ts';
import { adviceArticles, articlePath } from './advice-data.ts';
import { faqItems } from './faq-data.ts';
import { equipment } from './equipment-data.ts';
import type { Equipment } from './equipment-data.ts';
import { getEquipmentDelivery } from './equipment-delivery.ts';
import { getEquipmentTitleParts } from './equipment-title.ts';
import { getEquipmentLedger } from './equipment-ledger.ts';
import { imageDimensions } from './image-dimensions.ts';
import { escape, link, value } from './layout.ts';
import type { Page } from './pages.ts';
import { serviceAreaPath, serviceAreas } from './service-areas-data.ts';
import type { ServiceContent } from './service-content-types.ts';
import { serviceChapter } from './service-detail.ts';
import { categoryLabels, serviceBreadcrumbs, systemCards } from './service-navigation.ts';

export function buildEquipmentDetailView(owner:Owner, content:ServiceContent, locale:Locale, system:Equipment):Page {
  const path=ownerPath(owner.slug);
  const [imageWidth,imageHeight]=imageDimensions[system.image];
  const delivery=getEquipmentDelivery(system.id);
  const ledger=getEquipmentLedger(system.id,content.sections);
  const query=new URLSearchParams({audience:system.category,system:system.id,source:'service-'+system.id});
  if (['installation','repairs','maintenance','replacement','optimisation'].includes(system.owner)) query.set('service',system.owner);
  const enquiry='/contact/?'+query+'#enquiryForm';
  const title=t(content.heading,locale);
  const titleParts=getEquipmentTitleParts(system.id,locale,title);
  const titleSize=locale==='en' && titleParts.first.length>21 ? 'wide' : 'regular';
  const titleMarkup=(titleParts.lead ? `<span class="detail-title-lead">${escape(titleParts.lead)}</span>` : '')+`<span class="detail-title-body">${titleParts.first ? `<span class="detail-title-first">${escape(titleParts.first)}</span>` : ''}<span class="detail-title-final"><span class="detail-title-accent">${escape(titleParts.accent)}</span>${titleParts.tail ? `<span class="detail-title-tail">${escape(titleParts.tail)}</span>` : ''}</span></span>`;
  const description=t(content.subtitle,locale);
  const closeCrop=['wall-split','cassette','bulkhead','ducted','commercial-ducted'].includes(system.id);
  const heroImageSizes=closeCrop?'(max-width: 700px) 125vw, (max-width: 1100px) 85vw, 110vw':'(max-width: 700px) 100vw, (max-width: 1100px) 85vw, 53vw';
  const areas=serviceAreas.filter(area=>area.equipmentIds.includes(system.id));
  const guides=adviceArticles.filter(article=>article.systemId===system.id || (system.id==='commercial-ducted' && article.slug==='packaged-vs-ducted-split')).slice(0,4);
  const questions=faqItems.filter(item=>item.system===system.id).slice(0,3);
  const siblings=equipment.filter(item=>item.category===system.category && item.id!==system.id).slice(0,3);
  const toc=content.sections.map(item=>`<li><a href="#${escape(item.id)}">${value(item.title,locale)}</a></li>`).join('')+
    `<li><a href="#service-delivery">${value(['Our delivery process','我们的服务流程'],locale)}</a></li><li><a href="#handover">${value(['Commissioning and maintenance','调试与后续维护'],locale)}</a></li><li><a href="#scope-and-quote">${value(['Scope and quotation','工作范围与报价'],locale)}</a></li>`;
  const phases:readonly {label:Text;copy:Text}[]=[
    {label:['Site and service planning','现场与方案'],copy:delivery.planning},
    {label:['Work and commissioning','实施与调试'],copy:delivery.commissioning},
    {label:['Records and ongoing care','记录与维护'],copy:delivery.care}
  ];
  const quickLinks:readonly [Text,string][]=[
    [['Service scope','具体服务内容'],'#service-content'],
    [['How we work','施工与调试流程'],'#service-delivery'],
    [['Handover and care','交付与后续维护'],'#handover'],
    [['Scope and quote','服务范围与报价'],'#scope-and-quote']
  ];
  const html=`<div class="service-editorial equipment-service-detail" data-service-system="${escape(system.id)}" data-service-category="${system.category}">
    <section class="service-hero" data-nav-tone="dark" aria-labelledby="service-title">
      <img class="detail-hero-backdrop" src="${img(system.image)}" width="${imageWidth}" height="${imageHeight}" alt="" aria-hidden="true" decoding="async">
      <div class="detail-hero-grid"><div class="service-hero-copy">
        ${serviceBreadcrumbs({label:system.name,path},locale,system.category,true)}
        <p class="eyebrow">${value(categoryLabels[system.category],locale)} <span aria-hidden="true">/</span> ELLIS SERVICES GROUP</p>
        <h1 class="display detail-service-title" id="service-title" data-title-locale="${locale}" data-title-size="${titleSize}" data-title-location="${locale==='en' && titleParts.tail.includes('Melbourne')}">${titleMarkup}</h1>
        <p class="service-subtitle" data-subtitle-length="${locale==='en' && description.length>110?'long':'standard'}">${value(content.subtitle,locale)}</p>
        <div class="service-hero-actions">${link(['Discuss your project','沟通服务与报价'],enquiry,locale,'btn-primary detail-project-link')}<a class="detail-hero-phone" href="${phoneLink}"><img src="/assets/icons/service-phone.svg" width="23" height="23" alt="" aria-hidden="true"><span>${phone}</span></a></div>
      </div><div class="detail-hero-topics">
        <figure class="detail-hero-visual" style="background-image:url('${img(system.image)}')"><img class="service-hero-image" src="${img(system.image)}" srcset="${img(system.image+'-640')} 640w, ${img(system.image+'-960')} 960w, ${img(system.image)} ${imageWidth}w" sizes="${heroImageSizes}" width="${imageWidth}" height="${imageHeight}" alt="${value(system.alt,locale)}" fetchpriority="high" decoding="async"></figure>
        <nav class="detail-service-ledger" aria-labelledby="detail-ledger-title"><h2 class="display" id="detail-ledger-title">${value(ledger.title,locale)}</h2><ol>${ledger.items.map((item,index)=>`<li><a href="#${escape(item.sectionId)}"><span class="detail-ledger-number" aria-hidden="true">${String(index+1).padStart(2,'0')}</span><span class="detail-ledger-copy"><strong>${value(item.title,locale)}</strong><span>${value(item.summary,locale)}</span></span><img class="detail-ledger-arrow" src="/assets/icons/service-arrow-right.svg" width="24" height="24" alt="" aria-hidden="true"></a></li>`).join('')}</ol></nav>
      </div></div>
    </section>
    <section class="detail-overview" id="service-overview" data-nav-tone="light"><div class="wrap"><div class="detail-overview-panel">
      <header class="detail-overview-heading"><p class="eyebrow">${value(['Service details','服务详情'],locale)}</p><h2 class="display">${value(ledger.overviewTitle,locale)}</h2></header>
      <div class="detail-overview-copy"><p class="service-hero-lead">${value(content.intro,locale)}</p></div>
      <div class="detail-focus"><p>${value(['Engineering details we consider','我们关注的工程细节'],locale)}</p><ul>${delivery.focus.map((label,index)=>`<li><span aria-hidden="true">${String(index+1).padStart(2,'0')}</span>${value(label,locale)}</li>`).join('')}</ul></div>
      <nav class="detail-quicklinks" aria-label="${value(['Service page shortcuts','服务详情快捷导航'],locale)}">${quickLinks.map(([label,href],index)=>`<a href="${href}"><span aria-hidden="true">${String(index+1).padStart(2,'0')}</span>${value(label,locale)}<b aria-hidden="true">↓</b></a>`).join('')}</nav>
    </div></div></section>
    <section class="service-body" id="service-content" data-nav-tone="light"><div class="wrap service-detail-grid">
      <div class="service-article">
        <details class="detail-mobile-index"><summary>${value(['Service contents','本页服务目录'],locale)}</summary><nav aria-label="${value(['Service contents on mobile','手机端服务目录'],locale)}"><ol>${toc}</ol></nav></details>
        <header class="detail-scope-heading"><p class="eyebrow">${value(['Service scope','具体服务内容'],locale)}</p><h2 class="display">${value(['Practical work, matched to the equipment.','围绕设备与现场，落实每一项工作。'],locale)}</h2></header>
        ${content.sections.map((item,index)=>serviceChapter(item,index,locale)).join('')}
        <section class="detail-delivery" id="service-delivery" aria-labelledby="service-delivery-title"><header><p class="eyebrow">${value(['From assessment to ongoing care','从评估到后续维保'],locale)}</p><h2 class="display" id="service-delivery-title">${value(['How we plan, complete and verify the work.','我们如何规划、实施并核验工作。'],locale)}</h2></header><ol class="detail-delivery-steps">${phases.map((phase,index)=>`<li><span class="detail-phase-number" aria-hidden="true">${String(index+1).padStart(2,'0')}</span><h3>${value(phase.label,locale)}</h3><p>${value(phase.copy,locale)}</p></li>`).join('')}</ol></section>
        <section class="service-handover" id="handover" aria-labelledby="handover-title"><div class="detail-handover-heading"><p class="eyebrow">${value(['Commissioning and ongoing care','调试交付与后续维护'],locale)}</p><h2 class="display" id="handover-title">${value(content.handover.title,locale)}</h2></div><p>${value(content.handover.text,locale)}</p><ul>${content.handover.checks.map(check=>`<li>${value(check,locale)}</li>`).join('')}</ul></section>
        <section class="service-quote" id="scope-and-quote" aria-labelledby="scope-and-quote-title"><p class="eyebrow">${value(['Scope and quotation','工作范围与报价'],locale)}</p><h2 class="display" id="scope-and-quote-title">${value(content.quote.title,locale)}</h2><p>${value(content.quote.text,locale)}</p><ul>${content.quote.points.map(point=>`<li>${value(point,locale)}</li>`).join('')}</ul>${link(['Discuss the scope and a quotation ↗','沟通工作范围与报价 ↗'],enquiry,locale,'btn-primary')}</section>
        ${guides.length || questions.length ? `<section class="service-reading" aria-labelledby="service-reading-title"><p class="eyebrow">${value(['Further reading','相关专业内容'],locale)}</p><h2 class="display" id="service-reading-title">${value(['Insights and answers for this equipment','与这类设备相关的资讯和解答'],locale)}</h2><div class="service-reading-grid">${guides.length ? `<div><h3>${value(['Professional insights','专业资讯'],locale)}</h3><ul>${guides.map(guide=>`<li>${link(guide.title,articlePath(guide),locale)}</li>`).join('')}</ul></div>` : ''}${questions.length ? `<div><h3>${value(['Short answers','简短解答'],locale)}</h3><ul>${questions.map(question=>`<li>${link(question.question,'/faq/#'+question.id,locale)}</li>`).join('')}</ul></div>` : ''}</div></section>` : ''}
      </div>
      <aside class="service-rail" aria-labelledby="service-index-title"><div class="service-rail-inner"><div class="detail-rail-index"><p class="eyebrow">${value(['Service guide','服务导览'],locale)}</p><h2 id="service-index-title">${value(['On this page','本页服务内容'],locale)}</h2><nav aria-labelledby="service-index-title"><ol>${toc}</ol></nav></div>
        <div class="service-rail-contact"><img src="${img('ellis-logo')}" width="48" height="48" alt="" loading="lazy" decoding="async"><strong>${value(['Our professional air conditioning team','我们的专业空调团队'],locale)}</strong><p>${value(['We consider the equipment, site and ongoing maintenance with you before agreeing the service arrangements.','我们会结合设备、现场与后续维护条件，和您确认合适的服务安排。'],locale)}</p>${link(['Contact our team ↗','联系我们的团队 ↗'],enquiry,locale,'btn-primary')}<a class="service-call" href="${phoneLink}">${phone}</a></div>
        ${areas.length ? `<div class="service-coverage"><h3>${value(['Melbourne service areas','墨尔本服务区域'],locale)}</h3>${areas.map(area=>link(area.shortName,serviceAreaPath(area),locale)).join('')}</div>` : ''}
      </div></aside>
    </div></section>
    <section class="service-related" data-nav-tone="light"><div class="wrap"><header><p class="eyebrow">${value(['Related equipment services','相关设备服务'],locale)}</p><h2 class="display">${value(['More services for your building','同样为您的建筑提供服务'],locale)}</h2></header>${systemCards(siblings,locale)}</div></section>
    <section class="detail-closing" data-nav-tone="light"><div class="wrap"><div class="detail-closing-panel"><div><p class="eyebrow">ELLIS SERVICES GROUP</p><h2 class="display">${value(['A service plan around your equipment and site.','围绕您的设备与现场，沟通合适的服务方案。'],locale)}</h2><p>${value(['We welcome enquiries about installation, repairs and ongoing care, and will agree the next step around the work your site needs.','欢迎与我们沟通安装、检修及后续维护需求，我们会结合实际工作范围与您确认下一步。'],locale)}</p></div><div class="detail-closing-actions">${link(['Discuss your project ↗','与我们沟通项目 ↗'],enquiry,locale,'btn-primary')}<a href="${phoneLink}">${phone}</a><a href="mailto:${email}">${email}</a></div></div></div></section>
  </div>`;
  return {path,title,description,image:system.image,html,parent:ownerPath(system.category+'-hvac'),schema:{'@type':'Service',name:title,serviceType:t(system.name,locale),description,provider:{'@type':'LocalBusiness',name:brand,telephone:'+61425170688'},areaServed:{'@type':'City',name:'Melbourne'}}};
}
