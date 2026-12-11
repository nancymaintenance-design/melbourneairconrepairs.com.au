import type { EquipmentDelivery } from './equipment-delivery-types.ts';

export const residentialEquipmentDelivery: readonly EquipmentDelivery[] = [
  {
    equipmentId:'wall-split',
    focus:[
      ['Room and capacity','房间负荷'],
      ['Pipes and drains','配管排水'],
      ['Service access','检修通道']
    ],
    planning:[
      'We assess room use, glazing and indoor and outdoor positions, then agree the pipe route, drainage, mounting and electrical scope so the installation reflects the property and future service access.',
      '我们结合房间用途、玻璃窗及室内外机位置，确认配管、排水、固定和用电范围，把日后检修空间一并纳入施工安排。'
    ],
    commissioning:[
      'We verify the agreed operating modes, fan response, mounting and condensate discharge after the work, recording any remaining limits so the handover explains what has been checked on site.',
      '完工后我们复核约定运行模式、风机响应、固定和冷凝水排放，记录仍存在的限制，让交付资料反映现场已完成的检查。'
    ],
    care:[
      'We inspect accessible filters, coils, fans and drains, distinguish cleaning from repair needs and record reused components, helping the next service target the equipment condition without unnecessary dismantling.',
      '我们检查可达滤网、盘管、风机和排水，区分清洗与维修需求，记录沿用部件，方便后续按设备状态安排维护并减少重复拆装。'
    ]
  },
  {
    equipmentId:'multi-split',
    focus:[
      ['Approved combinations','组合兼容'],
      ['Shared capacity','共用容量'],
      ['Individual drains','逐台排水']
    ],
    planning:[
      'We confirm approved indoor and outdoor combinations, the rooms used together and each branch route, then agree shared outdoor clearances and separate drains before setting the installation or changeover scope.',
      '我们核对认可的室内外机组合、同时使用的房间和各支路走向，确认共用外机净空与各内机排水，再确定安装或换新范围。'
    ],
    commissioning:[
      'We compare controller response, airflow and drainage at the agreed heads, then review combined operation with the outdoor unit so a room-specific issue remains distinguishable from a shared-system fault.',
      '我们逐台复核约定内机的控制响应、风量和排水，再检查与室外机的组合运行，使单房间问题与共用系统故障清楚区分。'
    ],
    care:[
      'We record each indoor head’s filters, coil and drain condition alongside the common outdoor unit, allowing future servicing to follow the affected room and preserving verified compatibility information for replacement.',
      '我们按房间记录内机滤网、盘管和排水状态，同时记录共用室外机，方便后续针对受影响房间维护，并保留已核验的换新兼容资料。'
    ]
  },
  {
    equipmentId:'ducted',
    focus:[
      ['Supply and return','送回风路'],
      ['Zone response','分区响应'],
      ['Future access','检修拆装']
    ],
    planning:[
      'We assess room loads, roof access, supply ducts and return paths, then plan compatible zones and service openings around household use before agreeing installation work or retained duct connections.',
      '我们评估房间负荷、屋顶通道、送风管与回风路径，结合家庭使用安排兼容分区和检修开口，再确认安装与风管沿用范围。'
    ],
    commissioning:[
      'We check controller requests, damper movement, condensate discharge and airflow in representative zone combinations, recording operating conditions and remaining restrictions so the handover reflects how the connected system responds.',
      '我们在代表性分区组合下检查控制请求、风阀动作、排水和送风，记录运行条件及仍存在的限制，使交付资料对应整套系统响应。'
    ],
    care:[
      'We inspect the return filter and accessible coils, fans, drains and duct connections, separating equipment servicing from additional duct work and identifying which control or insulation defects require further attention.',
      '我们检查回风滤网及可达盘管、风机、排水和风管接口，区分设备保养与额外风管作业，列明仍需处理的控制或保温缺陷。'
    ]
  },
  {
    equipmentId:'floor-console',
    focus:[
      ['Low-level airflow','低位送风'],
      ['Recess suitability','凹位适配'],
      ['Drain levels','排水标高']
    ],
    planning:[
      'We assess furniture, the selected console’s air paths and fixing surface, then confirm drain levels and connection routes; any former heater recess is checked for model clearances and future panel removal.',
      '我们结合家具、所选落地机气流与固定面核对排水标高和接口路径，旧暖炉凹位另行检查机型净空及日后面板拆取条件。'
    ],
    commissioning:[
      'We verify the agreed heating or cooling response, low-level airflow, stable fixing and drain discharge, then record model details and access conditions so the fixed installation is clearly documented.',
      '我们复核约定冷暖响应、低位送风、固定和排水，再记录具体机型及检修条件，让固定式落地机的安装与运行状态清楚可查。'
    ],
    care:[
      'We service accessible filters, coil and fan components, review the tray and drain path and record panel clearances, helping later maintenance proceed without avoidable disruption to furniture and surrounding finishes.',
      '我们保养可达滤网、盘管和风机，检查接水盘与排水路径并记录面板净空，方便后续维护，减少不必要的家具移动和周边饰面改动。'
    ]
  },
  {
    equipmentId:'bulkhead',
    focus:[
      ['Usable ceiling space','吊顶净空'],
      ['Filtered return air','过滤回风'],
      ['Removal access','拆装通道']
    ],
    planning:[
      'We measure the usable ceiling cavity and coordinate the selected indoor unit, short ducts, filtered return and service openings, including a practical removal route before enclosure or finish work is agreed.',
      '我们测量吊顶可用空间，协调所选内机、短风管、过滤回风和检修开口，在确认封板或饰面作业前，一并安排实际拆装路线。'
    ],
    commissioning:[
      'We compare control commands with fan and grille delivery, verify accessible condensate or pump discharge and record concealed limits, so the handover distinguishes completed checks from areas requiring further access.',
      '我们对照控制指令与风机、风口送风，核验可达的冷凝水或水泵排放，并记录隐蔽限制，清楚区分已检项目与仍需开口的部位。'
    ],
    care:[
      'We inspect agreed filters, coils, fans and drain components through the available openings, recording restrictions and deterioration so future servicing can target the hidden equipment rather than only the visible grille.',
      '我们通过现有开口检查约定滤网、盘管、风机和排水部件，记录通道限制及老化，使后续保养针对暗藏设备，而不只检查可见风口。'
    ]
  },
  {
    equipmentId:'evaporative',
    focus:[
      ['Roof connections','屋顶接口'],
      ['Water distribution','湿帘布水'],
      ['Air delivery','送风路径']
    ],
    planning:[
      'We confirm roof access, mounting and the selected cooler’s opening and connection requirements, then agree water, drain and duct work with any separate roof repairs identified before equipment handling.',
      '我们核对屋顶通道、固定及所选机组的开口和接口，确认供水、排水与风管作业，并在搬运前列明需另行安排的屋面修复。'
    ],
    commissioning:[
      'We review pad wetting, fan and controller response and applicable drain operation after the agreed work, recording outdoor conditions so the result is assessed as an evaporative system rather than refrigerated cooling.',
      '完成约定作业后，我们复核湿帘布水、风机、控制及适用排水运行，记录室外条件，按蒸发冷风系统的实际原理评估表现。'
    ],
    care:[
      'We inspect pads, reservoir surfaces, pump filters and water channels, separate routine cleaning from deteriorated parts and document seasonal items, helping later visits follow the cooler’s condition and roof access.',
      '我们检查湿帘、水箱表面、水泵滤网和水道，区分例行清洁与老化部件，记录季节项目，方便后续按机组状态和屋顶通道安排维护。'
    ]
  }
];
