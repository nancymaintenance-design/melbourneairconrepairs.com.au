import type { ServiceContent } from './service-content-types.ts';

export const commercialServiceContent: ServiceContent = {
  slug:'commercial-hvac',
  heading:['Commercial Air Conditioning Services in Melbourne','墨尔本商业空调服务'],
  subtitle:['Ceiling cassette and ducted air conditioning installation, VRF repairs and planned HVAC maintenance.','吸顶机与风管空调安装、VRF 多联机维修及商业暖通计划维保。'],
  intro:[
    'We work on ceiling cassette air conditioners, VRF systems, rooftop packaged units, commercial ducted splits, air handling units and fan coil units. We trace faults across the equipment, controls and areas served, then agree on access and testing with the people responsible for the building and the tenancy.',
    '我们检修吸顶机、VRF 多联机、屋顶整体式机组、商用风管分体机、空气处理机组和风机盘管。我们结合设备、控制和受影响区域定位故障，并和物业及租户负责人确认进场、停机和验收安排。'
  ],
  sections:[
    {
      id:'commercial-projects',
      title:['Commercial fit-outs, large spaces and breakdowns','商业装修、大空间选型与故障报修'],
      intro:[
        'We plan commercial air conditioning for Melbourne offices, retail tenancies and showrooms, including fit-outs that change the layout or hours of use. We establish which spaces the existing system serves and who manages shared equipment so we can plan the work with the right building contact.',
        '我们为墨尔本办公室、零售商铺和展厅提供商业空调服务，也承接改变空间布局或使用时段的装修项目。我们先确认现有系统服务哪些区域、共用设备由谁管理，再与相应负责人安排工作。'
      ],
      work:[
        {title:['Capacity assessment for large spaces','大空间冷暖负荷与容量评估'],text:[
          'For a large space we assess occupancy, glazing, equipment loads, hours and outdoor air needs. We compare heating and cooling capacity in kW at expected operating conditions, alongside zoning, equipment locations and whether ducts can be reused.',
          '大空间选型时，我们评估人员、玻璃、设备发热、使用时段和新风需求，比较各机型在预期工况下能提供的制冷量与制热量，并核对分区、机位和风管复用条件。'
        ]},
        {title:['Fit-out and changeover coordination','装修配套与换机协调'],text:[
          'We agree on ceiling and roof access, service openings, controls and the work sequence with the project team. We identify which parts of the tenancy can stay in use and what must be isolated before agreeing on the work window.',
          '我们与项目团队确认吊顶和屋面进场、检修口、控制接口及施工顺序。确定作业窗口前，先划清可继续使用的区域，以及需隔离的场地和设备。'
        ]},
        {title:['Fault location and affected areas','故障位置与受影响区域'],text:[
          'We use equipment IDs, alarm records and the affected zones to plan diagnosis. At the visit we check whether the fault follows one unit, a branch or common plant. We set out the confirmed repair or further investigation in the quote.',
          '我们通过设备编号、报警记录及受影响区域安排排查。进场后确认问题集中于单台机组、某一支路还是共用设备，并在报价中写明已确认的维修项目及仍需调查的事项。'
        ]}
      ],
      benefit:[
        'For the tenant or building manager, a quote that identifies affected areas, permissions and testing makes it easier to compare scope, understand downtime and decide what work can be staged around trading.',
        '报价注明受影响区域、进场审批和验收项目，租户及物业就能按同一范围比较方案、判断停机影响，并决定哪些工作可以配合营业分段完成。'
      ],
      keywordIds:['C21','C30','C34'],
      related:[{label:['Office fit-out HVAC planning','办公室装修空调规划'],path:'/advice/office-fitout-hvac-planning/'},{label:['Air conditioning installation','空调安装服务'],path:'/services/installation/'}]
    },
    {
      id:'cassette',
      title:['Ceiling cassette installation, repairs and servicing','商用吸顶机安装、维修与保养'],
      intro:[
        'We install and service ceiling cassette air conditioners in shops, cafés and offices. A cassette can provide four-way air delivery where wall space is limited, provided the ceiling layout, indoor and outdoor combination, drainage and service access suit the unit.',
        '我们为商铺、咖啡馆和办公室安装、维修及保养天花吸顶机。墙面空间有限时可评估四向送风机型，选型要结合吊顶布局、内外机配对、排水条件和检修空间。'
      ],
      work:[
        {title:['Cassette installation and commissioning','吸顶机勘查、安装与调试'],text:[
          'We check the ceiling grid, unit supports, airflow around fittings and access to the drain components. We verify the allowed drain lift and route, then test drainage and cooling operation at commissioning under the manufacturer’s specified conditions.',
          '我们核对吊顶龙骨、设备支撑、灯具周围的送风空间及排水部件的检修条件。按机型核对可用扬程和排水走向，再依照厂商要求测试排水与制冷运行。'
        ]},
        {title:['Cooling and condensate fault diagnosis','制冷不足与滴水故障诊断'],text:[
          'If a cassette runs without cooling the space, we review the controller and fault history and check the fan, vanes and sensors. For dripping we trace the water back through the tray, pump, float and drain line and check for other moisture sources.',
          '机组运行但室内不凉时，我们核对控制器和报警记录，并检查风机、导风叶片和传感器。滴水时，我们检查接水盘、水泵、浮球和冷凝水管，再排查保温结露等其他水源。'
        ]},
        {title:['Cassette servicing and replacement assessment','吸顶机保养与换新评估'],text:[
          'Servicing can cover the filter, coil face, fan wheel and drain pan where accessible. When an older cassette needs replacement, we check the opening, refrigerant, controllers, and supported indoor and outdoor combinations before quoting an indoor-only or complete changeover.',
          '保养可涵盖可接近的滤网、盘管表面、风轮和接水盘。旧机考虑更换时，我们会核对吊顶开口、冷媒种类、控制器和厂商允许的内外机组合，再报价更换内机或整套系统。'
        ]}
      ],
      benefit:[
        'We agree a visit that accounts for trading and report what was cleaned, repaired or tested. An identified leak source and drainage check give the operator a clear basis for follow-up and ceiling repair decisions.',
        '我们结合营业安排上门并记录清洁、检修与试运行结果。确认水源并复核排水后，运营方更容易判断是否还需要处理吊顶饰面或安排后续维护。'
      ],
      keywordIds:['C11','C12','C13','C14','C15'],
      related:[{label:['Commercial cassette leaks explained','商用吸顶机滴水指南'],path:'/advice/cassette-leak/'},{label:['VRF and VRV systems','VRF 与 VRV 多联机'],path:'/services/commercial-hvac/#vrf'}]
    },
    {
      id:'vrf',
      title:['Commercial VRF and Daikin VRV systems','商用 VRF 与大金 VRV 多联机'],
      intro:[
        'We assess variable refrigerant flow systems serving multiple rooms, floors or tenancies. Shared outdoor units, refrigerant branches and communications mean one complaint can come from a local indoor unit or a component common to several zones.',
        '我们评估服务多个房间、楼层或租户区域的 VRF 多联机。室外模块、冷媒支路和通讯线路可能由多个分区共用，因此同一种故障表现可能来自单台内机，也可能来自共用部件。'
      ],
      work:[
        {title:['VRF capacity, piping and control groups','VRF 容量、配管与控制分组'],text:[
          'For a new installation or fit-out, we check connected capacity, the outdoor module, pipe routes and branch arrangement. We establish how the areas will be controlled and which indoor units share a schedule, controller or branch selector.',
          '新装或装修改造时，我们核对连接容量、室外模块、冷媒管走向和支路布置，明确各分区的控制方式，以及哪些室内机共用时段、控制器或支路选择器。'
        ]},
        {title:['VRF fault location and affected branches','异常机组与共用支路定位'],text:[
          'On Daikin VRV and other VRF systems we use the applicable model documentation and controller history. We compare reporting and non-reporting units, check power and communications, and verify addressing before scoping a controller, wiring or equipment repair.',
          '针对大金 VRV 及其他 VRF 机组，我们按对应型号查阅资料和报警历史。比较可通讯与失联设备，检查供电、通讯和地址，再确定需要维修控制器、线路还是机组本体。'
        ]},
        {title:['Unit compatibility and commissioning after modifications','增换内机兼容性与重新调试'],text:[
          'Before adding or replacing an indoor unit, we assess model generation, refrigerant, branch arrangement, controls and remaining capacity. Once changed, we recommission the affected equipment and verify unit recognition, operating modes and zone response where the scope requires.',
          '增加或更换内机前，我们核对设备代际、冷媒、支路、控制和系统余量。按项目要求对受影响设备重新调试，验证机组识别、运行模式及分区响应。'
        ]}
      ],
      benefit:[
        'We report which areas share the fault and what the completed checks show. This helps building managers plan access and decide whether to carry out a targeted repair, upgrade a branch or assess wider replacement.',
        '我们记录哪些区域受同一故障影响及实际测试结果，帮助物业安排进场并判断是否适合做局部维修、支路改造或更大范围的换新评估。'
      ],
      keywordIds:['C26','C27','C28'],
      related:[{label:['Reading VRF fault history','VRF 报警与通讯故障指南'],path:'/advice/vrf-fault/'},{label:['Controls and system optimisation','控制与系统优化'],path:'/services/optimisation/'}]
    },
    {
      id:'rooftop',
      title:['Rooftop packaged air conditioning','商用屋顶整体式空调'],
      intro:[
        'A rooftop packaged unit puts the compressor, coils and supply fan in one cabinet and serves the floor through supply and return ducts. We assess these units for showrooms, retail floors and other commercial spaces that have suitable roof and duct connections.',
        '屋顶整体式机组把压缩机、盘管和送风机集成在同一机柜内，经送回风管服务楼层。我们结合屋面条件和风管接口，为展厅、零售卖场及其他商业空间评估此类设备。'
      ],
      work:[
        {title:['Rooftop positions, bases and connections','屋面机位、底座与接口'],text:[
          'For installation or replacement, we check capacity, footprint, duct openings, electrical supply, drainage and service clearances. We agree with the site team who is responsible for structural checks, weatherproofing, roof access and any lifting needed for the work.',
          '安装或更换前，我们核对容量、机柜外形、风管开口、供电、排水和检修空间，并与现场团队明确结构核查、防水、屋面进场和所需吊装的责任。'
        ]},
        {title:['Refrigeration and airflow diagnostics','制冷回路与送风故障诊断'],text:[
          'When cooling is poor or the unit stops, we review alarms and check the supply fan, condenser fan, coils and sensors. On fitted units we also compare outdoor-air damper command and movement, including economy-cycle operation under suitable conditions.',
          '遇到制冷差或停机，我们核对报警、送风机、冷凝风机、盘管和传感器。机组配有外气阀时，我们也比对控制指令与实际阀位，并在适宜工况下检查新风经济运行。'
        ]},
        {title:['Packaged unit servicing and operating records','整体式机组维保与试运行记录'],text:[
          'Planned service can cover filters, coils, fan assemblies, belts where fitted, drains, and electrical or controller checks. For a changeover we verify duct transitions, airflow and control response as agreed, and document the readings and any outstanding work.',
          '计划维保可包括滤网、盘管、风机组件、适用机型的皮带、排水，以及电气和控制检查。换机后按约定验证风管改接、风量与控制响应，并记录读数及后续工作。'
        ]}
      ],
      benefit:[
        'A scope that includes roof logistics, duct adaptation and operating checks helps compare repair and replacement on the same basis. It also shows when occupied areas or trading may be affected.',
        '把屋面进场、风管改接及运行检查列进方案后，可以按同一范围比较维修与换新，也能明确哪些使用区域或营业时段可能受到影响。'
      ],
      keywordIds:['C16','C17','C18','C19','C20'],
      related:[{label:['Packaged or ducted split comparison','整体机与风管分体机选型指南'],path:'/advice/packaged-vs-ducted-split/'},{label:['Planned commercial maintenance','商业空调计划维保'],path:'/services/maintenance/'}]
    },
    {
      id:'commercial-ducted',
      title:['Commercial ducted split air conditioning','商用风管分体空调'],
      intro:[
        'A commercial ducted split has a separate outdoor unit and an indoor fan-and-coil unit connected by refrigerant pipework. We assess how the indoor unit delivers air through the tenancy, including rooms added or subdivided during a fit-out.',
        '商用风管分体机由独立室外机和带风机、盘管的室内机组成，两者通过冷媒管相连。我们评估系统如何经风管向租户区域送风，也核对装修后新增加或隔开的房间。'
      ],
      work:[
        {title:['Indoor and outdoor unit matching','室内外机匹配与安装条件'],text:[
          'For installation we verify the manufacturer’s unit pairing, pipe route, ceiling access and drainage. We match fan capability to the available duct path and static pressure, then check the proposed return-air route and the controls for each intended zone.',
          '安装前，我们按厂商要求核对内外机配对、配管走向、吊顶进场和排水。我们结合风管路径与外部静压选择风机，并检查分区控制和回风路线。'
        ]},
        {title:['Equipment faults and uneven airflow','设备故障与风量分布异常'],text:[
          'If heating is weak, we compare the symptoms with normal defrost behaviour for that model and check the controls, indoor fan, outdoor unit and refrigerant circuit as applicable. For uneven airflow, we check dampers, diffusers, return openings, duct leakage and insulation after alterations.',
          '制热不足时，我们核对所见现象是否属于机型的正常除霜，再按需要检查控制、室内风机、室外机和冷媒回路。风量不均时，我们检查风阀、风口、回风开口、风管漏风及改造后的保温状况。'
        ]},
        {title:['Existing duct compatibility and commissioning','原有风管兼容性与调试'],text:[
          'For a replacement we inspect the duct condition and check whether the new unit’s airflow, refrigerant connections and controls suit what is installed. We test representative outlets, drainage and zone response in the agreed operating modes, and record any remaining restrictions.',
          '换机前，我们检查原有风管状态，核对新机风量、冷媒连接及控制是否适配。我们在约定的运行模式下测试代表性风口、排水和分区响应，并记录仍存在的限制。'
        ]}
      ],
      benefit:[
        'We can define a fault or changeover scope by room and component. That gives the operator a practical way to compare targeted airflow repairs with equipment replacement and to plan work around each tenant area.',
        '把故障或换机范围落实到分区和部件后，运营方可比较局部送风修复与设备换新的成本和影响，也更容易按各租户的使用时段安排作业。'
      ],
      keywordIds:['C22','C23','C24','C25'],
      related:[{label:['Compare packaged and ducted split systems','比较整体机与风管分体机'],path:'/advice/packaged-vs-ducted-split/'},{label:['Refrigerant pipework and breakdown repairs','冷媒管路与故障维修'],path:'/services/repairs/'}]
    },
    {
      id:'ahu',
      title:['Air handling unit servicing and refurbishment','空气处理机组 AHU 检修、保养与翻修'],
      intro:[
        'We inspect air handling units serving retail, office and industrial spaces. One AHU can filter, heat or cool air and distribute it to several zones. We compare the condition of the central unit with the performance of the connected ducts and terminals.',
        '我们检查服务商场、办公楼和工业空间的空气处理机组。单台 AHU 可过滤及调节空气，再通过风管分配到多个区域。我们把机组本身的状态与所连接风管、末端的表现对照，确定故障范围。'
      ],
      work:[
        {title:['Fan, filter and coil condition','风机、滤网与盘管状态'],text:[
          'A service can cover filter condition and differential pressure, coil faces, drain trays and dampers. For weak delivery, noise or vibration, we check fan speed and feedback, motor or drive condition, bearings and duct static pressure under operating conditions.',
          '维保可检查滤网状态和压差、盘管表面、接水盘及风阀。出现风量不足、异响或振动时，我们在运行工况下核对风机转速与反馈、电机或驱动器状态、轴承和风管静压。'
        ]},
        {title:['Condensate drainage and air distribution faults','冷凝水排放与空气输送故障'],text:[
          'We check for a blocked or ineffective condensate path, including the drain trap and pressure at the pan while the fan runs. Where complaints are local, we inspect the affected supply outlets, return path and damper response before altering common equipment.',
          '我们检查排水是否受堵或失效，包括风机运行时接水盘一侧的压力与存水弯。投诉集中在个别区域时，我们会先检查该区域的送风口、回风路径和风阀响应，再评估是否要调整共用设备。'
        ]},
        {title:['Air handling unit refurbishment and replacement options','空气处理机组翻修及换新方案'],text:[
          'For ageing equipment we assess casing, coil, fan assemblies and the plantroom route for removing components. We set out the serviceable parts, the work required and the acceptance checks, including airflow, drainage or controls depending on what has changed.',
          '老旧机组评估涵盖机壳、盘管、风机组件和机房部件搬出通道。我们列出可留用部件、施工范围及验收内容，并按实际改动核对风量、排水或控制。'
        ]}
      ],
      benefit:[
        'Our findings give building teams a basis for isolating the fault, deciding whether to clean, repair or refurbish, and planning a work window that accounts for the areas dependent on the AHU.',
        '这些检查结果可帮助设施团队确定故障范围、比较清洁、维修与翻修的工作量，并结合依赖该机组的区域安排合适的施工窗口。'
      ],
      keywordIds:['I06','I07','I08','I09','I33'],
      related:[{label:['AHU airflow troubleshooting','AHU 风量故障指南'],path:'/advice/ahu-airflow-troubleshooting/'},{label:['Central plant and industrial HVAC','工业暖通与中央机房'],path:'/services/industrial-hvac/'}]
    },
    {
      id:'fcu',
      title:['Fan coil unit installation, repairs and maintenance','风机盘管 FCU 安装、维修与保养'],
      intro:[
        'We service fan coil units in office tenancies, hotel rooms and common areas. We identify the terminal and its supply system first. A chilled-water FCU depends on central water service and local air delivery, and either side can affect comfort.',
        '我们为办公租户区域、酒店客房和楼宇公共空间提供风机盘管服务。我们先辨明末端机组和所接系统。冷冻水风机盘管同时依赖中央供水和局部送风，两个环节都可能影响室内冷暖。'
      ],
      work:[
        {title:['Water flow and valve response','水流、阀门和执行器响应'],text:[
          'For a fan running with little cooling, we compare supply and return water temperatures and check movement of the fitted two-way or three-way valve against its command. We inspect the strainer, branch flow and possible trapped air to distinguish local and central faults.',
          '风机在转但冷量不足时，我们对照供回水温度，核对现场两通阀或三通阀的控制指令与执行器动作，并检查过滤器、支路水流和积气情况，判断问题位于末端还是中央供水。'
        ]},
        {title:['Drainage, fan noise and airflow faults','滴水、风机异响及风量故障'],text:[
          'We inspect the drain pan, pump where fitted and pipe insulation to locate the water source. Servicing includes accessible filters and coils as agreed. For noise or weak airflow we check the fan wheel, bearings, motor, speed control and the supply and return paths.',
          '我们通过检查接水盘、配置的排水泵和水管保温定位水源。保养按约定处理可达的滤网和盘管。出现异响或风量不足时，我们检查风轮、轴承、电机、调速控制以及送回风路径。'
        ]},
        {title:['Fan coil and control compatibility','风机盘管与控制兼容性'],text:[
          'For a new or replacement FCU we check ceiling removal space, water flow, static pressure, valve type and thermostat or BMS compatibility. We test drainage, fan speeds and water-side response in agreed modes, with terminal airflow checks where required.',
          '新装或换机时，我们核对吊顶拆装空间、水流、静压、阀门类型及温控器或楼控兼容性。我们按约定模式验证排水、风速和水侧响应，并按需要核对末端风量。'
        ]}
      ],
      benefit:[
        'A report can show whether targeted valve, fan or drain work is sufficient and which checks depend on the plant operator. The building team can plan a room-by-room repair or compare terminal replacement without assuming the chiller must also change.',
        '服务报告可说明局部阀门、风机或排水维修是否足够，以及哪些检查需机房操作方配合。物业可据此按房间安排维修，或评估单独更换末端机组的可行性。'
      ],
      keywordIds:['C01','C02','C03','C04','C05','C06','C07','C08','C09','C10'],
      related:[{label:['Fan coil water leaks and unstable temperature','风机盘管滴水与温度异常指南'],path:'/advice/fcu-leaking-water/'},{label:['HVAC controls and optimisation','暖通控制与系统优化'],path:'/services/optimisation/'}]
    }
  ],
  quote:{
    title:['Commercial HVAC quotation and site assessment','商业空调现场评估与报价'],
    text:[
      'We use the site details to define the work, who can approve access and what the operator needs to keep running. A repair quotation can identify further investigation if the part or fault is still unconfirmed.',
      '我们结合现场资料划定工作范围、明确进场审批方，并确认运营方需保留哪些区域运行。如果故障部件或原因仍待核实，报价会列出进一步检查的范围。'
    ],
    points:[
      ['Equipment ID, model and location, plus a description of the symptom or change planned','设备编号、型号与位置，以及故障表现或拟改造内容'],
      ['Areas served, tenant or building responsibilities, access and operating hours','设备服务区域、租户与物业责任、进场条件和营业时段'],
      ['Approved isolation or shutdown window, including any staged restart or testing required','可安排的隔离和停机窗口，以及所需的分段恢复或测试']
    ]
  },
  handover:{
    title:['Commercial HVAC commissioning and handover','商业空调调试与交付'],
    text:[
      'We agree on the acceptance checks for the equipment and scope, then tell site staff what we measured, what changed and what still needs follow-up.',
      '我们按设备和作业范围约定验收项目，向现场负责人说明测得的数据、实际修改的内容和仍需跟进的事项。'
    ],
    checks:[
      ['Operating mode, airflow and drainage checks applicable to the work','按施工范围核对运行模式、风量和排水'],
      ['Controller commands, unit or zone response and relevant alarms','核对控制指令、机组或分区响应及相关报警'],
      ['Equipment records, readings, parts or configuration changes and follow-up items','记录设备信息、关键读数、换件或设置变更及后续事项']
    ]
  }
};
