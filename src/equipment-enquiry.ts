import type { EquipmentSymptom, ServiceIntent } from './equipment-data.ts';
import type { Text } from './content.ts';

export const equipmentIssues: Record<EquipmentSymptom, { label:Text; detail:Text; service:ServiceIntent }> = {
  cooling:{label:['Not cooling or heating','不制冷或不制热'],detail:['My air conditioner is running but not cooling or heating as expected.','我的空调在运行，但制冷或制热效果异常。'],service:'repairs'},
  leak:{label:['Indoor unit or ceiling dripping','室内机或天花板滴水'],detail:['Water is dripping from the indoor unit or the ceiling.','室内机或天花板出现滴水。'],service:'repairs'},
  alarm:{label:['Controller or BMS alarm','控制器或楼宇管理系统报警'],detail:['The controller is blank, has stopped responding or is displaying an alarm.','控制器黑屏、无响应或显示故障报警。'],service:'repairs'},
  airflow:{label:['Weak airflow in one room or zone','单个房间或分区风量不足'],detail:['One room or zone has weaker airflow than the others.','一个房间或分区的风量明显不足。'],service:'optimisation'},
  pump:{label:['Plant-room leak, noise or vibration','泵房漏水、异响或振动'],detail:['Our plant room has a pump leak, unusual noise or vibration.','我们的机房泵组出现漏水、异响或振动。'],service:'repairs'},
  upgrade:{label:['Replacement or system upgrade','旧机换新或系统升级'],detail:['I would like a quote for replacing existing HVAC equipment or upgrading the system.','我想咨询暖通设备更换或系统升级的报价。'],service:'replacement'},
  maintenance:{label:['Routine servicing or maintenance agreement','例行保养或维保协议'],detail:['I would like a quote for routine servicing or a planned HVAC maintenance agreement.','我想咨询例行保养或暖通计划维保协议的报价。'],service:'maintenance'}
};

export function findEquipmentIssue(value: string | null) {
  if (!value || !Object.hasOwn(equipmentIssues,value)) return undefined;
  return equipmentIssues[value as EquipmentSymptom];
}

