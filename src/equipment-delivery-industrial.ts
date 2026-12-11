import type { EquipmentDelivery } from './equipment-delivery-types.ts';

export const industrialEquipmentDelivery: readonly EquipmentDelivery[] = [
  {
    equipmentId:'chiller',
    focus:[
      ['Water flow proof','水流条件核验'],
      ['Heat rejection','散热能力检查'],
      ['Plant interfaces','主机接口协调']
    ],
    planning:[
      'We confirm the chiller duty, hydraulic connections, heat rejection, lifting route and available shutdown window, so repair or replacement planning reflects the building’s load and future maintenance access.',
      '我们先确认主机工况、水路接口、散热条件、吊装通道及停机窗口，使维修或换新方案兼顾建筑负荷和日后维护。'
    ],
    commissioning:[
      'We verify the agreed water-flow proof, operating protections and connected control response under available load, then record the conditions and outstanding checks to support a clear return to service.',
      '我们在可用负荷下核验约定水流、运行保护及控制响应，记录测试工况和待完成检查，便于现场确认恢复运行的依据。'
    ],
    care:[
      'Our maintenance scope follows the installed chiller type and its service history. We record comparable operating readings and identify coil, fan or water-side attention separately from specialist water-treatment duties.',
      '维保按主机类型及服务历史安排，我们记录可比较读数，分别说明盘管、风机、水侧维护与专门水处理责任。'
    ]
  },
  {
    equipmentId:'pumps',
    focus:[
      ['Circuit duty','水泵工况匹配'],
      ['Seals and bearings','密封轴承状态'],
      ['Standby response','主备切换响应']
    ],
    planning:[
      'We establish whether the pump serves chilled, heating or condenser water, then assess duty, connections, supports and isolation access so the replacement scope addresses the actual circuit.',
      '我们先区分冷冻水、采暖热水和冷却水回路，再核对水泵工况、接口、支撑及隔离条件，使更换范围对应实际用途。'
    ],
    commissioning:[
      'We check leakage, relevant pressure readings, drive feedback and any agreed duty/standby test after reinstatement, recording the available load and conditions so the facility can review the result.',
      '恢复水路后，我们核对密封、相关压力、变频反馈及约定主备测试，记录负荷和测试条件，方便设施团队复核运行结果。'
    ],
    care:[
      'We review seals, bearings, valves and strainers alongside pumping conditions, keeping mechanical findings distinct from control or circuit issues to help focus later maintenance and reduce repeated access work.',
      '我们结合泵组工况检查密封、轴承、阀门和过滤器，分清机械、控制及水路问题，使后续维护更有重点，减少反复拆检。'
    ]
  },
  {
    equipmentId:'plant-room',
    focus:[
      ['Asset-based planning','设备台账管理'],
      ['Shutdown coordination','停机作业协调'],
      ['Traceable records','运行记录追溯']
    ],
    planning:[
      'We map equipment numbers, operating roles, access and reporting needs, then group maintenance and corrective work around available backup and shutdown windows so the facility can plan interruptions.',
      '我们核对设备编号、运行职责、通道及报告要求，结合可用备用能力和停机窗口组织维保与修复，便于设施团队安排作业。'
    ],
    commissioning:[
      'Following agreed work, we verify the affected plant functions, changeover response and restoration conditions within the approved test window, recording what was demonstrated and what still needs a separate check.',
      '约定工作完成后，我们在核准窗口验证相关功能、切换响应和恢复条件，记录已确认结果，以及仍需另行安排的检查。'
    ],
    care:[
      'We maintain an asset-linked record of inspections, repairs, control changes and unresolved dependencies, allowing the next service visit to continue from existing evidence and helping the facility prioritise corrective work.',
      '我们按设备记录检查、维修、控制变更及未解决条件，使下一次服务能沿用现有依据，也便于现场安排后续工作的先后顺序。'
    ]
  },
  {
    equipmentId:'ahu',
    focus:[
      ['Filter resistance','过滤阻力检查'],
      ['Airflow response','风量响应核验'],
      ['Coil access','盘管检修条件']
    ],
    planning:[
      'We confirm the air-handling sections, served areas, filter arrangement, coil connections and removal route before agreeing repairs or refurbishment, so retained components and future service access are considered together.',
      '维修或翻修前，我们核对机组段、服务区域、过滤配置、盘管接口和搬运路径，把可留用部件与日后维护通道一起考虑。'
    ],
    commissioning:[
      'We check the agreed fan operation, damper response, airflow and drainage after work, recording the operating conditions and any wider balancing needs so the building team can assess restored performance.',
      '完工后，我们核对约定风机运行、风阀响应、风量及排水，记录测试工况与后续平衡需求，便于楼宇团队评估恢复情况。'
    ],
    care:[
      'We assess filters, accessible coils, fans, seals and service openings against the installed unit. Findings identify components needing attention and the access required, making the next maintenance scope easier to plan.',
      '我们按已安装机组检查滤网、可维护盘管、风机、密封和检修口，明确需关注的部件与进场条件，方便安排下一次维护。'
    ]
  },
  {
    equipmentId:'cleanroom',
    focus:[
      ['Environmental interfaces','环境要求对接'],
      ['Air path assessment','气流路径评估'],
      ['Agreed verification','约定范围核验']
    ],
    planning:[
      'We confirm the controlled area’s existing environmental requirements, HVAC equipment and production access conditions, then distinguish mechanical work from separately coordinated environmental testing so responsibilities and downtime are clear.',
      '我们确认受控区域既有环境要求、暖通设备及生产进场条件，将机械作业与另行协调的环境测试分开界定，明确责任和停机安排。'
    ],
    commissioning:[
      'We verify agreed mechanical and control functions, recording settings, test conditions and remaining dependencies. Classification or process acceptance stays with separately agreed parties before the area resumes its intended use.',
      '我们核验约定机械与控制功能，记录设置、测试条件和剩余事项；环境等级或工艺验收由另行约定的项目方配合完成。'
    ],
    care:[
      'Maintenance follows the installed filters, fans, coils and site procedures. We record restrictions, leakage or airflow changes against the affected assets, coordinating follow-up with production and environmental acceptance needs.',
      '维护按过滤、风机、盘管配置和现场流程开展，我们按设备记录阻力、漏风或气流变化，结合生产与环境验收需要安排跟进。'
    ]
  },
  {
    equipmentId:'air-distribution',
    focus:[
      ['Airflow measurement','风量测量依据'],
      ['Duct integrity','风管完整状态'],
      ['Maintainable access','保养检修通道']
    ],
    planning:[
      'We trace supply and return routes, affected zones, fan duty and service access before defining component or duct work, so the proposal addresses the actual distribution problem and building use.',
      '我们先核对送回风路径、受影响分区、风机工况和检修通道，再界定部件或风管作业，让方案对应实际输送问题和建筑用途。'
    ],
    commissioning:[
      'We compare relevant airflow or pressure readings after agreed repairs and adjustments, recording settings and operating conditions so the client can judge the result and identify any remaining system limitation.',
      '约定修复和调校后，我们对照相关风量或压力读数，记录设置与运行条件，便于客户评估结果，并了解仍存在的系统限制。'
    ],
    care:[
      'We review filter loading, damper access, duct joints and insulation within the agreed scope, keeping the maintenance record linked to affected zones so later work can be arranged with fewer repeated openings.',
      '我们按约定范围检查过滤负荷、风阀通道、风管接缝和保温，维护记录对应受影响分区，便于日后安排作业，减少反复开检。'
    ]
  }
];
