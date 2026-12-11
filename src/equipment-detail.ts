import type { Locale, Owner } from './content.ts';
import { equipmentDetailContent, independentEquipment } from './equipment-detail-data.ts';
import { equipmentServiceSlugs } from './service-destinations.ts';
import { buildEquipmentDetailView } from './equipment-detail-view.ts';

export function buildEquipmentDetails(locale:Locale) {
  return equipmentDetailContent.map(content=>{
    const item = independentEquipment.find(item=>item.id===content.equipmentId);
    if (!item) throw new Error('Missing independent equipment: '+content.equipmentId);
    const slug = equipmentServiceSlugs[item.id];
    const owner:Owner = {slug,name:item.name,heading:content.heading,intro:content.intro,image:item.image,sections:[],next:[]};
    return buildEquipmentDetailView(owner,{...content,slug},locale,item);
  });
}
