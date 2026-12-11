import type { Text } from './content.ts';

export interface EquipmentLedger {
  equipmentId:string;
  title:Text;
  overviewTitle:Text;
  items:readonly { sectionId:string; title:Text; summary:Text }[];
}
