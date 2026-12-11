import { img, ownerPath, route } from './content.ts';
import type { Locale, Text } from './content.ts';
import type { Equipment } from './equipment-data.ts';
import { escape, link, value } from './layout.ts';
import { equipmentDetailPath } from './service-destinations.ts';
import { imageDimensions } from './image-dimensions.ts';

export const categoryLabels: Record<Equipment['category'],Text> = {
  residential:['Residential air conditioning','住宅空调'],
  commercial:['Commercial HVAC','商业暖通'],
  industrial:['Industrial HVAC and plant','工业暖通与机房']
};

export function serviceBreadcrumbs(current: {label:Text; path:string}, locale:Locale, category?:Equipment['category'], compact=false) {
  const shortCategory:Record<Equipment['category'],Text>={residential:['Residential','住宅空调'],commercial:['Commercial','商业暖通'],industrial:['Industrial','工业暖通与机房']};
  const trail = [
    {label:['Home','首页'] as Text,path:'/'},
    {label:['Services','服务'] as Text,path:'/services/'},
    ...(category ? [{label:compact?shortCategory[category]:categoryLabels[category],path:ownerPath(category+'-hvac')}] : []),
    current
  ];
  return `<nav class="breadcrumbs service-breadcrumbs" aria-label="${value(['Breadcrumbs','当前位置'],locale)}"><ol>${trail.map((item,index)=>`<li><a href="${escape(route(item.path,locale))}"${index===trail.length-1?' aria-current="page"':''}>${value(item.label,locale)}</a></li>`).join('')}</ol></nav>`;
}

export function systemCards(items:readonly Equipment[], locale:Locale, legacyAnchors=false) {
  return `<div class="service-system-grid">${items.map(item=>{
    const [width,height] = imageDimensions[item.image];
    return `<article class="service-system-card"${legacyAnchors?` id="${escape(item.id)}"`:''}>
      <a class="service-system-image" href="${route(equipmentDetailPath(item.id),locale)}" tabindex="-1" aria-hidden="true"><img src="${img(item.image)}" width="${width}" height="${height}" alt="" loading="lazy" decoding="async"></a>
      <div><h2>${link(item.name,equipmentDetailPath(item.id),locale)}</h2><p>${value(item.overview,locale)}</p>${link(['View service details ↗','查看独立服务详情 ↗'],equipmentDetailPath(item.id),locale,'service-system-link')}</div>
    </article>`;
  }).join('')}</div>`;
}
