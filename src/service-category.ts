import { brand, img, ownerPath, t } from './content.ts';
import type { Locale, Owner, Text } from './content.ts';
import type { EquipmentCategory } from './equipment-data.ts';
import { independentEquipment } from './equipment-detail-data.ts';
import { imageDimensions } from './image-dimensions.ts';
import { link, value } from './layout.ts';
import type { Page } from './pages.ts';
import { serviceBreadcrumbs, systemCards } from './service-navigation.ts';
import { getServiceContent } from './service-content.ts';
import { equipmentServiceSlugs } from './service-destinations.ts';
import { serviceChapter } from './service-detail.ts';

export function buildServiceCategory(owner:Owner, locale:Locale):Page {
  const category = owner.slug.replace('-hvac','') as EquipmentCategory;
  const path = ownerPath(owner.slug);
  const systems = independentEquipment.filter(item=>item.category===category);
  const [width,height] = imageDimensions[owner.image];
  const context = getServiceContent(owner.slug).sections.filter(section=>!equipmentServiceSlugs[section.id]);
  const work:readonly [Text,Text][] = [
    [['Scope agreed around the site','结合现场确认范围'],['We consider how the space is used, the equipment serving it and practical installation or maintenance access before agreeing the work.','我们先结合空间用途、设备状态及安装维护通道确认工作范围，再安排对应设备的施工或检修。']],
    [['Operating checks at handover','交付时核验实际运行'],['The completed work is checked against the agreed scope, with relevant operation, drainage, airflow or control checks recorded for the equipment involved.','我们按约定范围核验完工结果，结合具体设备记录运行、排水、风量或控制检查结果。']],
    [['Access for ongoing maintenance','为后续维护留出条件'],['We consider filter access, service clearances, isolation and replacement routes so later work can be planned with fewer avoidable disruptions.','我们把滤网拆取、设备检修净空、隔离和部件更换通道纳入考虑，减少后续维护时可避免的干扰。']]
  ];
  const html = `<div class="service-editorial service-category">
    <section class="service-hero" data-nav-tone="dark" aria-labelledby="service-title"><img class="service-hero-image" src="${img(owner.image)}" width="${width}" height="${height}" alt="" fetchpriority="high"><div class="wrap service-hero-copy">
      ${serviceBreadcrumbs({label:owner.name,path},locale)}<p class="eyebrow">${value(['Ellis Services Group · Melbourne','Ellis Services Group · 墨尔本'],locale)}</p><h1 class="display" id="service-title">${value(owner.heading,locale)}</h1><p class="service-hero-lead">${value(owner.intro,locale)}</p><div class="service-hero-actions"><a class="btn-primary" href="#system-services">${value(['Explore equipment services ↓','查看设备服务 ↓'],locale)}</a>${link(['Contact our team ↗','联系我们的团队 ↗'],'/contact/?audience='+category+'#enquiryForm',locale,'btn-ghost')}</div>
    </div></section>
    <section class="service-category-systems" id="system-services" data-nav-tone="light"><div class="wrap"><header><p class="eyebrow">${value(['Services by equipment','按设备提供服务'],locale)}</p><h2 class="display">${value(['Air conditioning and HVAC equipment services','空调与暖通设备服务'],locale)}</h2></header>${systemCards(systems,locale,true)}</div></section>
    ${context.length ? `<div class="service-category-context" data-nav-tone="light"><div class="wrap service-article">${context.map((item,index)=>serviceChapter(item,index,locale)).join('')}</div></div>` : ''}
    <section class="service-related" data-nav-tone="light"><div class="wrap"><h2 class="display">${value(['Planned around everyday operation','结合日常使用安排服务'],locale)}</h2><div class="service-category-approach">${work.map(([heading,copy])=>`<article><h3>${value(heading,locale)}</h3><p>${value(copy,locale)}</p></article>`).join('')}</div>${link(['Discuss service and quotation ↗','沟通服务与报价 ↗'],'/contact/?audience='+category+'#enquiryForm',locale,'btn-primary')}</div></section>
  </div>`;
  return {path,title:t(owner.heading,locale),description:t(owner.intro,locale),image:owner.image,parent:'/services/',html,schema:{'@type':'CollectionPage',name:t(owner.heading,locale),description:t(owner.intro,locale),publisher:{'@type':'Organization',name:brand}}};
}
