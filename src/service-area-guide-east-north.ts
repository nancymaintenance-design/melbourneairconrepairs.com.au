import type { RegionGuide } from './service-area-guide-types.ts';
import { equipmentDetailPath } from './service-destinations.ts';

export const eastGuide: RegionGuide = {
  scenarioHeading:['Choose the system around the rooms it serves','围绕房间需求选择系统'],
  scenarioIntro:['Whole-home comfort, independent room control and occupied teaching or consulting spaces call for different decisions. We relate the proposed work to the existing layout, equipment and operating pattern.','全屋舒适度、各房间独立控制，以及仍在使用的教学或诊疗空间，需要不同的判断。我们结合现有布局、设备与使用方式确定工作范围。'],
  systemsHeading:['Follow the air path and the shared capacity','核对送回风路径与共用容量'],
  systemsIntro:['A zoning issue is different from an incompatible indoor unit or a water-side fault. Identify the system first, then follow the symptoms through the parts that serve the affected rooms.','分区问题、内机不兼容和水路故障，需要不同的检查方法。先识别系统，再沿着服务相关房间的设备和回路追查现象。'],
  planHeading:['Define the layout before choosing the work','先理清布局，再确定方案'],
  planIntro:['A useful assessment connects room use, accessible space and system operation. For education and medical premises, the site team also helps define when each area can be inspected.','有效的评估应把房间用途、可检修空间与系统运行联系起来。教育及医疗场所还需要现场团队协助确定各区域可检查的时段。'],
  coverageIntro:['Choose the suburb that matches the site, then include the street address and property use. We confirm the equipment and access conditions rather than infer them from the suburb name.','请选择现场所在郊区，并提供具体地址和物业用途。设备类型与进场条件需按实际现场确认，不以郊区名称推断。'],
  readingHeading:['Read about room control and system choices','了解分区控制与系统选择'],
  readingIntro:['These articles explain ducted layouts, faults affecting one room and the distinction between an FCU air-side or water-side problem.','以下文章分别解释风管布局、单房间异常，以及风机盘管空气侧与水侧问题的区别。'],
  faqHeading:['Questions about connected rooms and occupied premises','多房间系统与在用场所常见问题'],
  faqIntro:['The answer depends on the installed equipment and how the rooms are used. These points help define an assessment before equipment or controls are changed.','具体判断取决于现有设备及房间使用方式。调整机组或控制前，可以先通过这些问题明确评估范围。'],
  enquiryHeading:['Tell us which rooms need a different result','说明哪些房间需要改善'],
  enquiryIntro:['Include the suburb, floor layout, existing system and rooms affected. For a school or medical premise, add the site contact and any limits on room access or shutdowns.','请提供郊区、楼层布局、现有系统及受影响房间。学校或医疗场所还请说明现场联系人，以及房间进场和停机限制。'],
  enquiryLabel:['Discuss an eastern-suburbs property','咨询东区物业空调需求'],
  scenarios:[
    {
      title:['Whole-home ducted heating and cooling','全屋风管冷暖与楼层分区'],
      setting:['An upstairs bedroom can remain warm while the living area reaches its setpoint. Adding a zone or replacing the unit needs a view of supply outlets, return air and the space available for ducts and equipment.','楼上卧室可能仍然偏热，而客厅已达到设定温度。新增分区或更换机组前，需要一起查看送风口、回风和风管及设备可用空间。'],
      approach:['We compare the rooms in use, damper response and air paths before recommending a larger unit or different controls. On an existing home, the proposal explains which ducts and zoning components can be retained and where access limits the options.','我们先对比实际使用的房间、风阀响应与送回风路径，再判断是否需要更大机组或调整控制。既有住宅的方案会说明可保留的风管和分区部件，以及检修空间对选择的限制。'],
      image:'hvac-ducted',alt:['Linear air outlet and separate return-air grille in a home ceiling','住宅吊顶上的线形送风口与独立回风格栅'],
      links:[{label:['Ducted system design and repairs','风管系统设计与维修'],path:equipmentDetailPath('ducted')},{label:['Equipment installation assessment','设备安装评估'],path:'/services/installation/'}]
    },
    {
      title:['Several rooms sharing one outdoor unit','多个房间共用一台室外机'],
      setting:['A multi-split can suit rooms needing separate indoor heads, but available outdoor space alone does not determine the selection. The approved combinations and demand when several rooms operate together also matter.','一拖多系统可让不同房间分别使用室内机，但不能只按室外机占地决定选型。允许的内外机组合，以及多个房间同时使用时的需求也很关键。'],
      approach:['We check the existing model pairing, room loads, pipe routes and drainage for each head. If only one room is affected, we compare it with the other connected heads before proposing an individual replacement or shared-system repair.','我们核对现有机型匹配、各房间负荷、配管走向和逐台排水。若仅一个房间异常，会先与同系统其他内机比较，再确定单台更换或共用系统维修范围。'],
      image:'hvac-multi-split',alt:['Two wall-mounted indoor heads and a shared outdoor multi-split unit','两台壁挂室内机及共用的多联分体室外机'],
      links:[{label:['Multi-split compatibility and service','一拖多匹配与服务'],path:equipmentDetailPath('multi-split')},{label:['Residential system options','住宅空调系统选择'],path:'/services/residential-hvac/'}]
    },
    {
      title:['Teaching, consulting and shared-use buildings','教学、诊疗与共享使用空间'],
      setting:['A timetable or appointment list changes when a room can be accessed, while shared VRF, air handlers or fan coils can connect it to other occupied areas. A room complaint does not establish which part of the system has failed.','课程表或预约安排会影响房间可进场时间，共用 VRF、空气处理机或风机盘管还可能关联其他在用区域。单个房间的反馈，不能直接确定系统哪一部分发生故障。'],
      approach:['We ask the site team which rooms and plant can be made available, then compare controls, air delivery and the relevant central equipment. Any isolation and reinstatement checks are agreed around the affected areas; special environmental requirements need a separately defined scope.','我们请现场团队确认可检查的房间与设备，再对比控制、送风及相关中央设备。隔离安排与恢复运行检查按受影响区域约定；特殊环境要求需另行明确范围。'],
      image:'hvac-fcu',alt:['Concealed fan coil unit with connected pipework and ceiling service access','带连接管路及吊顶检修空间的暗藏风机盘管'],
      links:[{label:['Fan coil assessment','风机盘管评估'],path:equipmentDetailPath('fcu')},{label:['Commercial system maintenance','商业系统维保'],path:'/services/maintenance/'}]
    }
  ],
  systems:[
    {id:'ducted',symptoms:['Upstairs and downstairs temperatures diverge, or a zone receives little air.','上下楼温度差异明显，或某分区出风很弱。'],scope:['We check return-air provision, duct condition and commanded damper movement together. Replacement capacity and retained ductwork are assessed against the layout rather than assumed from the old nameplate.','我们联合检查回风条件、风管状态及风阀对控制指令的响应。换机容量和可保留风管按现有布局评估，不直接沿用旧机铭牌判断。']},
    {id:'multi-split',symptoms:['One head stops responding, or performance changes when several rooms are switched on.','某台内机无响应，或多个房间同时开启后性能变化。'],scope:['We review the permitted indoor–outdoor combination, settings and head-specific faults, then compare the shared outdoor response. Adding a head depends on compatibility and the available connection and capacity limits.','我们核对允许的内外机组合、设定及单台故障，再比较共用室外机响应。新增内机需确认兼容性、接口与容量限制。']},
    {id:'vrf',symptoms:['Several rooms report alarms after alterations, or the controller grouping no longer matches the layout.','改造后多个房间报警，或控制分组与新布局不符。'],scope:['We map the affected indoor units, branches and controller assignments before assessing changes. A fit-out proposal accounts for equipment matching and recommissioning of the altered group.','我们先对应受影响内机、支路和控制分组，再评估改造。装修配套方案需考虑机型匹配及调整后群组的重新调试。']},
    {id:'ahu',symptoms:['Multiple occupied rooms have restricted supply air despite the fan running.','风机运行，但多个在用房间送风不足。'],scope:['We compare filter differential pressure, coil condition, fan operation and relevant dampers. The inspection scope includes access to the air handler and the occupied rooms needed to verify delivery.','我们对比滤网压差、盘管状态、风机运行及相关风阀。检查范围包括空气处理机检修条件，以及核实送风所需的房间进场。']},
    {id:'fcu',symptoms:['A room fan operates but temperature control is poor, or water appears above the ceiling.','房间风机在转，但温度控制差，或吊顶上出现水迹。'],scope:['We distinguish coil water flow and valve response from fan, filter or condensate faults. The building team confirms the relevant central supply and any agreed water-side isolation.','我们区分盘管水流和阀门响应问题，与风机、滤网或冷凝水故障。相关中央供水状态及约定的水侧隔离由楼宇团队协助确认。']}
  ],
  steps:[
    {title:['Describe the room-by-room demand','说明各房间使用需求'],copy:['Provide a simple floor plan, rooms used together, current controls and the times comfort is lost. For a new system, include the roof-space or outdoor-position information you already have.','请提供简要平面图、同时使用的房间、现有控制方式及不舒适的出现时段。新装系统可一并提供已有的屋顶空间或室外机位资料。']},
    {title:['Compare the connected system options','核对相互连接的系统条件'],copy:['We relate the requested change to duct paths, zoning, existing heads and approved equipment combinations. The assessment identifies retained components and any gaps requiring a site inspection.','我们把预期调整与风管路径、分区、现有内机及允许的机型组合联系起来，明确可保留部件与需要现场查看的资料缺口。']},
    {title:['Plan access around room use','按房间使用安排进场'],copy:['Confirm ceiling openings, roof-space access and the site contact. For teaching or consulting premises, agree which rooms can be unavailable and whether a shared system may be isolated.','确认吊顶开口、屋顶空间通道及现场联系人。教学或诊疗场所需约定可暂停使用的房间，以及共用系统能否隔离。']},
    {title:['Agree the comparisons after completion','约定完成后的对比检查'],copy:['Before work starts, agree the zones or indoor heads to be checked, available operating conditions and the record of control changes. Any room that cannot be assessed at the visit remains an identified follow-up item.','开工前约定需复查的分区或内机、可提供工况及控制变更记录。上门时无法评估的房间，应明确列为后续事项。']}
  ],
  questions:[
    {question:['Will adding zones solve an upstairs temperature problem?','增加分区就能解决楼上温差吗？'],answer:['Not on its own. We first compare the room load, supply and return paths, existing dampers and the unit’s operating limits. A control change cannot make up for every duct restriction or capacity mismatch.','不一定。需要先对比房间负荷、送回风路径、现有风阀和机组运行限制。调整控制不能弥补所有风管受阻或容量不匹配问题。']},
    {question:['Can the indoor heads of a multi-split be selected by adding their capacities together?','一拖多内机选型可以只把容量相加吗？'],answer:['The permitted combination and connected-capacity limits must be checked for the actual outdoor unit. We also consider which rooms operate together and the expected conditions. A simple sum does not establish the output available to every room.','需核对具体室外机允许的组合与连接容量限制，还要考虑哪些房间同时使用以及预期工况。简单相加不能说明各房间实际可获得的输出。']},
    {question:['Can one failed indoor head be replaced while the rest remain?','可以只更换一台故障内机吗？'],answer:['Sometimes, subject to the approved pairing, refrigerant type, controls and availability of compatible parts or units. We identify the existing system before recommending a replacement; a similar appearance is not evidence of compatibility.','需视允许的机型配对、冷媒类型、控制及兼容部件或机组供应情况判断。提出更换方案前先识别原系统，外观相近不代表兼容。']},
    {question:['Must a school or medical premise close for an assessment?','学校或医疗场所评估时必须全部关闭吗？'],answer:['The site team and proposed checks determine the access needed. We discuss occupied areas, room availability and any shared equipment before arranging a visit. We cannot assume that an inspection or repair will be possible without interruption.','所需进场范围取决于现场团队安排和拟进行的检查。上门前应讨论在用区域、可用房间及共用设备，不能预先假定检查或维修一定无需中断使用。']},
    {question:['If an FCU fan runs, is the central cooling supply working?','风机盘管的风机运行，是否说明中央冷源正常？'],answer:['A running fan only confirms part of the operation. We compare the cooling request, water-side availability, valve response and air delivery to distinguish the terminal fault from an upstream issue.','风机运行只能说明部分运行状态。需要比较制冷请求、水侧供给、阀门响应与送风，才能区分末端故障和上游问题。']}
  ],
  readingSlugs:['ducted-air-conditioning-design','one-room','fcu-leaking-water'],
  keywordIds:['R19','R20','R23','R24','R25','R28','R29','R31','R32','C02','C08','C26','C28','I06']
};

