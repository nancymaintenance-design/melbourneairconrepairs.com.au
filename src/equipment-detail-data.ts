import { equipment } from './equipment-data.ts';
import type { Equipment } from './equipment-data.ts';
import type { EquipmentDetailContent } from './equipment-detail-types.ts';
import { residentialEquipmentDetails } from './equipment-detail-residential.ts';
import { commercialEquipmentDetails } from './equipment-detail-commercial.ts';
import { industrialEquipmentDetails } from './equipment-detail-industrial.ts';

export const independentEquipment: readonly Equipment[] = equipment;

export const equipmentDetailContent: readonly EquipmentDetailContent[] = [
  ...residentialEquipmentDetails,
  ...commercialEquipmentDetails,
  ...industrialEquipmentDetails
];

export function getEquipmentDetail(id:string): EquipmentDetailContent {
  const content = equipmentDetailContent.find(item=>item.equipmentId===id);
  if (!content) throw new Error('Missing independent equipment content: '+id);
  return content;
}
