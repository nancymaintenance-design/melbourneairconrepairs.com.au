import { residentialEquipmentLedgers } from './equipment-ledger-residential.ts';
import { commercialEquipmentLedgers } from './equipment-ledger-commercial.ts';
import { industrialEquipmentLedgers } from './equipment-ledger-industrial.ts';
import type { EquipmentLedger } from './equipment-ledger-types.ts';
import type { ServiceSection } from './service-content-types.ts';

const ledgers:readonly EquipmentLedger[]=[...residentialEquipmentLedgers,...commercialEquipmentLedgers,...industrialEquipmentLedgers];

export function getEquipmentLedger(id:string,sections:readonly ServiceSection[]):EquipmentLedger {
  const matches=ledgers.filter(item=>item.equipmentId===id);
  if(matches.length!==1) throw new Error(`Expected one equipment service ledger: ${id}`);
  const ledger=matches[0];
  if(ledger.items.length!==sections.length || ledger.items.some((item,index)=>item.sectionId!==sections[index].id)) {
    throw new Error(`Equipment service ledger must match its service chapters: ${id}`);
  }
  return ledger;
}
