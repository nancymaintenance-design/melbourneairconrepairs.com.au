import type { ServiceContent } from './service-content-types.ts';

export const residentialServiceContent: ServiceContent = {
  slug:'residential-hvac',
  heading:['Melbourne residential air conditioning services','墨尔本住宅空调服务'],
  subtitle:['Installation, repairs and servicing for split systems and ducted reverse-cycle air conditioning.','分体空调与风管式冷暖空调安装、维修及定期保养。'],
  intro:[
    'We install, repair, service and replace air conditioning in Melbourne houses, apartments and rental properties. Our scope covers wall-mounted and floor console split systems, multi-splits, ducted reverse-cycle systems, concealed bulkhead units and rooftop evaporative cooling. We assess the rooms you use, equipment access, pipe and drain routes and building constraints before proposing the work. For an existing fault, we explain what we find and what we can verify on site before quoting the repair or a changeover.',
    '我们为墨尔本独立屋、公寓和出租物业提供空调安装、维修、保养和换新，涵盖壁挂式及落地式分体机、多联分体机、风管式冷暖空调、局部吊顶暗藏机和屋顶蒸发式冷风机。提出方案前，我们会了解房间使用情况、设备检修条件、配管排水走向和楼宇限制。遇到故障，我们先说明已查明的问题及现场可以验证的项目，再报价维修或换新。'
  ],
  sections:[
    {
      id:'wall-split',
      title:['Wall-mounted split system installation, repairs and servicing','壁挂式分体空调安装、维修与保养'],
      intro:[
        'We supply and install reverse-cycle split systems or fit compatible equipment you supply. We assess room use, glazing, insulation and how air reaches occupied areas.',
        '我们供货安装壁挂式冷暖分体机，也安装符合现场条件的自购设备。选型会考虑房间用途、玻璃窗、保温和送风范围。'
      ],
      work:[
        {
          title:['Indoor position and outdoor clearance','室内外机选位与净空'],
          text:[
            'We compare back-to-back and longer pipe routes, including upstairs access and electrical requirements. We check outdoor inlet and discharge clearances, service access and how the base or bracket may transmit vibration into the building.',
            '我们比较背靠背和较长的走管方案，把楼上进场及用电条件纳入评估。室外机位置要核对进排风净空、检修通道，以及机座或墙支架可能向室内传递的振动。'
          ]
        },
        {
          title:['Cooling, heating and control fault diagnosis','制冷、制热与控制故障诊断'],
          text:[
            'When a unit runs without cooling, heats poorly or ignores its remote, we compare mode and sensor readings with fan, coil and outdoor operation. We check defrost behaviour where relevant and trace communication, receiver, control board or refrigerant faults against the symptoms.',
            '机组运转却不制冷、制热弱或不响应遥控时，我们对照运行模式、传感器读数、风机和盘管状态及室外机表现。必要时核对化霜过程，结合故障现象检查通讯、遥控接收、电控板或冷媒回路。'
          ]
        },
        {
          title:['Indoor leaks, cleaning and drainage','室内漏水、清洗与排水'],
          text:[
            'We inspect the indoor coil, blower wheel, filters and outdoor coil, and clean the components covered by the service. For dripping, we trace the tray, drain fall, outlet and pipe insulation, then check water reaches its intended discharge point.',
            '我们检查室内外盘管、风轮和滤网，清洁本次保养范围内的部件。遇到室内滴水，我们沿接水盘、排水坡度、排出口和配管保温追查，并核实冷凝水能排到指定位置。'
          ]
        },
        {
          title:['Split system replacement and commissioning','分体空调更换与调试'],
          text:[
            'Before a changeover we check whether the new model permits reuse of the existing pipework and whether its size, rating, condition and insulation can be verified. Where field refrigerant pipework is installed or opened, appropriately licensed technicians carry out the applicable tightness and evacuation checks before commissioning.',
            '换机前，我们确认新机是否允许使用原有冷媒管，并核实其管径、额定压力、状态与保温。涉及安装或打开现场冷媒管路时，由持有相应资质的技术人员按设备与规范完成气密检验、抽空及调试。'
          ]
        }
      ],
      benefit:[
        'We plan your repair or installation around the actual fault, mounting conditions and future service access.',
        '我们结合故障点、安装固定条件和今后的检修方式安排维修或安装，方便您比较方案。'
      ],
      keywordIds:['R01','R02','R03','R04','R05','R06','R07','R08','R09','R10','R11','R12'],
      related:[
        {label:['Air conditioning installation','空调安装'],path:'/services/installation/'},
        {label:['Air conditioning repairs','空调维修'],path:'/services/repairs/'}
      ]
    },
    {
      id:'floor-console',
      title:['Fixed floor console air conditioning installation and repairs','固定式落地分体空调安装与维修'],
      intro:[
        'We install, maintain and replace fixed reverse-cycle floor consoles for rooms with limited high wall space. A floor console has a permanent indoor unit connected to an outdoor unit. Portable air conditioners typically use a window exhaust hose.',
        '我们为高位墙面空间有限的房间安装、保养和更换固定式冷暖落地分体机。落地分体机的室内机固定安装，并连接独立室外机。移动空调一般通过窗户接排气软管。'
      ],
      work:[
        {
          title:['Low-level heating and cooling layout','低位安装的冷暖送风布局'],
          text:[
            'We check how the selected console delivers air around existing furniture, skirting and curtains. We account for its inlet and outlet positions, heating and cooling settings, mounting surface and the clearance needed to remove the filter or front cover.',
            '我们核对所选机型在现有家具、踢脚线和窗帘附近的送风条件。选位会考虑进出风位置、冷暖运行方式、固定面，以及拆取滤网和面板所需空间。'
          ]
        },
        {
          title:['Existing fireplace recess and pipe routes','现有壁炉凹位与配管走向'],
          text:[
            'If an old heater recess is proposed, we check the equipment dimensions, manufacturer clearances and where refrigerant lines, insulation and condensate can run. We agree any opening or finish work before fitting. For an existing tall cabinet-style unit, we confirm the exact model and assess what parts and access are available.',
            '如计划利用旧暖炉凹位，我们会先核对设备尺寸、厂家净空和冷媒管、保温及排水路径，安装前约定开口和饰面处理。现有高立柜式设备则先确认具体型号，再评估配件和进场条件。'
          ]
        },
        {
          title:['Console repairs, maintenance and changeovers','落地机维修、保养及换新'],
          text:[
            'For weak heating, fan noise or an indoor leak we check controls, fan and coil condition, the tray and the drain. When replacing an old console, we confirm eligible connections and supports, then verify airflow, controls and drainage before handover.',
            '遇到制热弱、风机异响或室内漏水，我们检查控制、风机、盘管、接水盘及排水。更换旧落地机时，我们核对连接和支撑条件，完工后复核风量、控制和排水。'
          ]
        }
      ],
      benefit:[
        'The unit can fit the way the room is furnished while remaining accessible for routine cleaning and repairs.',
        '设备可配合房间现有布置，并保留日常清洁和维修空间。'
      ],
      keywordIds:['R13','R14','R15','R16','R17'],
      related:[
        {label:['Air conditioning replacement','空调换新'],path:'/services/replacement/'}
      ]
    },
    {
      id:'multi-split',
      title:['Multi-split air conditioning installation, fault diagnosis and servicing','家用多联分体空调安装、故障诊断与保养'],
      intro:[
        'We install multi-head split systems for homes and apartments with several rooms to condition and limited outdoor space. We consider the rooms you use together, the available outdoor position and whether multi-split, separate splits or ducted air conditioning fits the property.',
        '我们为需要多个房间供冷供暖、室外机位置有限的住宅和公寓安装多联分体机。评估时，我们了解经常同时使用的房间和可用室外机位置，再比较多联分体、独立分体及风管式方案。'
      ],
      work:[
        {
          title:['Compatible units and shared capacity','室内外机匹配与共用容量'],
          text:[
            'We check the manufacturer’s approved indoor and outdoor combinations, ports and capacity tables. Each indoor unit has controls, while the outdoor unit shares capacity across the active rooms. We confirm the selected system’s operating modes and expected performance for your normal room combinations.',
            '我们核对厂家认可的室内外机组合、接口和能力表。各室内机有独立控制，工作中的房间共用室外机容量。我们按您日常使用的房间组合说明所选系统的运行模式和供冷供暖能力。'
          ]
        },
        {
          title:['Room-by-room pipe and drain planning','按房间规划配管和排水'],
          text:[
            'We check each planned branch for pipe length, access, insulation and condensate discharge. We allow for separate drain checks at the indoor heads and review balcony clearances, working space and any building approvals affecting the shared outdoor unit.',
            '我们逐条核对支路的管长、走向、检修条件、保温及排水位置。室内机逐台确认排水，共用室外机则检查阳台净空、作业空间和可能涉及的物业审批。'
          ]
        },
        {
          title:['Single-head faults and system maintenance','单台室内机故障与整套维护'],
          text:[
            'We compare affected and working heads, checking controls, airflow and drainage before investigating shared faults. Servicing covers the agreed indoor filters, coils and drains and the outdoor unit. Before adding or replacing a head we verify model, refrigerant, open port and capacity compatibility.',
            '我们对比异常与正常的室内机，先核对控制、风量和排水，再排查共用系统。保养覆盖约定的室内机滤网、盘管、排水及室外机。增装或单台换新前，我们核实机型、冷媒、可用接口及容量是否匹配。'
          ]
        }
      ],
      benefit:[
        'You know which rooms can run together and whether a fault can be dealt with at one head.',
        '您可以提前了解哪些房间能同时运行，报修时也能判断是否只需处理一台室内机。'
      ],
      keywordIds:['R28','R29','R30','R31','R32'],
      related:[
        {label:['Air conditioning installation','空调安装'],path:'/services/installation/'}
      ]
    },
    {
      id:'ducted',
      title:['Ducted reverse-cycle air conditioning installation, zoning and repairs','住宅风管式冷暖空调安装、分区调校与维修'],
      intro:[
        'We install and replace whole-home ducted heating and cooling systems in new and existing homes. We review room loads, roof space, access openings and duct routes, then plan zones around how you use the house during the day and at night.',
        '我们为新建及既有住宅安装和更换全屋风管式冷暖空调。先核对房间负荷、屋顶空间、检修口与风管走向，再按白天和夜间的实际使用方式规划分区。'
      ],
      work:[
        {
          title:['Duct routes, return air and filter access','风管走向、回风和滤网检修'],
          text:[
            'We assess the supply outlets, duct insulation and return path with doors in their usual positions. In a retrofit, we check the indoor unit can reach its position and leave clearance to service or remove the filter, fan and drain components.',
            '我们按平时的开关门状态核对送风口、风管保温和回风路径。旧屋加装时，我们确认室内机能搬到安装位置，并预留滤网、风机和排水部件的检修及拆装空间。'
          ]
        },
        {
          title:['Zoning and airflow balancing','分区控制与风量平衡'],
          text:[
            'We match motorised dampers and controls to the selected equipment and check its minimum airflow. When one room is warm or a zone fails to respond, we compare the controller request with the actual damper position and check airflow, duct leakage and return conditions.',
            '我们根据机型选择匹配的电动风阀和控制器，并核对最小运行风量。单间偏热或分区不响应时，我们对照控制器发出的请求与风阀实际位置，同时检查送风量、风管漏风和回风条件。'
          ]
        },
        {
          title:['Maintenance and existing system upgrades','例行保养与既有系统升级'],
          text:[
            'For ducted repairs and maintenance we check the central controller, return filter, coil, fan, outdoor unit and condensate as relevant. When replacing an old ducted unit or assessing a move from gas heating to electric reverse cycle, we check cooling load, electrical capacity and whether the ducts and controls are suitable for reuse.',
            '风管空调维修保养按设备情况检查集中控制器、回风滤网、盘管、风机、室外机和排水。更换旧风管机或评估燃气暖风改电冷暖时，我们核对制冷负荷、供电容量及现有风管、控制能否沿用。'
          ]
        }
      ],
      benefit:[
        'The quote takes account of the layout, number of zones and condition of existing ducts. We verify airflow and operation in representative zone combinations before handover.',
        '报价会考虑格局、分区数量和现有风管状态。交付前，我们在具有代表性的分区组合下复核风量和运行情况。'
      ],
      keywordIds:['R19','R20','R21','R22','R23','R24','R25','R26','R27'],
      related:[
        {label:['Airflow and zoning adjustments','风量与分区调校'],path:'/services/optimisation/'}
      ]
    },
    {
      id:'bulkhead',
      title:['Concealed bulkhead air conditioning installation and indoor unit replacement','暗藏式局部风管空调安装与室内机更换'],
      intro:[
        'We install and replace low-profile concealed indoor units in apartment ceilings, renovations and rooms with limited ceiling height. We coordinate the short duct route, grilles and service opening before the enclosure is finished.',
        '我们在公寓吊顶、住宅翻新及层高有限的房间安装和更换薄型暗藏室内机，封板前协调短风管、风口及检修开口的位置。'
      ],
      work:[
        {
          title:['Ceiling supply and return-air paths','吊顶内送风与回风路径'],
          text:[
            'We measure the usable cavity and check what beams, cables and other services occupy it. We confirm the supply connects to the room grille and the return brings air back through the intended filter, with adequate airflow for the chosen model.',
            '我们测量实际可用的吊顶空间，核对梁、线缆和其他设施位置，确认送风连接到房间风口、回风经过指定滤网，并达到所选机型所需的风量。'
          ]
        },
        {
          title:['Drain fault checks and accessible components','排水故障排查与部件检修'],
          text:[
            'For a ceiling leak or pump alarm, we check the tray, gravity drain or lift arrangement and pipe insulation. We verify model-specific trap and pump requirements and test discharge. Access needs to allow future work on the filter, pump and controls.',
            '遇到吊顶漏水或水泵报警，我们检查接水盘、重力排水或提升排水配置及配管保温。按机型核对存水弯和水泵要求，再测试排水。检修口需方便日后维护滤网、水泵和控制部件。'
          ]
        },
        {
          title:['Short duct repairs and changeovers','短风管维修与设备换新'],
          text:[
            'For noisy fans or weak delivery we inspect the connection, fan and grilles, and look for air returning through the ceiling cavity. When replacing the unit, we confirm dimensions, compatible connections and how both the old and new units can pass through the opening.',
            '风机有异响或送风弱时，我们检查接头、风机及风口，确认有无送风回到吊顶夹层。更换设备时，我们核对尺寸和连接兼容性，同时确认旧机能拆出、新机能搬入。'
          ]
        }
      ],
      benefit:[
        'You retain a discreet air conditioning layout with a documented route for future cleaning, drain checks and equipment removal.',
        '在保持空调暗藏效果的同时，您能清楚了解日后清洁、检查排水和拆装设备的通道。'
      ],
      keywordIds:['E03'],
      related:[
        {label:['Air conditioning replacement','空调换新'],path:'/services/replacement/'}
      ]
    },
    {
      id:'evaporative',
      title:['Rooftop evaporative cooler servicing, repairs and replacement','屋顶蒸发式冷风机保养、维修与更换'],
      intro:[
        'We maintain and repair rooftop ducted evaporative cooling, including seasonal start-up and shutdown checks as required by the model. We assess the water circuit and airflow together to find what is affecting the cooling you feel indoors.',
        '我们保养和维修屋顶风管式蒸发冷风机，并按机型要求进行季节启停检查。我们同时观察水路及风量，找出影响室内降温的因素。'
      ],
      work:[
        {
          title:['Cooling pads and water distribution','湿帘与布水系统'],
          text:[
            'We inspect the pads, reservoir, pump filter and distribution channels. For weak cooling or dry sections of pad, we check the inlet valve, water level, pump operation and whether water reaches the pad surface evenly.',
            '我们检查湿帘、水箱、水泵滤网及布水通道。遇到降温弱或湿帘局部干燥，我们核对进水阀、水位、水泵运行，以及水能否均匀分布到湿帘表面。'
          ]
        },
        {
          title:['Overflow, fan and control faults','溢水、风机与控制故障'],
          text:[
            'We trace overflow or a drain fault through the installed drain valve or bleed arrangement. We also verify the fan and controller respond as intended and check whether airflow can leave the served rooms. Outdoor humidity is considered when assessing cooling performance.',
            '我们按设备配置检查排水阀或泄水装置，追查溢水和排水故障。我们还会核验风机和控制器响应，并确认各房间是否有可用排风路径。评估降温表现时也考虑室外湿度。'
          ]
        },
        {
          title:['Roof access, repair parts and changeover','屋顶进场、配件和换机条件'],
          text:[
            'We confirm roof access, the mounting and flashing condition, water and drain connections, duct suitability and model-specific parts. If replacement is needed, we set out which connections can be retained. For the agreed service or repair we run applicable water, drain and fan checks before handover.',
            '我们核对屋顶进场、机座与泛水、供排水接口、风管状况和机型配件。确需换机时，会说明哪些接口可保留。完成约定的保养或维修后，我们运行设备并核验适用的供水、排水和风机项目。'
          ]
        }
      ],
      benefit:[
        'You can see which cooling, water and airflow issues were addressed, and agree maintenance suited to the equipment and roof access.',
        '您能了解本次处理了哪些供水、送风与降温问题，并按设备和屋顶进场情况确定保养安排。'
      ],
      keywordIds:['E01','E02'],
      related:[
        {label:['Air conditioning maintenance','空调保养'],path:'/services/maintenance/'}
      ]
    }
  ],
  quote:{
    title:['Residential air conditioning quotes','住宅空调报价'],
    text:[
      'We quote supply and installation, installation of customer-supplied equipment, fault diagnosis, maintenance and changeovers. Send the suburb, property type, room use and model details if available. A final scope depends on site access, the agreed equipment and what we can verify about existing fittings.',
      '我们提供供货安装、自购设备安装、故障诊断、保养和换新报价。请提供所在区、物业类型、房间用途和已知设备型号。我们会结合检修通道、选定设备和原有设施的实际状况，说明具体要做哪些工作。'
    ],
    points:[
      ['For houses and upstairs rooms, we review mounting, pipe routes, roof access, electrical work and protection of floors, walls and furniture.','独立屋及楼上房间，我们核对固定方式、配管、屋顶通道、用电作业及地面、墙面与家具保护。'],
      ['For apartments and rentals, we check balcony clearance, any required approvals, agreed access and protection of occupied areas.','公寓和出租物业，我们确认阳台净空、所需审批、约定进场方式及在用区域保护。'],
      ['For existing equipment, we check connections, drain and duct condition and removal access. We also confirm which surface repairs or other trades are included.','处理现有设备时，我们核对接口、排水管、风管状态和拆除通道，并明确哪些饰面恢复或其他工种纳入报价。'],
      ['When comparing ducted options, we discuss how insulation, zone use and operating hours affect running costs.','比较风管式方案时，我们说明保温、分区使用和运行时长怎样影响日常用电成本。']
    ]
  },
  handover:{
    title:['What we verify before handover','交付前我们核验的项目'],
    text:[
      'We record the agreed commissioning or post-repair checks and explain which parts of the system were installed, cleaned, repaired or retained. We identify any follow-up work outside the agreed scope, and show you how the controller and serviceable filters are accessed.',
      '我们记录约定的调试或维修后检查，说明哪些部件已安装、清洁、修复或沿用。需要后续处理的项目会列明，并向您介绍常用控制和滤网检修位置。'
    ],
    checks:[
      ['Controller commands, room or zone response and cooling or heating operation under conditions available at the visit.','控制指令、房间或分区响应，以及到场工况下可核验的制冷或制热运行。'],
      ['Accessible filters, clear airflow paths, stable mounting and drainage at the designated discharge point.','滤网可达、气流通畅、固定牢靠，以及冷凝水流向指定排放点。'],
      ['Model and work details, applicable refrigerant test records, and any limits on reused components or checks still to be arranged.','设备型号、作业记录、适用的冷媒测试结果，以及沿用部件的条件或仍需安排的检查。']
    ]
  }
};
