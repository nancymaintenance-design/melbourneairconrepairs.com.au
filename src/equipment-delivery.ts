import { residentialEquipmentDelivery } from './equipment-delivery-residential.ts';
import { commercialEquipmentDelivery } from './equipment-delivery-commercial.ts';
import { industrialEquipmentDelivery } from './equipment-delivery-industrial.ts';
import type { EquipmentDelivery } from './equipment-delivery-types.ts';

export const equipmentDelivery:readonly EquipmentDelivery[] = [
  ...residentialEquipmentDelivery,...commercialEquipmentDelivery,...industrialEquipmentDelivery
];

export function getEquipmentDelivery(id:string):EquipmentDelivery {
  const entry=equipmentDelivery.find(item=>item.equipmentId===id);
  if (!entry) throw new Error('Missing equipment delivery plan: '+id);
  return entry;
}
