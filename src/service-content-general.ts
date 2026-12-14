import type { ServiceContent } from './service-content-types.ts';

export const generalServiceContent: readonly ServiceContent[] = [
  {
    slug: 'installation',
    heading: ['Air conditioning installation in Melbourne', '墨尔本空调安装服务'],
    subtitle: ['Supply and installation, installation of suitable equipment you already own, and unit relocations.', '空调供货安装、自购设备安装与移机'],
    intro: ['A good installation starts with how you use the space. We look at the rooms that need heating or cooling, the positions available for equipment and the routes for pipes, drains and power. We then explain what the job involves, including what we need to confirm before work starts.', '合适的空调安装从空间的实际用途出发。我们先了解哪些房间需要冷暖、有哪些可用机位，以及配管、排水和供电可以怎样布置，再向您说明施工范围和开工前需确认的条件。'],
    sections: [
      {
        id: 'supply-and-install',
        title: ['Supply and installation or fitting a unit you already own', '由我们供货安装，或安装您已购的空调'],
        intro: ['We assess both types of installation against the room, the unit and the available services. An equipment model and site photos help us identify what needs a closer look.', '不论您需要供货安装，还是已经购买设备，我们都会核对房间、机型和现场配套条件。设备型号和现场照片可以帮助我们判断哪些地方需要进一步查看。'],
        work: [
          {
            title: ['System sizing and room coverage', '系统选型与房间覆盖'],
            text: ['We consider room size, glazing, sun exposure and which rooms are likely to run together. This helps us compare a single split, a multi-split and ducted air conditioning, including what the selected combination can serve when several rooms call at once.', '我们考虑房间大小、玻璃面积、日照，以及哪些房间经常同时使用。比较单分体、多联分体和风管式系统时，我们也会核对多个房间同时开启时，所选设备组合能提供的冷暖能力。']
          },
          {
            title: ['Compatibility of customer-supplied equipment', '自购设备适配评估'],
            text: ['For customer-supplied equipment, we check the indoor and outdoor model pairing, capacity, accessories and installation requirements. If a mounting kit, controller, drain arrangement or electrical provision needs extra work, we explain the extra work and agree who will supply the required items.', '如由您提供设备，我们会核对室内外机配套型号、容量、所需附件和安装要求。若支架、控制器、排水或电气配套需要增加工作，我们会说明需要增加哪些工作，以及所需物品由谁提供。']
          },
          {
            title: ['Maintenance clearances and access panels', '检修净空与检修口规划'],
            text: ['For concealed units, we coordinate ceiling space, access panels and filter removal with the proposed layout. For wall or low-wall units, we inspect the mounting surface and clearances around furniture. The installation needs enough room for both airflow and future servicing.', '暗藏机安装前，我们会结合吊顶布置核对机身空间、检修口和滤网拆取位置。壁挂或低位机型则要确认固定面及家具净空，让送回风顺畅，也为未来保养留出足够空间。']
          }
        ],
        benefit: ['You can compare proposals with a clear understanding of what each system will serve and what the installation includes.', '您比较方案时，可以清楚了解每种系统的服务范围和所包含的安装工作。'],
        keywordIds: ['G02'],
        related: [
          {label:['Wall split systems','壁挂分体空调'],path:'/services/residential-hvac/#wall-split'},
          {label:['Floor console systems','落地式分体空调'],path:'/services/residential-hvac/#floor-console'},
          {label:['Multi-split systems','多联分体空调'],path:'/services/residential-hvac/#multi-split'}
        ]
      },
      {
        id: 'unit-position',
        title: ['Choosing indoor and outdoor unit positions', '室内外机位置、排水与检修通道'],
        intro: ['A through-wall installation can suit a room with a clear outdoor position nearby. Internal walls, upstairs rooms and sheltered balconies often change the pipe route and how condensate can be discharged.', '外墙两侧有合适机位时，可以考虑背靠背安装。内墙、楼上房间和围合阳台通常会改变配管走向，以及冷凝水的排放方式。'],
        work: [
          {
            title: ['Indoor unit position and airflow', '室内机位与送回风'],
            text: ['We check where air will reach occupants, how the unit sits against the finished wall and where the pipes can pass through. When a short duct run or bulkhead is involved, we review return air, filter access and the space required to remove serviceable parts.', '我们查看送风能覆盖哪些使用区域、室内机如何固定，以及管线可以从哪里穿过。涉及短风管或局部吊顶时，我们会同时检查回风路径、滤网位置和可检修部件的拆取空间。']
          },
          {
            title: ['Outdoor unit clearances and access', '室外机净空与维护通道'],
            text: ['An outdoor unit needs room for intake, discharge and service access. We check for obstructions that could send warm exhaust air back into the coil and consider how brackets, mounting surfaces or pipe contact might transmit vibration towards windows and bedrooms.', '室外机需要进排风和检修净空。我们检查围栏或墙体等遮挡是否会让排出的热风折回换热器，并评估支架、安装面和管路接触点是否容易把振动传到窗边或卧室。']
          },
          {
            title: ['Condensate drainage and discharge', '冷凝水排水与排放位置'],
            text: ['We plan a gravity drain where the necessary fall and discharge point are available. If a lift pump is needed, we check the equipment requirements, the route and access for servicing. We verify drainage at the agreed outlet and check any applicable pump protection during commissioning.', '具备坡度和合适排放点时，我们会安排重力排水。需要提升泵的场合，我们会核对机型要求、走管和保养空间。调试时，我们确认冷凝水能排到约定位置，并检查适用的排水泵保护功能。']
          }
        ],
        benefit: ['The locations you agree to account for room comfort, outdoor access and future maintenance before the first opening is made.', '在开孔施工前，您就能根据舒适度、室外通行和后续维护需要确认机位。'],
        keywordIds: [],
        related: [
          {label:['Ducted air conditioning','住宅风管空调'],path:'/services/residential-hvac/#ducted'},
          {label:['Concealed bulkhead units','局部吊顶暗藏机'],path:'/services/residential-hvac/#bulkhead'}
        ]
      },
      {
        id: 'relocation-and-pipework',
        title: ['Moving an air conditioner or extending refrigerant pipes', '空调移机与冷媒管改接延长'],
        intro: ['We assess relocations for renovations, balcony works and changes to outdoor access. A new position can affect the refrigerant circuit, drainage, controls and the way the unit is supported.', '装修、阳台施工或室外通路调整时，我们会先评估移机条件。新的位置可能影响冷媒管路、排水、控制线路和设备固定方式。'],
        work: [
          {
            title: ['New unit position and pipe route', '新机位与管线路径勘查'],
            text: ['We inspect the support surface, lifting or carrying route and clearances for the proposed indoor or outdoor position. We allow for pipe bends and fittings, and check total and vertical pipe lengths against the model documentation before proposing a route.', '我们检查新机位的承载面、设备搬运路线和进出风净空。拟定管路走向时，会考虑弯头与接头，并按机型资料核对总管长和高度差，预留必要的固定和维护空间。']
          },
          {
            title: ['Existing pipework and insulation assessment', '原有铜管与保温评估'],
            text: ['We compare pipe size, pressure rating, joint condition and branch layout with the equipment requirements. We also look at insulation and pipe supports, particularly where new work meets an existing run. Where concealed pipe cannot be assessed adequately, we explain the implications for scope and access.', '我们按设备要求核对管径、耐压、接头状态和支路布置，并检查接续处的保温与支撑。若隐蔽管段的条件无法充分查明，我们会向您说明这对留用、开口检查或更换范围的影响。']
          },
          {
            title: ['Pipework and operating checks after relocation', '移机后的管路与运行核验'],
            text: ['Where the refrigerant circuit is altered, we check tightness and carry out the required evacuation and charging work for the model and installation. We then confirm operation with the new route, checking any affected drain, wiring and support arrangements before handover.', '冷媒回路改接后，我们按所用设备和现场条件完成相应的气密核验、抽空和充注工作。交付前，还会结合新走向检查设备运行，以及受改动影响的排水、线路和支撑。']
          }
        ],
        benefit: ['You know what the move entails before a renovation conceals the new services or takes the equipment out of use.', '您可以在管线被装修遮蔽或设备停用前，先确定移机工作和相关配套。'],
        keywordIds: ['G10','G11'],
        related: [
          {label:['Commercial VRF and VRV systems','商用 VRF 与 VRV 多联机'],path:'/services/commercial-hvac/#vrf'},
          {label:['Commercial ducted air conditioning','商用风管空调'],path:'/services/commercial-hvac/#commercial-ducted'}
        ]
      },
      {
        id: 'commercial-fitout',
        title: ['Air conditioning installation for offices and retail fit-outs', '办公室与零售装修的空调配套安装'],
        intro: ['In a fit-out, partitions, ceiling works and tenant use can change how an existing system serves the space. We assess the air conditioning with the proposed floor plan and the building’s shared services in view.', '商业装修中的隔墙、吊顶和租户用途变化，都可能改变原有空调的覆盖效果。我们结合拟用平面布局和楼宇共用系统评估安装范围。'],
        work: [
          {
            title: ['Air conditioning coverage for the new layout', '新布局的空调覆盖范围'],
            text: ['We review expected use, occupancy and room divisions against equipment capacity and supply and return paths. Where a cassette, VRF indoor unit or commercial ducted system is proposed, we check its access, drainage and controls before ceiling positions are finalised.', '我们结合人员数量、房间用途和隔断安排，核对设备容量和送回风路径。涉及吸顶机、VRF 室内机或商用风管系统时，我们在吊顶定位前检查检修、排水和控制接口。']
          },
          {
            title: ['Coordination with building management and tenants', '物业与租户的施工协调'],
            text: ['We identify shared plant, controls and isolation points that could affect other areas. We agree which works are in the tenant scope, which need building approval or coordination, and when we can access ceilings, service risers or outdoor equipment positions.', '我们识别可能影响其他区域的共用机房、控制和隔离点，一起确认哪些工作属于租户范围，哪些需要楼宇审批或协调，再约定进入吊顶、竖井和室外机位的条件与时段。']
          },
          {
            title: ['Commissioning in the final layout', '实际使用布局下的设备调试'],
            text: ['We check that the installed equipment responds to the agreed controls and serves the intended zones. We verify relevant airflow and condensate operation, then identify the controls, isolators and maintenance access points so the person responsible for the premises can operate the system confidently.', '我们检查新设备能否响应约定的控制要求，并确认服务到预定分区。复核相关风量和排水后，会向物业或场地负责人交代控制器、隔离开关和检修位置。']
          }
        ],
        benefit: ['Equipment, fit-out work and access can be scheduled together, reducing avoidable ceiling rework and disruption to neighbouring tenancies.', '空调、装修和进场安排可以一起协调，减少可避免的吊顶返工和对相邻租户的影响。'],
        keywordIds: [],
        related: [
          {label:['Ceiling cassette air conditioning','天花吸顶空调'],path:'/services/commercial-hvac/#cassette'},
          {label:['Commercial rooftop units','商用屋顶整体式机组'],path:'/services/commercial-hvac/#rooftop'}
        ]
      }
    ],
    quote: {
      title: ['What your installation quote covers', '安装报价包含哪些项目'],
      text: ['We set out the agreed equipment, labour and materials, and identify any work that depends on inspecting a concealed route or confirming access. For an install-only job, we identify the equipment and accessories supplied by each party.', '我们会列明约定的设备、人工和材料，并指出哪些工作有待核对隐蔽管线或确认进场条件。仅安装项目会明确各方负责提供的设备和配件。'],
      points: [
        ['Indoor and outdoor positions, mounting method, pipe and drain routes, and commissioning.', '室内外机位、固定方式、配管与排水路径，以及设备调试。'],
        ['Electrical provisions, lifting, access or making good, where included in the agreed scope.', '约定范围内的电气配套、搬运吊装、进场或饰面恢复。'],
        ['Old equipment removal if relevant, plus any building approvals or work by other trades to coordinate.', '如项目涉及旧机拆除，明确处置范围及需协调的物业审批或其他工种。']
      ]
    },
    handover: {
      title: ['What we check before handing over an installation', '交付前，我们如何核验安装'],
      text: ['We demonstrate the normal controls and record relevant readings under the conditions available on the day. We explain how the system serves the space and how to reach the equipment for future servicing.', '我们会演示日常操作，记录交付当日条件下与安装相关的运行数据，并向您说明设备的服务范围及将来的检修位置。'],
      checks: [
        ['Operation in applicable modes and the agreed room or zone combinations.', '复核适用运行模式和约定的房间或分区组合。'],
        ['Drain discharge, any pump protection, and access to filters and service panels.', '确认排水出口、适用的排水泵保护、滤网及检修口可达。'],
        ['Equipment references, controller basics and any checks affected by site or weather conditions.', '交代设备资料、控制器日常操作，以及受现场或天气条件影响的复核事项。']
      ]
    }
  },
  {
    slug: 'repairs',
    heading: ['Air conditioning repairs in Melbourne', '墨尔本空调维修与故障诊断'],
    subtitle: ['Fault diagnosis for poor cooling, indoor leaks, unusual noise and equipment shutdowns.', '不制冷、室内滴水、异响及设备停机故障诊断'],
    intro: ['The same symptom can have different causes depending on the equipment and the space it serves. We establish what is affected, trace the fault at the site, and explain the repair options and the checks that will show whether the work has resolved it.', '同一种现象可能因设备类型和使用场地不同而有不同原因。我们先确认受影响范围，再到现场定位故障，向您说明可选的维修方案，以及完工后怎样复核结果。'],
    sections: [
      {
        id: 'fault-diagnosis',
        title: ['When the air conditioner will not start, heat or cool', '空调无法启动、不制冷或不制热'],
        intro: ['The equipment model, symptoms, affected rooms and any recorded fault code help us plan the visit. We confirm what happens under the conditions where the problem was reported.', '设备型号、故障表现、受影响房间和已记录的故障代码，可以帮助我们安排检查。到现场后，我们会结合问题出现时的条件复核。'],
        work: [
          {
            title: ['Equipment status during the fault', '故障发生时的设备状态'],
            text: ['We identify which indoor and outdoor units are affected and whether the system is being asked to start. Comparing a faulty room with one that works can narrow the investigation to local equipment, airflow or a shared supply or control issue.', '我们确认哪些室内外机受到影响，以及控制器是否发出了启动需求。把故障房间与正常房间对照，有助于缩小排查范围，分辨是单区设备、气流，还是共用供电或控制引起的问题。']
          },
          {
            title: ['Airflow and heat exchange assessment', '风量与换热状态评估'],
            text: ['We review fan operation, filters, coil condition and the supply and return paths. In a ducted system we also assess affected zones. These checks give context to temperature and circuit readings, especially when an indoor fan runs but the room stays warm.', '我们查看风机、滤网、盘管和送回风路径，风管系统也会核对受影响分区。这些检查能帮助判断测得的温度和冷媒回路状态，尤其适用于内机有风、房间却始终降不下温的情况。']
          },
          {
            title: ['Circuit trips and equipment protection', '跳闸与设备保护动作'],
            text: ['For a tripping unit, we identify the protective device and relate the event to the starting or running sequence. We assess relevant equipment-side faults and explain when the supply circuit or switchboard needs separate electrical investigation, so the appropriate electrical checks can be arranged.', '空调跳闸时，我们会核对动作的保护装置，以及故障发生在启动还是运行阶段。我们检查关联的设备侧故障，并说明何时需要针对供电回路或配电箱安排相应的电气检查。']
          }
        ],
        benefit: ['You get a repair recommendation tied to the observed fault and a clear explanation of any separate work the site requires.', '您得到的是与现场故障相对应的维修建议，也能了解现场是否还需要另行安排工作。'],
        keywordIds: ['G03','G08'],
        related: [
          {label:['Residential wall split systems','家用壁挂分体空调'],path:'/services/residential-hvac/#wall-split'},
          {label:['Residential ducted systems','住宅风管空调'],path:'/services/residential-hvac/#ducted'}
        ]
      },
      {
        id: 'condensate',
        title: ['Indoor drips and condensate drain repairs', '室内机滴水与冷凝水排水维修'],
        intro: ['A wet wall or a ceiling stain can come from the condensate system, ice thawing on a coil or moisture forming on a cold surface. We follow the water to establish which part of the system needs attention.', '墙面潮湿或吊顶水印可能来自冷凝水排水系统、盘管化冰或冷表面结露。我们会沿水迹追查，确认需要处理的部位。'],
        work: [
          {
            title: ['Drain tray, pipe and outlet inspection', '接水盘、排水管与出口检查'],
            text: ['We inspect the tray, drain outlet and pipe route for blockage, inadequate fall, sagging or loose joints. On systems with a drain trap we check its arrangement against the equipment and pressure conditions, including whether water is leaving the unit as intended.', '我们检查接水盘、出水口和管道走向，确认有无堵塞、坡度不足、下垂或接头松脱。配有存水弯的系统，还会根据机型和气压工况核对其布置，验证冷凝水能否正常排出。']
          },
          {
            title: ['Drain pumps and overflow protection', '排水泵与高水位保护核验'],
            text: ['For ceiling cassettes or other units with a lift pump, we check the pump, float, discharge path and any overflow protection. When a pump fails to clear water, we identify whether the issue lies in the pump, its control or the outlet before quoting parts.', '对吸顶机和其他使用提升泵的设备，我们会检查水泵、浮子、排放路径及适用的溢流保护。排水泵无法排空时，先确认是泵体、控制还是出口的问题，再提出零件和维修报价。']
          },
          {
            title: ['Pipe condensation and coil icing', '管路结露与盘管结冰排查'],
            text: ['We look for wet insulation, cold bridges and signs of ice at the coil. Where water is forming outside the drain path, we investigate the relevant surface, airflow and operating conditions. The repair then addresses the source of the moisture as well as the affected area.', '我们查看管道保温是否潮湿、有无冷桥，以及盘管是否有结冰迹象。若水来自排水系统之外，会进一步核对相关表面、风量和运行条件，确定产生水分的原因和受影响位置。']
          }
        ],
        benefit: ['Verifying where the water comes from and where it drains helps reduce repeat call-outs for the same leak.', '查清水从哪里产生、最终能否排出，有助于减少同一滴水问题反复报修。'],
        keywordIds: ['G09'],
        related: [
          {label:['Cassette air conditioning','天花吸顶空调'],path:'/services/commercial-hvac/#cassette'},
          {label:['Fan coil units','风机盘管'],path:'/services/commercial-hvac/#fcu'}
        ]
      },
      {
        id: 'refrigerant-pipework',
        title: ['Refrigerant leak detection, pipe repairs and insulation', '冷媒检漏、管路修复与保温'],
        intro: ['If you are asking about a regas, we first establish whether the equipment is short of refrigerant and why. The findings determine what needs to be repaired before the system goes back into service.', '如果您想了解空调是否需要加冷媒，我们会先确认冷媒量是否异常及其原因，再据此确定恢复运行前需要完成的维修。'],
        work: [
          {
            title: ['Refrigerant leak location', '冷媒泄漏定位'],
            text: ['When the operating checks point to a refrigerant problem, we inspect the relevant joints, coils and pipe sections and carry out leak detection suited to the equipment. For commercial systems we identify the affected branch and the access needed to reach it.', '运行检查指向冷媒问题时，我们会检查相关接头、盘管和管段，并按设备情况检漏。商用系统还要确认受影响支路，以及接近相应管线需要的吊顶或其他进场条件。']
          },
          {
            title: ['Leak repair and refrigerant charge verification', '漏点修复与冷媒充注核验'],
            text: ['We assess whether the affected fitting or pipe section can be repaired or needs replacement. After the agreed work we verify the circuit’s tightness and carry out the applicable evacuation and charging checks for that installation. We then observe operation under the available load.', '我们判断受损接头或管段可以修复还是需要更换。完成约定工作后，按该设备和安装情况核验气密、抽空和充注，再在现场可获得的负荷下复核运行。']
          },
          {
            title: ['Cold pipework insulation repairs', '低温管路保温修复'],
            text: ['We identify whether sweating is on refrigerant piping, a chilled-water line or another cold surface before scoping insulation work. We check damaged vapour barriers and supports, then account for continuity of insulation around joints and fittings where exposed surfaces could cause further condensation.', '提出保温修复前，我们先确认结露在冷媒管、冷冻水管还是其他低温表面。我们检查隔汽层和支撑的损伤，并考虑接头与管件处的保温连续性，减少裸露表面再次结露。']
          }
        ],
        benefit: ['The quote identifies what is being repaired in the circuit and how the work will be checked before normal operation resumes.', '报价会说明冷媒回路涉及哪些修复，以及恢复使用前会怎样验证。'],
        keywordIds: ['C31','G06','G14'],
        related: [
          {label:['VRF and VRV systems','VRF 与 VRV 多联机'],path:'/services/commercial-hvac/#vrf'},
          {label:['Commercial ducted systems','商用风管空调'],path:'/services/commercial-hvac/#commercial-ducted'}
        ]
      },
      {
        id: 'communication-and-controls',
        title: ['Controller faults, failed sensors and unit communication errors', '控制器、传感器和机组通讯故障'],
        intro: ['A blank controller or communication code tells us where to start looking. We trace supply, signals and equipment response to determine which part of the control chain needs repair.', '控制器黑屏或通讯报错能提供排查线索。我们沿供电、信号和设备反馈核对，确认控制链路中需要维修的部分。'],
        work: [
          {
            title: ['Local and shared control faults', '本地与共用控制故障定位'],
            text: ['We identify the controller, indoor units and outdoor group involved, and check which parts still respond. A failure across several units can point to a common feed or communication path, while a single room may require a closer look at its local wiring or sensor.', '我们确认关联的控制器、室内机和室外机组，并查看哪些部分仍能响应。多台设备同时异常时，会检查共用供电和通讯路径。局部房间异常时，会进一步核对本地线路和传感器。']
          },
          {
            title: ['Signal wiring and component checks', '通讯线路与关联部件核查'],
            text: ['We relate the fault code to model-specific information and test the relevant interconnect wiring, connector condition, command signal and sensor response. If findings point to a circuit board or controller, we check its compatibility and configuration before recommending replacement.', '我们结合机型资料解读故障代码，检查相关控制线、接点、指令信号及传感器反馈。若结果指向电路板或控制器，会先核对配件兼容性和配置，再提出更换建议。']
          },
          {
            title: ['Control response after repair', '维修后的控制响应核验'],
            text: ['We verify communication and operation after the agreed work and note whether the fault can be reproduced under the available conditions. Where building commands or scheduling affect the result, we identify the interface and coordinate the scope with the appropriate building contact.', '完成约定维修后，我们复核设备通讯与运行，并记录在当时条件下故障是否复现。如设备受楼控指令或时间表影响，会注明相关接口，并与楼宇负责人协调后续范围。']
          }
        ],
        benefit: ['The diagnosis gives you a reason for the proposed work and helps avoid replacing components that are responding correctly.', '您可以了解建议维修的依据，也有助于减少更换运作正常的部件。'],
        keywordIds: ['G07'],
        related: [
          {label:['VRF and VRV fault diagnosis','VRF 与 VRV 故障诊断'],path:'/services/commercial-hvac/#vrf'},
          {label:['Building management controls','楼宇管理与控制'],path:'/services/optimisation/#bms'}
        ]
      },
      {
        id: 'compressors-and-fans',
        title: ['Compressor and fan motor fault diagnosis', '压缩机与风机电机故障诊断'],
        intro: ['When a unit stops, trips or becomes noisy, we check the component and the system conditions it works under before deciding what should be replaced.', '设备停机、跳闸或发出异响时，我们会同时核对相关部件和它的运行条件，再判断是否有部件需要更换。'],
        work: [
          {
            title: ['Compressor fault assessment', '压缩机故障评估'],
            text: ['We review protections, electrical findings, airflow and refrigerant circuit conditions together. If the compressor is implicated, we assess whether a related fault needs repair as part of the job and whether the correct part is available for the existing equipment.', '我们综合检查保护动作、电气测试结果、风量和冷媒回路状态。如果判断涉及压缩机，还会核查是否有相关故障需要一并解决，以及现有机组能否取得适配配件。']
          },
          {
            title: ['Fan, motor and speed control checks', '风轮、电机与速度控制检查'],
            text: ['We check the fan wheel or blade, bearings, mounting and drive command as relevant to the design. This helps distinguish an obstruction, mechanical wear or a motor fault from a speed control problem, which can require a different repair and set of parts.', '我们按设备设计检查风轮或叶片、轴承、固定和驱动指令。这样可以区分异物阻碍、机械磨损、电机故障和速度控制异常，进而确定相应的维修工作及配件。']
          },
          {
            title: ['Repair scope for major components', '主要部件的维修范围'],
            text: ['For a major component repair we assess part availability, labour, access and the condition of the remaining equipment. Where a replacement system is a reasonable option, we explain which existing issues each proposal resolves and whether additional site work would be involved.', '涉及主要部件时，我们会核对配件供应、人工、进场和其余设备状态。如果整机换新也值得考虑，我们会说明各方案可以处理哪些现有问题，以及是否会涉及额外的现场施工。']
          }
        ],
        benefit: ['You can weigh the cost, likely downtime and remaining equipment condition before deciding how to proceed.', '您可以结合费用、预计停机安排和其余设备状况，决定怎样继续处理。'],
        keywordIds: ['G12','G13'],
        related: [
          {label:['Air handling units','空气处理机组'],path:'/services/commercial-hvac/#ahu'},
          {label:['Air conditioner replacement','空调换新'],path:'/services/replacement/'}
        ]
      }
    ],
    quote: {
      title: ['How diagnosis and repair are quoted', '故障诊断与维修如何报价'],
      text: ['We explain the assessment scope and any applicable diagnostic fee first. After locating the fault, we outline repair work separately, including access, parts and further verification where relevant.', '我们先说明现场检查范围及适用的诊断费用。定位故障后，另行说明维修工作，包括所需进场条件、配件及适用的复核项目。'],
      points: [
        ['Initial assessment and any additional access or tests needed for an inconclusive fault.', '初次检查，以及故障尚未明确时所需的额外进场或测试。'],
        ['Agreed parts, labour, refrigerant circuit work or drain repairs, where applicable.', '约定的零件、人工，以及适用的冷媒回路或排水维修工作。'],
        ['Options for major work, including expected parts availability, coordination and the areas affected by downtime.', '主要维修的可选范围，包括配件供应、协调要求及停机影响区域。']
      ]
    },
    handover: {
      title: ['How we confirm the repair', '完成维修后怎样复核'],
      text: ['We tell you what was found, what was repaired and how the equipment responded. For intermittent faults, we describe the operating conditions we could verify and any symptoms or readings that still need to be observed.', '我们会向您说明故障发现、已维修部位和设备复核结果。间歇性故障会注明可以验证的工况，以及仍需关注的现象或读数。'],
      checks: [
        ['Relevant operating mode, controls, airflow or measured values for the affected equipment.', '检查受影响设备的相关运行模式、控制响应、风量或实测读数。'],
        ['Drain, leak or applicable protection checks for the circuit or component repaired.', '按维修位置复核排水、检漏或适用的保护功能。'],
        ['Parts fitted, follow-up items and any conditions outside the repair scope.', '说明已更换部件、需继续跟进的事项和本次维修范围。']
      ]
    }
  },
  {
    slug: 'maintenance',
    heading: ['Air conditioning servicing and maintenance in Melbourne', '墨尔本空调保养与暖通系统维保'],
    subtitle: ['Seasonal servicing for homes and planned maintenance for businesses, properties and central plant.', '住宅空调季节性保养、商业物业和中央机房计划维保'],
    intro: ['We set the service scope around the equipment, running hours and conditions at the property. A seasonal visit might focus on the filter, coil, drain and operation of a single system. A building maintenance plan also needs an asset list, access arrangements and a record of findings across visits.', '我们结合设备类型、运行时间与物业环境确定保养范围。住宅季节性保养会按设备检查滤网、盘管、排水及运行情况。楼宇维保计划还需要设备台账、进场安排和能连续追踪的检查记录。'],
    sections: [
      {
        id: 'home-air-conditioning-service',
        title: ['Seasonal servicing for split and ducted air conditioning', '分体机与风管空调的季节性保养'],
        intro: ['We check what the unit needs based on how it is used and what we find at the visit. Dust, pets, long operating hours and a difficult filter location can affect the maintenance interval.', '我们根据使用情况和现场发现确定保养工作。灰尘、宠物、长时间运行或难以接近的滤网位置，都可能影响合适的维护周期。'],
        work: [
          {
            title: ['Filter cleaning and coil inspection', '滤网清洁与盘管检查'],
            text: ['We clean the accessible filters and inspect the indoor and outdoor coils and air paths. If heavy build-up requires deeper cleaning or disassembly, we explain what we found, how we need to reach it and the extra work involved before arranging it.', '我们清洁可接触的滤网，并查看室内外盘管和气流路径。若污垢积聚较重，需要进一步拆洗，会先说明发现的问题、所需进场条件和额外范围，再安排相应工作。']
          },
          {
            title: ['Drainage, mounting and insulation condition', '排水、固定与外露保温状况'],
            text: ['We inspect accessible drain and discharge arrangements, the indoor unit and visible pipe insulation. We also look for outdoor obstructions, vibration or signs of mounting deterioration, and identify what can be addressed in the service and what needs a separate repair.', '我们检查可接触的冷凝水管和排放位置、室内机状态及外露管道保温，也会留意室外机遮挡、振动或固定件老化。发现问题后，会说明哪些可在保养中处理，哪些需要另行维修。']
          },
          {
            title: ['Operating modes and zone response', '运行模式与分区响应核验'],
            text: ['We run the equipment in the applicable mode and observe relevant airflow, controller response and drainage. On ducted systems we consider access to the return filter and expected zone behaviour, recording any difference that needs a closer diagnosis beyond routine servicing.', '我们在适用模式下运行设备，观察风量、控制器响应和排水。风管系统还会检查回风滤网能否接近以及分区表现，并记录需要在例行保养之外进一步诊断的异常。']
          }
        ],
        benefit: ['Regular checks can catch gradual deterioration early and help you plan maintenance around the times you rely on the system most.', '定期检查有助于及早发现逐步累积的问题，也方便您避开空调使用最频繁的时段安排维护。'],
        keywordIds: ['G04'],
        related: [
          {label:['Wall split air conditioners','壁挂分体空调'],path:'/services/residential-hvac/#wall-split'},
          {label:['Ducted air conditioning','住宅风管空调'],path:'/services/residential-hvac/#ducted'}
        ]
      },
      {
        id: 'evaporative-seasonal-service',
        title: ['Evaporative cooling service before summer', '蒸发式冷风系统入夏前保养'],
        intro: ['An evaporative cooler depends on an even supply of water to the pads and an air path through the house. We inspect it according to the particular model, its service condition and the roof access available.', '蒸发式冷风机需要湿帘均匀润湿，也依赖室内空气有合适的排出路径。我们结合设备型号、保养状况和屋顶进场条件开展检查。'],
        work: [
          {
            title: ['Pad, reservoir and water distribution inspection', '湿帘、水箱与布水检查'],
            text: ['We look for deterioration, scale and uneven wetting across the pads, then assess the relevant water feed, reservoir and distribution parts. This helps establish whether reduced cooling is associated with the pads, the water supply or another part of the system.', '我们查看湿帘是否老化、结垢或润湿不均，再核对相应的进水、水箱及布水部件。这有助于判断凉感下降是与湿帘、供水有关，还是需要进一步检查系统的其他部分。']
          },
          {
            title: ['Pump, drainage and fan operation', '水泵、排水与风机运行核验'],
            text: ['We check the operation of the pump, float valve and drainage components relevant to the model, and inspect the fan and controls. If a component needs replacement, we identify it and explain how it affects the equipment before quoting that work.', '我们按机型查看水泵、浮阀及排水部件的动作，并检查风机和控制。如果发现需要更换的部件，会说明具体位置和它对设备运行的影响，再确认额外的维修报价。']
          },
          {
            title: ['Airflow through the home', '住宅室内空气流通评估'],
            text: ['We observe how air enters the rooms and where it can leave the building. The outside humidity and the available exhaust path both influence comfort. We explain the conditions observed during the visit and how they affect the way the cooler performs.', '我们查看冷风进入各房间后可以从哪些位置排出。室外湿度和室内排风条件都会影响凉感。保养后，我们会说明现场观察到的使用条件及其对实际运行的影响。']
          }
        ],
        benefit: ['You can see which maintenance work is needed before the warm weather and which operating conditions affect the cooling you feel.', '您可以在天气转热前了解需要安排哪些维护，也能知道哪些现场使用条件会影响体感。'],
        keywordIds: [],
        related: [{label:['Evaporative cooling systems','蒸发式冷风系统'],path:'/services/residential-hvac/#evaporative'}]
      },
      {
        id: 'commercial-planned-maintenance',
        title: ['Commercial HVAC maintenance plans for occupied buildings', '在用商业楼宇的计划预防性维保'],
        intro: ['We build the maintenance scope around what is installed and what is important to the business at that site. An up-to-date equipment register makes it easier to track recurring faults and compare service history.', '我们以已安装设备和现场运营需要为基础制定维保范围。持续更新的资产台账，有助于对照历次服务记录并追踪重复故障。'],
        work: [
          {
            title: ['Asset register and maintenance responsibilities', '资产台账与维保责任'],
            text: ['We review the asset list, unit locations, served areas and available service records. Where an address includes tenant units and shared plant, we identify whose approval is needed and confirm which assets and checks are included in the proposed maintenance visits.', '我们核对资产清单、机组位置、服务区域和已有维保记录。一处物业同时设有租户设备和共用系统时，会确认审批和协调责任，并列明计划到访包含的设备和检查项目。']
          },
          {
            title: ['Maintenance tasks and service intervals', '保养项目与到访周期'],
            text: ['The plan can cover filter and coil condition, drains, fans, controls and other checks relevant to each asset. We consider usage, operating conditions, service history and equipment guidance when proposing intervals, alongside access, occupancy and any planned shutdowns.', '维保计划可按设备涵盖滤网、盘管、排水、风机和控制等项目。拟定到访周期时，我们综合使用频率、运行环境、维保历史及设备要求，也考虑进场、营业和计划停机条件。']
          },
          {
            title: ['Service records and follow-up priorities', '维保记录与后续处理顺序'],
            text: ['Our service reports identify completed tasks, relevant readings and items requiring further work. We distinguish recurring problems such as blocked drainage or loss of airflow from one-off findings, so property teams can prioritise follow-up and track the same asset across visits.', '服务报告会列出已完成项目、相关读数和待处理事项。我们区分持续出现的排水堵塞或风量下降与偶发发现，方便物业团队确定跟进顺序并持续查看同一设备的状态。']
          }
        ],
        benefit: ['A shared maintenance record helps your team budget for follow-up work and coordinate visits across occupied sites.', '清楚的维保记录可以帮助您的团队安排后续预算，并协调在用楼宇的到访时间。'],
        keywordIds: ['C29'],
        related: [
          {label:['Commercial air handling units','商用空气处理机组'],path:'/services/commercial-hvac/#ahu'},
          {label:['Commercial fan coil units','商用风机盘管'],path:'/services/commercial-hvac/#fcu'}
        ]
      },
      {
        id: 'plant-room-maintenance',
        title: ['Central plant servicing and maintenance records', '中央机房保养与运行记录'],
        intro: ['A central plant needs coordinated attention to the chiller, pumps, terminal units and controls. We agree which assets and operating checks are included based on site requirements.', '中央机房需要结合冷水机组、水泵、末端设备和控制运行统筹维保。我们会根据现场需要确认涵盖哪些资产和运行检查。'],
        work: [
          {
            title: ['Plant condition and operating records', '机房设备状态与工况记录'],
            text: ['We inspect the agreed equipment for visible leaks, deterioration and unusual noise or vibration. Relevant readings are recorded with the operating conditions, so a later visit can compare similar loads and distinguish a change in plant condition from a change in demand.', '我们检查约定设备有无明显泄漏、老化、异常噪声或振动，并将相关读数与当时工况一并记录。后续便于在相近负荷下对照，判断是设备状态变化，还是现场需求不同。']
          },
          {
            title: ['Water circuit condition and readings', '水路状态与运行读数'],
            text: ['We review accessible strainers, valves, insulation and pump feedback as relevant to the agreed scope. If a chiller is reporting low flow, we note the available evidence from the water side and explain what additional diagnosis would be needed to establish the cause.', '我们按约定范围查看可接触的过滤器、阀门、保温及水泵反馈。冷水机如有低流量报警，会记录能取得的水侧证据，并说明查明原因还需要哪些额外诊断。']
          },
          {
            title: ['Access and timing for functional checks', '功能核验的进场和时间安排'],
            text: ['Where the plan includes duty and standby operation or an alarm check, we agree the test window with the facilities team. We document observed results and any checks that depend on another load, season or shutdown. This provides a record of what has actually been verified.', '维保范围包括主备切换或报警核验时，我们会与设施团队约定检查窗口。我们会记录现场结果，并注明哪些项目需要改在其他负荷、季节或停机条件下核验。']
          }
        ],
        benefit: ['Plant records support timely maintenance decisions and help avoid repeated investigations that start without a baseline.', '连续的设备记录能支持及时检修，后续出现异常时也有可回查的运行基准。'],
        keywordIds: [],
        related: [
          {label:['Chiller plant','冷水机组'],path:'/services/industrial-hvac/#chiller'},
          {label:['Plant room pumps','机房水泵'],path:'/services/industrial-hvac/#pumps'},
          {label:['Industrial plant rooms','工业与中央机房'],path:'/services/industrial-hvac/#plant-room'}
        ]
      }
    ],
    quote: {
      title: ['What your maintenance visit includes', '保养与维保报价包括什么'],
      text: ['We identify which units will be serviced, the tasks for each asset and how often visits are planned. We explain how deeper cleaning, replacement parts and corrective work are quoted when an assessment identifies them.', '我们列明保养设备、各设备的维护项目和计划频次。检查发现需要深度清洁、更换部件或纠正性维修时，会说明这些工作怎样报价。'],
      points: [
        ['Equipment covered, visit intervals and any particular access or shutdown requirements.', '涵盖设备、到访频次，以及适用的进场或停机条件。'],
        ['Routine cleaning, checks and consumables agreed for the equipment.', '约定的例行清洁、运行检查及耗材范围。'],
        ['Reporting, items requiring separate diagnosis, and how to agree any additional work.', '报告内容、需另外诊断的项目及额外工作的确认方式。']
      ]
    },
    handover: {
      title: ['What you receive after a service visit', '每次保养后会向您说明什么'],
      text: ['We review the work completed and explain findings that may affect operation or the next maintenance date. For a planned maintenance visit, the report relates the findings to the affected asset and its current condition.', '我们会交代已完成工作，以及可能影响运行或下次保养时间的发现。计划维保报告会对应记录受影响资产及其当前状况。'],
      checks: [
        ['Filters, coils, drain arrangements and other agreed items checked at the visit.', '本次检查的滤网、盘管、排水和其他约定项目。'],
        ['Relevant readings and the conditions under which the equipment was observed.', '相关读数和观察设备时的运行条件。'],
        ['Priority and timing of any follow-up work, with separate repair scope where applicable.', '需要跟进的事项及建议安排，必要时另列维修范围。']
      ]
    }
  },
  {
    slug: 'replacement',
    heading: ['Air conditioning replacement in Melbourne', '墨尔本空调换新与暖通设备更换'],
    subtitle: ['Repair assessments, old unit removal and staged equipment changeovers.', '修换评估、旧机拆除与分阶段设备更换'],
    intro: ['We look at the fault, condition and suitability of the existing equipment before recommending a changeover. For a home that may be a new split system in the same room. In an occupied building it can involve compatible equipment, lifting, shared controls and staged shutdowns agreed with the site team.', '我们先评估现有设备的故障、状态和适用性，再提出更换方案。住宅项目可能只需更新一个房间的分体机。在用楼宇还可能需要协调设备兼容、吊装、共用控制及分阶段停机。'],
    sections: [
      {
        id: 'repair-or-replace',
        title: ['Repair and replacement options for older air conditioners', '老空调维修与更换方案比较'],
        intro: ['Equipment age is one part of the decision. We consider the cause of the current fault, how often the system has needed attention and how well it suits the way you use the space today.', '设备使用年限只是参考因素之一。我们会结合当前故障原因、过去维修情况，以及系统是否仍适合现在的使用需求，帮助您比较。'],
        work: [
          {
            title: ['Fault findings and remaining equipment condition', '故障发现与其余设备状态'],
            text: ['We identify the failed part where possible and review the condition of related assemblies. A repair may still make sense if the parts are available and the rest of the equipment is in suitable condition. We explain what a repair would address for your system.', '我们尽量确认故障部位，并检查关联部件状态。如果配件可得、设备其他部分状况适合继续使用，维修仍可能是可行选择。我们会向您说明针对这套系统，维修可以解决哪些问题。']
          },
          {
            title: ['Current heating and cooling needs', '当前冷暖需求评估'],
            text: ['A room extension, change in occupancy or new partition can change the required capacity or air distribution. We look at whether the existing equipment has been serving the space well and whether a replacement gives an opportunity to address a longstanding comfort or access issue.', '房间扩建、人员变化或新增隔断，可能改变所需容量和送风布置。我们会考虑原设备的使用表现，以及换新时是否有机会一并改善长期存在的冷热不均、气流或检修问题。']
          },
          {
            title: ['Cost and downtime comparison', '费用与停用影响比较'],
            text: ['We describe the repair work and parts required alongside the proposed replacement scope. The comparison can include access, removal, retained components and other foreseeable work, as well as any disruption to rooms, tenants or services. You can see what each option would involve.', '我们将所需维修工作和配件与换新范围一并说明，让您对照进场、拆除、可保留部件、可预见的配套工作，以及对房间、租户或业务运行的影响，再做决定。']
          }
        ],
        benefit: ['You can make the decision with a clear view of what each option resolves and what equipment would remain in use.', '您可以在了解两种方案各自能解决什么、哪些设备还会继续使用后作出决定。'],
        keywordIds: ['G05'],
        related: [{label:['Air conditioning diagnosis and repairs','空调故障诊断与维修'],path:'/services/repairs/'}]
      },
      {
        id: 'existing-services',
        title: ['Split and ducted air conditioning replacement and existing connections', '分体机与风管空调换新及原有配套核验'],
        intro: ['We assess the existing connections against the new equipment requirements. A unit that fits the old position still needs compatible pipework, electrical provision, drainage and a workable airflow path.', '我们按新设备要求核对原有配套。新机可以放进原有机位时，也需要确认冷媒管、供电、排水和气流条件能否满足新机。'],
        work: [
          {
            title: ['Model compatibility and existing pipework', '机型兼容与现有配管评估'],
            text: ['We compare pipe diameter, length, rating and condition with the new model requirements, including whether a change in refrigerant or oil matters. We explain any concealed sections that cannot be verified and what that means for retaining the pipe or allowing for replacement.', '我们按新机资料核对管径、长度、耐压和状态，并考虑新旧冷媒或冷冻油差异。若有无法核验的隐蔽管段，会向您说明继续留用的条件，以及更换管线可能涉及的范围。']
          },
          {
            title: ['Existing drainage, supports and power supply', '原有排水、固定与供电条件'],
            text: ['We inspect the existing drain route, support and isolator arrangements against the proposed equipment position and service access. A change in the indoor unit height or outlet can affect drainage, while a larger outdoor unit may have different clearance, mounting or electrical requirements.', '我们检查原有排水、支撑和隔离开关是否适合新机位及将来的检修。内机高度或排水口变化可能影响排水，大一些的外机则可能需要不同的净空、固定和电气配套。']
          },
          {
            title: ['Ductwork, zoning and controller compatibility', '风管、分区与控制器适配'],
            text: ['For a ducted replacement, we review the condition and layout of the return, supply ducts, zone dampers and controls. The new unit needs suitable airflow across the combinations you use, so we include any necessary duct or control alterations in the proposed scope.', '风管机换新时，我们核对送回风管、分区风阀和控制装置的状态与布置。新机需要在您常用的分区组合下满足适用风量，因此方案中会说明所需的风管或控制调整。']
          }
        ],
        benefit: ['Before work starts, you know which parts can stay, which need changing and which decisions depend on opening or inspection.', '施工前，您可以了解哪些部件能保留、哪些要更换，以及哪些判断需要开口或现场检查后才能确认。'],
        keywordIds: [],
        related: [
          {label:['Wall split changeovers','壁挂分体空调换新'],path:'/services/residential-hvac/#wall-split'},
          {label:['Ducted air conditioning','风管式空调'],path:'/services/residential-hvac/#ducted'}
        ]
      },
      {
        id: 'removal-and-changeover',
        title: ['Old air conditioner removal and installation of the new unit', '旧机拆除与新机换装安排'],
        intro: ['We agree how the old equipment will leave the site, how the new equipment will arrive and which connections need to change. The scope accounts for the surfaces and access routes affected by the changeover.', '我们会预先确认旧机如何移出、新机如何搬入，以及哪些连接需更新。更换范围也会考虑受施工影响的饰面和通行路线。'],
        work: [
          {
            title: ['Equipment isolation, refrigerant recovery and removal', '设备隔离、冷媒回收与拆除'],
            text: ['We identify isolation points and coordinate removal with the services and access available. Where the work involves disconnecting a refrigerant circuit, we allow for applicable recovery and handling before removal. We specify the agreed arrangements for taking away and disposing of old equipment.', '我们确认隔离位置，并结合现场通行及配套条件协调拆除。需要断开冷媒回路时，拆除前会安排适用的回收与处理工作，也会在范围中明确旧机搬离和处置的约定。']
          },
          {
            title: ['Changes to openings and finishes', '开口与饰面处理范围'],
            text: ['We check if the new equipment will cover old wall openings, and whether pipe routes, brackets or ceiling hatches need to move. We explain which openings and protections are included in our work and which making-good items need separate coordination.', '我们查看新设备能否覆盖旧墙孔，配管、支架或吊顶检修口是否需要移动。我们会明确本次包含哪些开口和保护工作，以及饰面恢复中有哪些项目需要另行协调。']
          },
          {
            title: ['Operating checks for retained connections', '留用配套的运行核验'],
            text: ['Once the replacement is installed, we check the affected pipework, drains, controls and air paths for the new operating configuration. We record any checks made on retained equipment so you can see what was kept and how it performed at handover.', '换装后，我们在新设备运行配置下检查相关管路、排水、控制和气流路径。对留用设备会记录完成的核验项目，方便您了解保留了什么，以及交接时的运行表现。']
          }
        ],
        benefit: ['A coordinated changeover keeps the scope of removal, site protection and future service access clear from the outset.', '一开始就确认拆除、现场保护和后续检修安排，能让您更清楚换装涉及的工作。'],
        keywordIds: [],
        related: [{label:['Air conditioning installation and relocation','空调安装与移机'],path:'/services/installation/#relocation-and-pipework'}]
      },
      {
        id: 'staged-commercial-replacement',
        title: ['Staged replacement for commercial buildings and plant rooms', '商业楼宇和机房的分阶段更换'],
        intro: ['Where the system serves tenants or an ongoing process, we assess which areas will be affected and agree the sequence and available shutdown windows with the people responsible for site operations.', '系统服务在用租户或持续运行的场所时，我们会评估受影响区域，并和现场运营负责人确认施工顺序和可用停机窗口。'],
        work: [
          {
            title: ['New and existing equipment connections', '新旧设备接口评估'],
            text: ['On rooftop units we check roof access, lifting, curb or base dimensions, and the location of supply and return openings. On central plant we review affected pipework, pumps, controls and existing protection, so the proposed equipment scope reflects the connections that need to work together.', '屋顶机组更换前，我们检查屋面进场、吊装、底座尺寸及送回风口位置。中央机房项目还会核对受影响的管路、水泵、控制和保护功能，把需配合运行的设备接口纳入方案。']
          },
          {
            title: ['Shutdown windows and changeover sequence', '停机窗口与换装顺序'],
            text: ['We identify which areas rely on each piece of equipment and which building services are shared. The plan sets out the order of isolation, removal, fitting and restart, plus the approvals and access needed for each stage. Temporary arrangements are discussed where relevant to the site.', '我们确认各台设备服务哪些区域，以及哪些楼宇服务由多个区域共用。安排中会说明各阶段的隔离、拆除、安装和恢复顺序，以及所需审批和进场条件，并按现场需要讨论临时服务。']
          },
          {
            title: ['Interface checks during restart', '恢复运行时的系统衔接核验'],
            text: ['Before handing back a stage, we confirm operation at the agreed conditions and verify applicable start commands, feedback and protection. We document the changed assets and interfaces, including any later checks that depend on load or the next stage of work.', '每个阶段交付前，我们会在约定条件下核验运行，并检查适用的启动指令、设备反馈和保护响应。记录会列明已更换资产和接口，以及需要其他负荷或下一阶段再复核的项目。']
          }
        ],
        benefit: ['The site team can plan around service interruptions and track what is ready to return to operation at each stage.', '现场团队可以提前安排服务中断，并了解每一阶段哪些设备和区域可以恢复运行。'],
        keywordIds: [],
        related: [
          {label:['Rooftop package units','屋顶整体式机组'],path:'/services/commercial-hvac/#rooftop'},
          {label:['Industrial plant rooms','工业与中央机房'],path:'/services/industrial-hvac/#plant-room'}
        ]
      }
    ],
    quote: {
      title: ['What your changeover quote should make clear', '换新报价会明确哪些工作'],
      text: ['We specify the replacement equipment, work needed to connect it and which existing components can stay. We also identify work that depends on concealed conditions, building approvals or site arrangements.', '我们会明确更换设备、所需连接施工和可以留用的配套，并注明哪些工作还需核对隐蔽条件、物业审批或现场安排。'],
      points: [
        ['Equipment selection, what will be retained and any changes to pipework, drains, ducts or controls.', '所选设备、可以保留的部分，以及配管、排水、风管或控制的改动。'],
        ['Old equipment isolation, removal and disposal, and agreed lifting or access arrangements.', '旧设备隔离、拆除和处置，以及约定的吊装与进场方式。'],
        ['Scope of site protection, finishes, shutdown coordination and commissioning.', '现场保护、饰面相关工作、停机协调与调试的范围。']
      ]
    },
    handover: {
      title: ['What we confirm after replacement', '换新后我们会确认什么'],
      text: ['We record the equipment installed, relevant measured conditions and the checks completed on old and new interfaces. We explain day-to-day operation and any follow-up that needs a separate visit or different site conditions.', '我们记录新装设备、实测工况与新旧接口的核验结果，并向您介绍日常使用方式，以及需要另外到访或在其他工况下跟进的事项。'],
      checks: [
        ['Controls, applicable zones, operating modes and relevant airflow or water-side readings.', '核对控制、适用分区、运行模式、风量或相关水侧读数。'],
        ['Drainage, protections and service access affected by the changeover.', '验证换装影响到的排水、保护及检修通道。'],
        ['Assets removed or retained, new model references and maintenance access arrangements.', '记录拆除或留用的资产、新机型号和维护进场安排。']
      ]
    }
  },
  {
    slug: 'optimisation',
    heading: ['HVAC system optimisation in Melbourne', '墨尔本暖通空调系统优化'],
    subtitle: ['We investigate uneven airflow, building controls and repeated plant alarms, and verify the agreed changes in operation.', '我们排查风量不均、楼宇控制和反复报警，并在运行中核验调试结果'],
    intro: ['We investigate how the equipment, controls and building use interact. That can mean checking why a ducted zone stays warm, why plant runs outside its schedule or why a pump alarm keeps returning. We compare the current operation with the intended sequence before proposing changes.', '我们结合设备、控制和建筑使用情况排查运行问题，例如风管分区长期偏热、机房设备超时运行，或水泵报警反复出现。提出调整前，我们先对照实际运行与应有的控制顺序。'],
    sections: [
      {
        id: 'airflow-and-zoning',
        title: ['Ducted zoning and uneven airflow between rooms', '风管空调分区与房间风量不均'],
        intro: ['We look at when the affected zone is uncomfortable and how other rooms behave at the same time. A recent change in partitions, room use or the number of active zones can help focus the assessment.', '我们先了解哪个分区何时不舒适，以及同一时段其他房间的表现。近期隔断、用途或常用分区组合的变化，都有助于明确检查重点。'],
        work: [
          {
            title: ['Airflow comparison across zones', '分区风量对照'],
            text: ['We compare supply airflow and temperature across the relevant rooms and check the return path under typical door positions. At the equipment, we relate the readings to filter condition, duct restrictions and available fan performance, so the room measurements can guide the next check.', '我们对照相关房间的送风量与送风温度，并按常见开关门状态核对回风路径。结合机组的滤网状态、风管阻力和风机表现，判断哪些因素可能影响房间实际取得的风量。']
          },
          {
            title: ['Zone damper command and response', '分区风阀指令与响应核对'],
            text: ['We compare the controller’s commands with the actual position of accessible dampers and the airflow response at the outlets. We also check whether the usual zone combinations allow the unit to maintain suitable airflow, including periods when only the smallest zone is in use.', '我们对照控制器指令、可接触风阀的实际位置和风口反馈，也检查常用分区组合能否满足设备风量条件，例如仅开启最小分区时，系统是否仍能合适地运行。']
          },
          {
            title: ['Central supply airflow assessment', '中央送风状态评估'],
            text: ['Where several areas are affected by an air handling unit, we assess the filter pressure drop, available fan speed and duct pressure readings along with terminal damper positions. The results help decide whether work is needed at the fan, ducts, terminal devices or controls.', '多区同时受空气处理机组影响时，我们会结合末端风阀位置，核对滤网压差、风机速度和风管压力等读数，再判断工作应集中在风机、风管、末端设备还是控制。']
          }
        ],
        benefit: ['Adjustments can be aimed at the affected rooms and checked under the zone combinations your building actually uses.', '调试可以针对受影响房间，并在楼宇实际使用的分区组合下复核。'],
        keywordIds: [],
        related: [
          {label:['Residential ducted air conditioning','住宅风管空调'],path:'/services/residential-hvac/#ducted'},
          {label:['Air handling units','空气处理机组'],path:'/services/commercial-hvac/#ahu'},
          {label:['Air distribution systems','空气输配系统'],path:'/services/industrial-hvac/#air-distribution'}
        ]
      },
      {
        id: 'bms',
        title: ['Building management system controls, sensors and alarms', '楼宇管理系统、传感器与报警排查'],
        intro: ['We relate what the building management system (BMS) reports to conditions at the equipment. This helps separate a local equipment fault from a sensor, schedule or interface problem.', '我们把楼宇管理系统（BMS）的记录与设备现场状态对照，区分设备故障、传感器异常、时间表或接口问题。'],
        work: [
          {
            title: ['BMS commands and equipment response', '楼控指令与设备响应核对'],
            text: ['We review the schedule, setpoint and enabled commands, then verify the local controller’s response and the equipment’s actual run status. This can identify which layer is keeping equipment off, calling for operation after hours or returning a status that does not match the site.', '我们核对楼控的时间表、设定值和启停指令，再查看本地控制器响应和设备实际运行状态。这样可以识别设备为何未启动、为何在非营业时段运行，或反馈与现场不一致出现在哪一层。']
          },
          {
            title: ['On-site sensor reading checks', '传感器读数现场核验'],
            text: ['We compare reported room temperature, pressure or other relevant sensor values with field readings and consider sensor location, wiring and how the controller interprets the input. A value affected by a nearby heat source, poor placement or a signal fault can lead to avoidable overcorrection.', '我们将楼控显示的室温、压力等读数与现场实测对照，并考虑探头位置、线路和控制器对信号的处理。位置不当、邻近热源或传输异常可能让控制系统作出过度调整。']
          },
          {
            title: ['Control interfaces and trend history', '控制接口与历史趋势'],
            text: ['We identify the available equipment interface, which may use BACnet, Modbus or dry contacts, and document the points relevant to the issue. Where records are available, we review alarm timing, run status, commands and feedback with the site team to trace recurring events.', '我们识别设备现有接口，可能是 BACnet、Modbus 或干接点，并记录与问题相关的点位。现场有历史记录时，会和设施团队对照报警时间、运行状态、指令及反馈，排查反复出现的异常。']
          }
        ],
        benefit: ['Your facilities team can see whether the agreed work belongs at the sensor, local equipment, control interface or building schedule.', '设施团队可以清楚判断约定工作应落在传感器、本地设备、控制接口还是楼宇时间表。'],
        keywordIds: ['C32','C33','I19','I20','I34'],
        related: [
          {label:['Air conditioning communication repairs','空调通讯故障维修'],path:'/services/repairs/#communication-and-controls'},
          {label:['Central plant rooms','中央机房'],path:'/services/industrial-hvac/#plant-room'}
        ]
      },
      {
        id: 'vsd-pumps-and-fans',
        title: ['Variable speed drive, pump and fan performance', '变频驱动、水泵和风机运行优化'],
        intro: ['An airflow or low-flow alarm may relate to how the drive, sensor and equipment work together. We check the actual response before recommending a drive change or control adjustment.', '风量或水侧低流量报警可能与驱动、传感器和机械设备的联动有关。我们先核对实际响应，再判断是否需要处理变频驱动或调整控制。'],
        work: [
          {
            title: ['Speed command and drive feedback', '转速指令与变频反馈对照'],
            text: ['We compare the requested speed with drive feedback and the operation of the fan or pump. We look at faults, interlocks and pressure or flow evidence under the conditions available. This helps identify whether a control instruction is reaching the drive and what output it produces.', '我们对照设定转速、变频器反馈以及风机或水泵的实际运行，结合当时工况核对故障、联锁和压差或流量证据，判断指令有没有到达驱动，以及设备作出了怎样的响应。']
          },
          {
            title: ['Air and water path assessment', '风路与水路评估'],
            text: ['We assess the relevant valves, strainers, dampers or filters and review their effect on measured pressure and delivery. Where a chiller requires proof of flow, we compare the available evidence with its operating sequence and check how pump operation and sensor readings contribute.', '我们查看关联阀门、过滤器或风阀，核对它们对实测压力和输配能力的影响。冷水机需要流量证明时，会结合运行顺序，检查水泵运行和传感器读数怎样影响启动或报警。']
          },
          {
            title: ['Equipment staging and duty/standby checks', '分级投入与主备运转核验'],
            text: ['On systems with staged or duty and standby equipment, we review which equipment is available, when it is called and how its status is fed back. We plan any functional checks with the site team so the sequence can be observed within the agreed operating window.', '设备分级投入或设有主备切换时，我们会检查哪些设备可用、何时接到投入指令，以及如何反馈状态。功能核验与现场团队协调，在约定的运行窗口观察实际切换。']
          }
        ],
        benefit: ['You have clearer evidence for prioritising sensor work, controls adjustments, pump or fan repairs, or further investigation.', '您可以依据更明确的检查结果安排先处理传感器、调整控制、检修泵或风机，或开展进一步诊断。'],
        keywordIds: ['I21'],
        related: [
          {label:['Plant room pumps','机房水泵'],path:'/services/industrial-hvac/#pumps'},
          {label:['Industrial chillers','工业冷水机组'],path:'/services/industrial-hvac/#chiller'}
        ]
      },
      {
        id: 'recommissioning',
        title: ['Recommissioning and performance checks after changes', '改造或维修后的再调试与性能核验'],
        intro: ['A fit-out, replacement or control change can leave equipment operating on old assumptions. We agree measurable checks for the areas affected and compare the results before handing back the system.', '装修、换新或控制调整后，设备可能仍沿用原有运行条件。我们会就受影响区域约定可核验的项目，并对照实际结果后交接。'],
        work: [
          {
            title: ['Operating measurements before adjustment', '调整前的运行工况测量'],
            text: ['We record relevant temperatures, pressure, airflow or water flow, controller output and equipment status in the available operating conditions. We note the active zones, occupancy or demand where relevant so a later comparison uses evidence from a similar part of the operating cycle.', '我们在可用工况下记录相关温度、压力、风量或水流量、控制器输出和设备状态。也会注明开启分区、人员情况或实际需求，方便后续在运行周期的相近阶段对照。']
          },
          {
            title: ['Adjustments and checks after the work', '调试范围与运行核验'],
            text: ['We agree which systems and functions need attention, including relevant setpoints, scheduling, zone response or air and water balance checks. After making agreed adjustments, we watch how the equipment responds and verify applicable protections within the agreed conditions.', '我们明确调试涵盖的设备和功能，包括相关设定值、时段、分区响应或风水侧平衡核验。完成约定调整后，在约定工况下查看设备响应，并检查适用的保护功能。']
          },
          {
            title: ['Change records for the building team', '交付设施团队的调试记录'],
            text: ['We document settings or sequences changed, readings before and after, and the conditions used during the checks. If a different seasonal load or shutdown is needed to finish a check, we identify it so the building team can plan follow-up with a clear scope.', '我们记录已调整的设置或控制顺序、前后读数和检查工况。若需要另一个季节的负荷或停机才能完成某项验证，会指出具体内容，方便设施团队按明确范围安排跟进。']
          }
        ],
        benefit: ['Documented results help your team judge the effect of the changes and reduce repeated adjustments without comparable evidence.', '有记录的调试结果方便团队判断实际效果，也有助于减少缺少对照依据的反复调整。'],
        keywordIds: ['I22'],
        related: [
          {label:['Commercial ducted systems','商用风管空调'],path:'/services/commercial-hvac/#commercial-ducted'},
          {label:['Cleanroom air systems','洁净环境空气系统'],path:'/services/industrial-hvac/#cleanroom'},
          {label:['Planned HVAC maintenance','暖通计划维保'],path:'/services/maintenance/'}
        ]
      }
    ],
    quote: {
      title: ['What an optimisation quote includes', '系统优化报价约定哪些内容'],
      text: ['We agree the affected assets, rooms and controls, how much investigation is needed and which changes can be included. Existing alarms and trends can help set the scope where access to those records is available.', '我们会确认受影响的设备、房间和控制范围、所需诊断深度，以及可以纳入的调整。若有权查阅现有报警及趋势记录，也可据此缩小工作范围。'],
      points: [
        ['Equipment, zones and equipment or BMS data available for investigation.', '本次排查覆盖的设备、分区，以及可取得的设备或楼控资料。'],
        ['Functional checks, agreed balancing or controls adjustments, and any required shutdown coordination.', '功能检查、约定的平衡或控制调整，以及所需的停机协调。'],
        ['Where repairs, parts or additional controls integration need a separate assessment and scope.', '需要另行评估和确定范围的维修、零件更换或楼控接口工作。']
      ]
    },
    handover: {
      title: ['What we verify after an optimisation visit', '调试后怎样交接和核验'],
      text: ['We compare the agreed operating checks with the original issue and leave a record of what changed. The handover indicates which results were observed and what remaining conditions may affect comfort or reliability.', '我们结合原有问题复核约定的运行项目，并记录调整内容。交接时说明现场实际观察到的结果，以及仍可能影响舒适度或可靠运行的条件。'],
      checks: [
        ['Before-and-after readings with equipment status, zone demand and test conditions where relevant.', '调整前后读数，以及适用的设备状态、分区需求和检查工况。'],
        ['Relevant commands, equipment feedback and protection or alarm responses.', '核对相关操作指令、设备反馈以及适用的保护或报警响应。'],
        ['Changed settings, follow-up checks and access or monitoring requirements agreed with the site.', '记录已变更的设置、需跟进的检查以及与现场商定的进场或监测条件。']
      ]
    }
  }
];
