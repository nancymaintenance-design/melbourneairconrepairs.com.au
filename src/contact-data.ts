import type { Text } from './content.ts';
import type { EquipmentCategory } from './equipment-data.ts';

export type ContactSystem = { id: string; label: Text; cue: Text };

export const contactAudiences: Record<EquipmentCategory,Text> = {
  residential: ['Home / apartment','住宅／公寓'],
  commercial: ['Commercial / property','商业／物业'],
  industrial: ['Industrial / plant room','工业／机房']
};

export const contactServices = {
  installation: ['Installation','安装'],
  repairs: ['Breakdown repair','故障维修'],
  maintenance: ['Maintenance / contract','保养／合同'],
  replacement: ['Replacement / upgrade','更换／升级'],
  optimisation: ['System optimisation','系统优化']
} as const satisfies Record<string,Text>;

const notSure: ContactSystem = {
  id:'not-sure',label:['Not sure','不确定设备'],cue:['Describe the unit, location or symptom','描述设备、位置或故障现象']
};

export const contactSystems: Record<EquipmentCategory,readonly ContactSystem[]> = {
  residential: [
    {id:'wall-split',label:['Wall / single split','挂壁／单分体'],cue:['Wall unit + one outdoor unit','墙挂室内机＋一台室外机']},
    {id:'multi-split',label:['Multi-split','多联分体'],cue:['One outdoor unit, multiple indoor units','一台室外机连接多台室内机']},
    {id:'ducted',label:['Ducted','住宅风管式'],cue:['Whole-home ducts, return air and zones','全屋送风、回风和分区']},
    {id:'evaporative',label:['Evaporative','蒸发式冷风'],cue:['Roof unit, water pump and pads','屋顶主机、水泵与湿帘']},
    {id:'floor-console',label:['Floor console','落地式／柜式'],cue:['Fixed low-level or upright indoor unit','固定式低位或立式室内机']},
    {id:'bulkhead',label:['Bulkhead','暗藏／局部风管机'],cue:['Indoor unit concealed in a bulkhead','吊顶内隐藏式室内机']},
    notSure
  ],
  commercial: [
    {id:'cassette',label:['Ceiling cassette','天花吸顶机'],cue:['Ceiling panel, tray and drain pump','天花面板、接水盘与冷凝水泵']},
    {id:'vrf',label:['VRF / VRV','VRF／VRV'],cue:['Indoor units, refrigerant branches and controls','多台内机、冷媒支路与通讯']},
    {id:'commercial-ducted',label:['Commercial ducted split','商用风管分体机'],cue:['Concealed indoor unit and separate outdoor unit','暗藏室内机与独立室外机']},
    {id:'rooftop',label:['Rooftop packaged RTU','屋顶整体式空调'],cue:['One rooftop cabinet with duct connections','连接风管的单柜屋顶整体机']},
    {id:'fcu',label:['Fan coil unit (FCU)','FCU 风机盘管'],cue:['Local fan, coil, valves and drain','末端风机、盘管、阀门与排水']},
    {id:'controls-bms',label:['Controls / BMS','控制与 BMS'],cue:['Controllers, sensors and alarms','控制器、传感器与报警']},
    notSure
  ],
  industrial: [
    {id:'ahu',label:['Air handling unit (AHU)','AHU 空气处理机组'],cue:['Fans, filters, coils and dampers','风机、滤网、盘管与风阀']},
    {id:'chiller',label:['Chiller / heat pump','冷水机组／热泵主机'],cue:['Air-cooled, water-cooled or heat-pump plant','风冷、水冷或冷热水主机']},
    {id:'hydronic-pumps',label:['CHW / HHW pumps','冷冻水／采暖热水泵'],cue:['Circulating pumps, seals and pressure','循环泵、密封、轴承与压差']},
    {id:'condenser-water',label:['Condenser water','冷却水回路'],cue:['Pumps, cooling tower and heat rejection','冷却水泵、冷却塔与排热回路']},
    {id:'plant-room',label:['Plant room','中央机房整体'],cue:['Chillers, pumps, valves and shutdowns','主机、水泵、阀门与停机安排']},
    {id:'cleanroom',label:['Cleanroom HVAC','洁净环境 HVAC'],cue:['Temperature, pressure and filtration','温湿度、压差与过滤']},
    {id:'air-distribution',label:['Air handling / distribution','空气处理与输送分配'],cue:['Ducts, fans, dampers and supply outlets','风管、风机、风阀及送风口']},
    {id:'bms-vsd',label:['VSD / BMS / automation','VSD／BMS／自动控制'],cue:['Drives, sensors and control logic','变频驱动、传感器与控制逻辑']},
    notSure
  ]
};
