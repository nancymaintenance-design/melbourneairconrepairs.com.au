import type { EquipmentLedger } from './equipment-ledger-types.ts';

export const industrialEquipmentLedgers: readonly EquipmentLedger[] = [
  {
    equipmentId:'chiller',
    title:['Chiller plant services','冷水机组服务清单'],
    overviewTitle:['Chiller operation and long-term care','主机运行与后续维护一起考虑'],
    items:[
      {sectionId:'repairs',title:['Fault diagnosis','故障诊断'],summary:['Flow, alarms and heat rejection','水流、报警与散热条件']},
      {sectionId:'maintenance',title:['Planned maintenance','计划维保'],summary:['Equipment care and operating records','设备维护与运行记录']},
      {sectionId:'replacement',title:['Replacement and commissioning','换新与调试'],summary:['Connections, lifting and verified changeover','接口、吊装与换机核验']}
    ]
  },
  {
    equipmentId:'pumps',
    title:['HVAC pump services','空调水泵服务清单'],
    overviewTitle:['The pump and the circuit it serves','围绕水泵工况，兼顾整条回路'],
    items:[
      {sectionId:'repairs',title:['Pump repairs','水泵检修'],summary:['Leaks, vibration and circulation conditions','漏水、振动与循环条件']},
      {sectionId:'optimisation',title:['Controls and standby','控制与主备运行'],summary:['Drive response and standby changeover','变频响应与主备切换']},
      {sectionId:'replacement',title:['Installation and replacement','安装与更换'],summary:['Matched duty, isolation and reinstatement','工况匹配、隔离与恢复']}
    ]
  },
  {
    equipmentId:'plant-room',
    title:['Central plant services','中央机房服务清单'],
    overviewTitle:['Connected assets, planned maintenance','按设备关系，安排机房维保'],
    items:[
      {sectionId:'maintenance',title:['Maintenance programmes','维保计划'],summary:['Asset registers, tasks and service responsibilities','设备台账、项目与服务责任']},
      {sectionId:'repairs',title:['Plant fault investigation','机房故障排查'],summary:['Connected circuits and recurring fault causes','关联回路与反复故障原因']},
      {sectionId:'optimisation',title:['Standby and shutdowns','备用与停机协调'],summary:['Backup, shutdown windows and restoration','备用条件、停机窗口与恢复']}
    ]
  },
  {
    equipmentId:'ahu',
    title:['Air handling unit services','空气处理机组服务清单'],
    overviewTitle:['AHU performance from plant to occupied space','从机组到使用区域，评估空气处理表现'],
    items:[
      {sectionId:'maintenance',title:['AHU maintenance','机组维护'],summary:['Filters, fans, coils and service access','滤网、风机、盘管与检修通道']},
      {sectionId:'repairs',title:['Drainage and airflow','排水与送风检修'],summary:['Drainage, air paths and water supply','排水、气流路径与供水条件']},
      {sectionId:'replacement',title:['Refurbishment and replacement','翻修与更换'],summary:['Component renewal and verified recommissioning','部件更新与再调试核验']}
    ]
  },
  {
    equipmentId:'cleanroom',
    title:['Controlled-area HVAC services','洁净区域暖通服务清单'],
    overviewTitle:['Equipment care within your environmental requirements','结合环境要求，明确设备作业范围'],
    items:[
      {sectionId:'assessment',title:['Scope and interfaces','范围与责任接口'],summary:['Environmental requirements and equipment responsibilities','环境要求与设备作业责任']},
      {sectionId:'maintenance',title:['Coordinated HVAC maintenance','暖通维保协调'],summary:['Filters, equipment care and production coordination','过滤、设备维护与生产配合']},
      {sectionId:'repairs',title:['HVAC fault diagnosis','暖通故障诊断'],summary:['Airflow, pressure and control response','气流、压差与控制响应']}
    ]
  },
  {
    equipmentId:'air-distribution',
    title:['Air distribution services','空气输送服务清单'],
    overviewTitle:['Air delivery matched to the working space','结合实际空间，改善送回风表现'],
    items:[
      {sectionId:'repairs',title:['Airflow fault diagnosis','风量故障诊断'],summary:['Weak delivery and restricted return air','送风不足与回风受限']},
      {sectionId:'installation',title:['Duct and component work','风管与部件作业'],summary:['Duct joints, dampers and insulation','风管接缝、风阀与保温']},
      {sectionId:'optimisation',title:['Measured system balancing','系统测量与平衡'],summary:['Measured airflow, settings and operating conditions','风量测量、设置与运行工况']}
    ]
  }
];
