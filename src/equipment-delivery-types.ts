import type { Text } from './content.ts';

export interface EquipmentDelivery {
  equipmentId: string;
  focus: readonly [Text,Text,Text];
  planning: Text;
  commissioning: Text;
  care: Text;
}
