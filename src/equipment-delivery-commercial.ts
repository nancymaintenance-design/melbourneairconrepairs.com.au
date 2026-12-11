import type { EquipmentDelivery } from './equipment-delivery-types.ts';

export const commercialEquipmentDelivery: readonly EquipmentDelivery[] = [
  {
    equipmentId:'cassette',
    focus:[['Ceiling service access','吊顶检修通道'],['Condensate drainage','冷凝排水核验'],['Trading-area protection','营业区域保护']],
    planning:[
      'We coordinate the ceiling opening, supports, indoor and outdoor unit pairing, drainage route and work-area protection, with service access planned before the ceiling is finished to reduce later reopening.',
      '我们统筹吊顶开口、支撑、内外机匹配、排水路径及现场保护，饰面完成前落实维护通道，减少日后反复开拆。'
    ],
    commissioning:[
      'We test the agreed heating or cooling operation, fan response and condensate drainage after installation or repair, recording the conditions and any follow-up needed before affected ceiling finishes are reinstated.',
      '安装或维修后，我们按约定复核冷暖运行、风机响应与冷凝排水，记录测试工况，并说明吊顶恢复前仍需跟进的事项。'
    ],
    care:[
      'We organise filter, coil and drain servicing around the shop or office schedule, retaining records of access and previous repairs so later visits can address the actual unit condition.',
      '我们结合商铺或办公室时段安排滤网、盘管及排水维护，保留通道和维修记录，让后续服务对应设备实际状态。'
    ]
  },
  {
    equipmentId:'vrf',
    focus:[['Connected-unit compatibility','连接机组兼容'],['Branch fault boundaries','支路故障边界'],['Staged system testing','分阶段系统核验']],
    planning:[
      'We map the indoor units, shared branches, outdoor modules and controls before agreeing installation or changeover, with tenant access and compatible equipment combinations documented to avoid an unclear shared-system scope.',
      '我们先对应内机、共用支路、室外模块及控制，记录租户进场和兼容组合，再确定安装或换新范围，明确共用设备责任。'
    ],
    commissioning:[
      'We verify recognition, operating modes and the response of affected units after the agreed changes, recording the branches tested and any checks that need a later stage or different load.',
      '约定修改后，我们核验机组识别、运行模式和受影响设备响应，记录已测支路，以及需后续阶段或其他负荷补测的项目。'
    ],
    care:[
      'We maintain unit identities and service histories by room and shared equipment, using those records to organise servicing and investigate repeat alarms without losing track of earlier changes or restrictions.',
      '我们按房间和共用设备保留机组标识及服务历史，用于安排维护和反复报警排查，使后续工作沿用既有变更与限制记录。'
    ]
  },
  {
    equipmentId:'commercial-ducted',
    focus:[['Indoor-outdoor unit matching','内外机匹配'],['Duct and zone response','风管分区响应'],['Ceiling removal access','吊顶拆装通道']],
    planning:[
      'We match the separate indoor and outdoor units to the refrigerant route, duct duty, return path and controls, identifying ceiling openings and retained connections before the tenancy work is scheduled.',
      '我们结合冷媒路径、风管工况、回风和控制匹配独立内外机，排期前明确吊顶开口及保留接口，便于协调租户施工。'
    ],
    commissioning:[
      'We check agreed operating modes, representative outlets, drainage and zone response after the work, documenting any retained duct limitations so the handover reflects the conditions actually verified at the tenancy.',
      '完工后，我们核对约定运行模式、代表性风口、排水及分区响应，记录保留风管的限制，让交付对应现场实际核验结果。'
    ],
    care:[
      'We plan accessible filter, coil and drain maintenance around occupancy, with previous airflow findings retained so future servicing can distinguish routine cleaning from duct, zoning or equipment repair needs.',
      '我们结合使用时段安排可达滤网、盘管和排水维护，保留风量检查记录，便于区分清洁、风管分区修复与设备检修。'
    ]
  },
  {
    equipmentId:'rooftop',
    focus:[['Roof and lifting logistics','屋面吊装协调'],['Packaged-unit duct interfaces','整体机风管接口'],['Operating-window planning','运行窗口安排']],
    planning:[
      'We coordinate the packaged cabinet, base, supply and return openings, lifting route and roof access, identifying structural or weatherproofing interfaces with the responsible parties before a replacement is scheduled.',
      '我们统筹整体机柜、底座、送回风开口、吊装及屋面通道，换机排期前与责任方明确结构和防水接口，减少临时改动。'
    ],
    commissioning:[
      'We verify the relevant fan, heating or cooling, drainage and control response after the work, checking agreed duct connections and recording limitations that require another load or outdoor condition.',
      '施工后，我们核验相关风机、冷暖、排水和控制响应，检查约定风管连接，并记录需其他负荷或室外条件复测的限制。'
    ],
    care:[
      'We organise rooftop servicing around access, weather exposure and trading hours, keeping asset readings and interface findings together so recurring equipment maintenance and any separate roof work remain clear.',
      '我们结合屋面进场、露天环境和营业时段安排维保，将设备读数与接口记录对应，清楚区分例行设备维护及另行屋面工作。'
    ]
  },
  {
    equipmentId:'fcu',
    focus:[['Water-circuit responsibilities','水路责任衔接'],['Valve and fan response','阀门风机响应'],['Room-by-room coordination','逐房间作业协调']],
    planning:[
      'We identify the FCU, water branch, valves and controls before agreeing the work, coordinating water isolation, ceiling removal and room protection with the property to keep shared-service impacts visible.',
      '我们先辨明 FCU、水路支路、阀门和控制，与物业协调隔离、吊顶拆装及房间保护，再明确施工范围和共用系统影响。'
    ],
    commissioning:[
      'We compare fan speeds, valve commands, water conditions and actual terminal response, then verify the drainage affected by the work and identify checks that still depend on central plant operation.',
      '我们对照风速、阀门指令、水侧条件及末端实际响应，复核施工涉及的排水，并注明仍需中央机房配合完成的检查。'
    ],
    care:[
      'We organise accessible fan, filter, coil and drain servicing by room, recording valve and water-side findings so future attendance can distinguish local terminal work from issues requiring the plant operator.',
      '我们按房间安排可达风机、滤网、盘管及排水维护，记录阀门和水侧结果，便于区分局部末端工作与机房配合事项。'
    ]
  },
  {
    equipmentId:'bms',
    focus:[['Field-signal verification','现场信号核验'],['Authorised control changes','授权控制修改'],['Recorded sequence response','控制顺序记录']],
    planning:[
      'We define the affected assets, available points and authorised access with the site team, recording existing settings and specialist-provider interfaces before agreeing any schedule, controller or equipment-interface changes.',
      '我们与现场团队明确受影响资产、可用点位和权限，记录原设定及专业楼控方接口，再约定时间表、控制器或设备接口改动。'
    ],
    commissioning:[
      'We compare commands, sensor evidence and actual equipment response after authorised changes, documenting the verified result and releasing temporary overrides as agreed rather than assuming every alarm requires controller replacement.',
      '授权修改后，我们对照指令、探头依据和设备实际响应，记录结果并按约定解除临时强制；控制器是否更换以诊断为依据。'
    ],
    care:[
      'We retain settings, point references and available trend findings for later maintenance, identifying observations that need occupied hours or another load so follow-up work starts from a documented operating history.',
      '我们保留设定、点位及可用趋势结果，注明需营业时段或其他负荷继续观察的事项，让后续维护沿用有记录的运行历史。'
    ]
  }
];