export const northGuide: RegionGuide = {
  scenarioHeading:['Separate the systems before scoping the fault','先区分系统，再确定检修范围'],
  scenarioIntro:['A home, an occupied tenancy and a roof-mounted commercial unit may share an address without sharing an air-conditioning system. The starting point is the equipment serving each space.','住宅、营业租户和屋顶商业机组可能位于同一地址，却不属于同一个空调系统。评估应从各空间实际对应的设备开始。'],
  systemsHeading:['From room units to roof-mounted equipment','从房间空调到屋顶机组'],
  systemsIntro:['We distinguish residential reverse-cycle units, commercial air-side equipment and building controls. The right service scope follows the installed system and its access conditions.','我们区分住宅冷暖空调、商业空气侧设备与楼宇控制。正确的服务范围应依据现有系统及其检修条件确定。'],
  planHeading:['Map the equipment, access and affected spaces','理清设备、进场与受影响空间'],
  planIntro:['Roof access and occupied work areas require separate planning. A fault report is more useful when it identifies the affected equipment and the people who can arrange access or isolation.','屋顶检修和在用工作区域需要分别安排。报修信息若能说明故障设备，以及可协调进场或隔离的联系人，会更有利于确定检查范围。'],
  coverageIntro:['Select the actual suburb and provide the street address, use of the building and equipment location. We check coverage and site access using those details; the same suburb can contain very different systems.','请选择实际所在郊区，并提供街道地址、楼宇用途和设备位置。我们据此核对覆盖与进场条件，同一郊区内的设备配置也可能差异很大。'],
  readingHeading:['Read across rooftop, air-side and control faults','了解屋顶、空气侧与控制故障'],
  readingIntro:['The guides below distinguish packaged equipment from ducted splits, trace restricted AHU airflow and connect a BMS alarm with physical equipment response.','以下指南区分一体机和风管分体机，分析 AHU 风量不足，并说明如何把 BMS 报警与设备实际响应联系起来。'],
  faqHeading:['Questions about roofs, tenancies and controls','屋顶、租户空间与控制常见问题'],
  faqIntro:['Clarify which system serves the area before deciding who needs access and what may need to stop. These questions help avoid treating separate equipment as one fault.','先明确区域对应的系统，再决定检修人员需要进入哪里、哪些设备可能需要停机。以下问题有助于避免把独立设备误判为同一故障。'],
  enquiryHeading:['Identify the affected area and equipment location','说明受影响区域与设备位置'],
  enquiryIntro:['Send the suburb, building use, model or asset details and any alarm information. If equipment is on the roof, tell us what access arrangements the site can provide.','请提供郊区、楼宇用途、机型或资产资料，以及报警信息。设备位于屋顶时，请说明现场可提供的进场安排。'],
  enquiryLabel:['Discuss a northern-suburbs system','咨询北区空调系统服务'],
  scenarios:[
    {
      title:['Homes and separately controlled rooms','住宅与独立控制房间'],
      setting:['A wall split serving one room and a ducted unit serving several zones need different checks. Loss of heating, a weak outlet or vibration should be related to the installed equipment rather than the building type alone.','服务单个房间的壁挂机，与服务多个分区的风管机，需要不同的检查。不制热、单个风口变弱或振动，应结合具体设备判断，不能只看物业类型。'],
      approach:['We compare the operating mode, controller request and indoor–outdoor response for a split system. For ducted rooms, we also review return paths and damper operation before separating a local air-delivery issue from a whole-system fault.','分体机检查会对比运行模式、控制请求与内外机响应。风管房间还需核对回风路径和风阀动作，再区分局部送风问题与整套系统故障。'],
      image:'hvac-wall-split',alt:['Wall-mounted split-system indoor unit in a residential living room','住宅客厅高墙上的分体空调室内机'],
      links:[{label:['Split-system diagnosis and repair','分体空调诊断与维修'],path:equipmentDetailPath('wall-split')},{label:['Ducted airflow and controls','风管送风与控制'],path:equipmentDetailPath('ducted')}]
    },
    {
      title:['Mixed-use premises with different schedules','使用时段不同的混合用途物业'],
      setting:['A shop floor, upstairs office and shared service area can have different equipment and operating schedules. A controller or BMS may also command equipment outside the occupied tenancy.','商铺楼面、楼上办公室与共用服务区，可能使用不同设备和运行时段。控制器或 BMS 还可能向租户空间之外的设备发送指令。'],
      approach:['We identify the units and controlled zones serving the complaint, then compare local settings, scheduled commands and actual air delivery. Any work affecting another tenancy is planned with the site contact before the relevant equipment is isolated.','我们先核对投诉区域对应的机组和控制分区，再对比本地设定、时段指令及实际送风。若工作影响其他租户，会先与现场联系人协调，再隔离相关设备。'],
      image:'commercial-scene',alt:['Ceiling cassette unit in an office with glazed partitions','玻璃隔断办公空间内的吸顶式空调'],
      links:[{label:['Building-control fault checks','楼宇控制故障检查'],path:equipmentDetailPath('bms')},{label:['Commercial HVAC assessment','商业暖通评估'],path:'/services/commercial-hvac/'}]
    },
    {
      title:['Rooftop plant and light-industrial spaces','屋顶设备与轻工业空间'],
      setting:['A packaged rooftop unit or central air handler may serve an occupied floor while its service points are outside normal work areas. The route to the equipment and the areas affected by isolation are part of the job scope.','屋顶整体式机组或中央空气处理机，可能服务仍在使用的楼面，但检修点位于常规工作区之外。设备进场路径和隔离影响范围均属于工作范围。'],
      approach:['We review the roof-access arrangements, equipment identification, available isolation points and relevant duct connections. Diagnosis is matched to the reported load and symptoms; roof or lifting arrangements must be confirmed for the particular job rather than assumed.','我们核对屋顶进场安排、设备识别、可用隔离点与相关风管连接。诊断会结合负荷和故障现象；屋顶或吊运条件需按具体任务确认，不预先假定。'],
      image:'hvac-rooftop',alt:['Packaged rooftop air-conditioning unit with connected supply and return ducts','连接送回风管的屋顶整体式空调机组'],
      links:[{label:['Rooftop packaged unit services','屋顶整体式机组服务'],path:equipmentDetailPath('rooftop')},{label:['Air handler servicing','空气处理机维保'],path:equipmentDetailPath('ahu')}]
    }
  ],
  systems:[
    {id:'wall-split',symptoms:['A room unit does not heat or cool, or the outdoor unit vibrates.','房间空调不制热、不制冷，或室外机振动。'],scope:['We check the selected mode, sensors, fans and outdoor response, then follow any circuit-specific findings. Mounting and clearances are assessed alongside a reported noise problem.','我们检查所选模式、传感器、风机与室外机响应，再追查相关回路问题。噪音检查还会结合固定方式及周围空间。']},
    {id:'ducted',symptoms:['One zone has little air, or the whole system runs without reaching the requested temperature.','某分区几乎无风，或全系统运行却达不到所需温度。'],scope:['We compare the affected zones, return air and duct or damper condition. The proposal distinguishes air-path repairs from faults in the connected indoor or outdoor unit.','我们对比受影响分区、回风及风管或风阀状态，方案会区分送风路径维修与相连内外机故障。']},
    {id:'rooftop',symptoms:['A large occupied area loses cooling, a rooftop unit alarms or its supply fan becomes noisy.','较大在用区域失去制冷、屋顶机报警或送风风机异响。'],scope:['We relate the alarm to fan, coil, compressor and controller operation, with the inspection limited to the access and isolation arrangements agreed for the roof. Existing ducts and controls are reviewed separately for a replacement.','我们把报警与风机、盘管、压缩机及控制运行联系起来，检查按约定的屋顶进场和隔离条件开展。换机时另行评估原风管和控制。']},
    {id:'ahu',symptoms:['The air handler operates but several areas have low airflow or changing delivery.','空气处理机运行，但多个区域风量不足或送风波动。'],scope:['We investigate filter resistance, fan and drive response, coils and dampers before attributing the problem to the fan alone. Terminal observations help establish which air paths are affected.','我们先检查滤网阻力、风机与驱动响应、盘管及风阀，再判断是否属于单纯风机问题，并通过末端观察确定受影响风路。']},
    {id:'bms',symptoms:['Equipment runs outside expected hours, alarms recur or local controls disagree with the building command.','设备在预期时段外运行、反复报警，或本地控制与楼宇指令不一致。'],scope:['We compare schedules, overrides and sensor feedback with the actual plant response. Agreed changes are recorded, including any equipment or operating condition that could not be checked.','我们将时段、覆盖指令和传感器反馈，与设备实际响应对照。约定的变更会记录，同时说明未能检查的设备或工况。']}
  ],
  steps:[
    {title:['Locate the system behind the complaint','定位异常区域对应的系统'],copy:['Provide the affected rooms, tenancy or floor, equipment identifier and controller or alarm photos. Note whether neighbouring areas on the same site behave differently.','请提供受影响房间、租户或楼层、设备编号及控制器或报警照片，并说明同一现场相邻区域表现是否不同。']},
    {title:['Confirm the route to the equipment','确认设备进场路径'],copy:['The site contact identifies the available roof or plant-room access, induction requirements and restrictions around occupied work areas. Any lifting or specialist access needs are addressed in the proposed scope.','由现场联系人说明可用屋顶或机房通道、入场要求及在用工作区限制。涉及吊运或特殊进场需求时，须在方案范围中明确。']},
    {title:['Map isolation to the spaces it affects','核对隔离与受影响空间'],copy:['Before scheduling intrusive work, identify which rooms or processes rely on the unit, air handler or controlled group. Agree an authorised isolation window and the relevant site contacts.','安排拆检前，核对依赖该机组、空气处理机或控制群组的房间和作业区域，并约定获准的隔离窗口及相关现场联系人。']},
    {title:['Define restart and control checks','约定恢复运行与控制复查'],copy:['Agree the operating request, zones and controls to be verified after the work, using the load and access the site can provide. Record unresolved alarms or conditions that need a later observation.','按现场可提供的负荷和进场条件，约定完成后需核对的运行请求、分区与控制，并记录未决报警或需后续观察的工况。']}
  ],
  questions:[
    {question:['Is every air conditioner on a roof a packaged rooftop unit?','安装在屋顶上的空调都是整体式屋顶机吗？'],answer:['No. A roof may hold split-system outdoor units, packaged equipment or other plant. Photos, model details and the connected pipework or ducts help us identify the system before choosing the relevant service scope.','不是。屋顶上可能设置分体机室外机、整体式机组或其他设备。照片、机型资料和相连管路或风管，有助于先识别系统，再确定服务范围。']},
    {question:['What must be arranged before a rooftop inspection?','屋顶检查前需要安排什么？'],answer:['We need the site contact to describe the available route, access permissions, isolation arrangements and any site restrictions. The proposed inspection depends on those conditions; unusual access or lifting cannot be presumed to be included.','需要现场联系人说明可用通道、进场许可、隔离安排及现场限制。拟进行的检查取决于这些条件，特殊进场或吊运不能默认已包含。']},
    {question:['Does repairing one tenancy require stopping the whole building system?','检修一个租户空间就要全楼停机吗？'],answer:['The answer follows the connected equipment and isolation points. We establish whether the fault is local or shared, then identify the affected units and zones with the site team. An uninterrupted repair is not assumed before that review.','需根据关联设备和隔离位置判断。我们先区分局部故障和共用故障，再与现场团队确认受影响机组及分区，不能在评估前假定维修一定无需中断运行。']},
    {question:['Why might equipment run after the BMS schedule ends?','BMS 时段结束后，设备为什么还在运行？'],answer:['Possible explanations include local overrides, a different controller schedule, feedback errors or a control command that is not producing the expected response. We compare the relevant settings and actual equipment state before changing the schedule.','可能涉及本地覆盖指令、其他控制器时段、反馈异常，或控制命令未产生预期响应。调整时段前，需要对照相关设定和设备实际状态。']},
    {question:['Can a replacement rooftop unit reuse the current ducts?','更换屋顶机时可以保留原风管吗？'],answer:['That needs an assessment of duct condition, connection size, required airflow and static pressure, as well as the replacement footprint and controls. A matching capacity figure alone does not confirm that the connections can be retained.','需要评估风管状态、接口尺寸、所需风量和静压，以及新机占地与控制。仅容量数值相同，不能确认原连接一定可保留。']}
  ],
  readingSlugs:['packaged-vs-ducted-split','ahu-airflow-troubleshooting','bms'],
  keywordIds:['R02','R09','R21','R24','C17','C18','C19','C20','C24','C32','I06','I07','I19']
};
