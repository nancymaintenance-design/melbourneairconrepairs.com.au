import type { EquipmentLedger } from './equipment-ledger-types.ts';

export const commercialEquipmentLedgers: readonly EquipmentLedger[] = [
  {
    equipmentId:'cassette',
    title:['Ceiling cassette service scope','吸顶式空调服务范围'],
    overviewTitle:['Installation and ongoing care for ceiling cassettes','兼顾吊顶安装与日后维护的吸顶机服务'],
    items:[
      {sectionId:'installation',title:['Installation and access','安装与检修条件'],summary:['Ceiling access, drainage and unit matching','吊顶通道、排水与机型匹配']},
      {sectionId:'repairs',title:['Fault diagnosis and repairs','故障诊断与维修'],summary:['Cooling faults and condensate leak diagnosis','制冷异常与冷凝水滴漏诊断']},
      {sectionId:'maintenance',title:['Maintenance and changeovers','保养与兼容换新'],summary:['Filter servicing and compatible unit replacement','滤网维护与兼容设备换新']}
    ]
  },
  {
    equipmentId:'vrf',
    title:['VRF and VRV service scope','VRF／VRV 多联机服务范围'],
    overviewTitle:['Coordinated care for connected VRF systems','结合共用支路与分区需求的 VRF 服务'],
    items:[
      {sectionId:'installation',title:['Installation and grouping','安装与控制分组'],summary:['Connected capacity, branches and control groups','连接容量、支路与控制分组']},
      {sectionId:'repairs',title:['Alarms and fault diagnosis','报警与故障诊断'],summary:['Alarm history, communications and affected units','报警记录、通讯及故障机组']},
      {sectionId:'maintenance',title:['Maintenance and staged renewal','维保与分阶段换新'],summary:['Asset servicing and compatible staged replacements','按台维护与分阶段兼容换新']}
    ]
  },
  {
    equipmentId:'commercial-ducted',
    title:['Commercial ducted split service scope','商用风管分体服务范围'],
    overviewTitle:['Ducted split work planned around the tenancy','围绕租户使用安排商用风管分体服务'],
    items:[
      {sectionId:'installation',title:['Installation and fit-outs','安装与装修配套'],summary:['Matched units, ducts and ceiling access','内外机匹配、风管与吊顶通道']},
      {sectionId:'repairs',title:['Faults and uneven airflow','故障与送风不均'],summary:['Room airflow, zoning and equipment diagnosis','房间风量、分区与设备诊断']},
      {sectionId:'maintenance',title:['Maintenance and changeovers','维保与兼容换新'],summary:['Retained ducts, servicing and compatible changeovers','保留风管、保养与兼容换新']}
    ]
  },
  {
    equipmentId:'rooftop',
    title:['Rooftop package unit service scope','屋顶整体机服务范围'],
    overviewTitle:['Coordinated work for rooftop packaged systems','统筹屋面接口与后续维护的整体机服务'],
    items:[
      {sectionId:'installation',title:['Installation and lifting','安装与吊装协调'],summary:['Roof access, lifting and duct interfaces','屋面进场、吊装与风管接口']},
      {sectionId:'repairs',title:['Equipment fault repairs','设备故障维修'],summary:['Refrigeration, fans, dampers and control faults','制冷、风机、风阀与控制故障']},
      {sectionId:'maintenance',title:['Maintenance and operating checks','维保与运行核验'],summary:['Planned servicing and recorded operating checks','计划保养与有记录的运行检查']}
    ]
  },
  {
    equipmentId:'fcu',
    title:['Fan coil unit service scope','风机盘管 FCU 服务范围'],
    overviewTitle:['FCU care coordinated with the building systems','衔接楼宇水路、送风与控制的 FCU 服务'],
    items:[
      {sectionId:'water-side-repairs',title:['Water-side repairs','水侧故障维修'],summary:['Water flow, valves and central interfaces','水流、阀门与中央系统接口']},
      {sectionId:'maintenance',title:['Servicing and leak repairs','保养与漏水检修'],summary:['Filters, fans, coils and condensate drainage','滤网、风机、盘管与冷凝排水']},
      {sectionId:'replacement',title:['Installation and replacement','安装与兼容换新'],summary:['Unit compatibility, isolation and room access','机型兼容、隔离与房间进场']}
    ]
  },
  {
    equipmentId:'bms',
    title:['HVAC controls and BMS service scope','暖通控制与 BMS 服务范围'],
    overviewTitle:['Controls work grounded in actual equipment response','以设备实际响应为依据的暖通控制服务'],
    items:[
      {sectionId:'diagnostics',title:['Controls diagnosis','控制故障诊断'],summary:['Commands, schedules, interlocks and equipment response','指令、时间表、联锁与设备响应']},
      {sectionId:'sensors-and-signals',title:['Sensors and signals','传感器与信号'],summary:['Field readings, wiring and controller inputs','现场读数、线路与控制器输入']},
      {sectionId:'interfaces-and-optimisation',title:['Interfaces and optimisation','接口与控制优化'],summary:['Point mapping, trends and authorised changes','点位对应、历史趋势与授权修改']}
    ]
  }
];
