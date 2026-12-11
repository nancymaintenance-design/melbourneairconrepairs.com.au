import type { EquipmentDetailContent } from './equipment-detail-types.ts';

export const residentialEquipmentDetails: readonly EquipmentDetailContent[] = [
  {
    equipmentId:'wall-split',
    heading:['Melbourne split system air conditioning services','墨尔本壁挂式分体空调服务'],
    subtitle:['Wall-mounted reverse-cycle installation, fault diagnosis, cleaning and replacement.','壁挂冷暖分体机安装、故障诊断、清洗保养与拆旧换新。'],
    intro:[
      'We supply, install, repair and maintain wall-mounted split systems in Melbourne homes, apartments and rental properties. Our professional air conditioning team considers the room, indoor and outdoor positions and the way the equipment will be maintained. We explain which work addresses the fault or installation requirement, and which existing parts can reasonably remain.',
      '我们为墨尔本住宅、公寓及出租物业提供壁挂式分体空调供货安装、维修和保养。我们的专业空调团队会结合房间用途、室内外机位置及后续检修条件确定方案，并说明哪些作业用于解决故障或安装需求、哪些现有部件可以合理保留。'
    ],
    sections:[
      {
        id:'installation',
        title:['Split system installation and room sizing','分体空调选型与安装施工'],
        intro:['A bedroom, home office and open-plan living area place different demands on a split system. We assess glazing, insulation, exposure and occupied areas alongside room dimensions.','卧室、居家办公室和开放式客厅对空调的要求不同。我们会结合玻璃窗、保温、日晒及实际使用位置评估容量，尺寸只是其中一项。'],
        work:[
          {title:['Indoor position and outdoor mounting','室内送风位置与室外机固定'],text:['We assess whether air will reach the occupied space without being obstructed by furniture or curtains. Outdoors, we check inlet and discharge clearances, servicing space and whether a base or bracket may carry vibration into the building.','我们核对送风能否到达常用区域，以及家具、窗帘是否阻挡气流。室外机则检查进排风净空、检修空间和固定方式，考虑机座或墙支架向建筑传递振动的可能。']},
          {title:['Back-to-back, long pipe runs and upstairs access','背靠背、长配管与二层进场'],text:['We compare pipe and drain routes before agreeing the installation. The scope accounts for upstairs access, electrical work, penetrations and protection of the interior. We confirm the applicable responsibilities for refrigerant, electrical and related work before agreeing the installation scope.','安装前，我们比较配管和排水路径，将二层进场、用电作业、穿墙及室内保护纳入范围。我们在确认安装范围前，明确冷媒、电气及相关作业的适用责任与人员安排。']}
        ],
        benefit:['The installation proposal explains capacity, location and access so the quoted scope reflects the property.','安装方案会说明容量、机位和通道，使报价对应实际物业条件。'],
        keywordIds:['R01','R11','R12']
      },
      {
        id:'repairs',
        title:['Not cooling, not heating and controller fault diagnosis','不制冷、不制热及控制故障诊断'],
        intro:['We compare the reported symptom with actual indoor and outdoor operation before recommending parts or refrigerant work. A running fan alone does not identify the cause of lost cooling.','我们先将报修现象与室内外机的实际运行对照，再提出配件或冷媒作业建议。单凭风机运转，不能确定失冷原因。'],
        work:[
          {title:['Cooling, heating and intermittent operation','制冷、制热与间歇故障'],text:['We check operating mode, sensors, fan and coil condition and outdoor response. For heating complaints we consider model-specific defrost behaviour. Communication, receiver and control board checks follow the evidence, rather than treating every error as a failed board.','我们检查模式、传感器、风机、盘管及室外机响应。制热问题会结合机型考虑化霜过程；通讯、遥控接收及电控板检查依据实际迹象展开，避免把所有报警都归为电控板损坏。']},
          {title:['Indoor water leaks and unwanted noise','室内滴水与异常噪声'],text:['We trace water through the tray, drain fall, outlet and insulation. For rattling or vibration we inspect the fan, casing, mounting and nearby clearances. The repair scope distinguishes the cause from any cleaning or connection work needed alongside it.','我们沿接水盘、排水坡度、出口和保温追查水迹。异响及振动会检查风机、外壳、固定和周边净空，明确主要故障，以及需要一并处理的清洁或连接问题。']}
        ],
        benefit:['You receive a repair recommendation linked to the findings, with unresolved conditions identified separately.','维修建议会对应现场发现，并单独列出尚待确认的条件。'],
        keywordIds:['R02','R06','R07','R08','R09','R10']
      },
      {
        id:'maintenance',
        title:['Split system servicing, coil cleaning and drain checks','分体机保养、盘管清洗与排水检查'],
        intro:['We set the service scope around the unit’s condition and access. Cleaning and fault diagnosis are related services, but removing dirt does not resolve every electrical or refrigerant fault.','我们按设备状态和检修条件确定保养范围。清洗与故障诊断相互关联，但去除积尘不能解决所有电控或冷媒故障。'],
        work:[
          {title:['Indoor and outdoor serviceable components','室内外可维护部件'],text:['We inspect filters, indoor coils and blower wheels, as well as the outdoor coil and airflow path. The agreed clean includes suitable protection of the occupied room. We explain if deeper disassembly or a separate repair is required.','我们检查滤网、室内盘管、风轮，以及室外盘管和气流路径。约定的清洗包含适当的室内保护；如需进一步拆解或另行维修，会明确说明。']},
          {title:['Drainage and operation after cleaning','清洁后的排水与运行复核'],text:['We check the tray and accessible drain route and verify discharge at the intended point. We then review fan operation and the available cooling or heating response, recording remaining defects rather than presenting a clean appearance as proof of full performance.','我们核对接水盘和可达的排水路径，确认水流向指定位置，再复核风机及到场工况下的冷暖响应。仍存在的缺陷会记入记录，不以外观干净代替运行检查。']}
        ],
        benefit:['A defined service scope makes future maintenance easier to compare and helps avoid repeat visits for overlooked drainage issues.','明确的保养范围方便比较后续维护，也有助于减少遗漏排水问题造成的再次上门。'],
        keywordIds:['R03','R04','R08']
      },
      {
        id:'replacement',
        title:['Old split system replacement and pipe reuse assessment','旧分体空调更换与原有配管评估'],
        intro:['We compare repair and changeover options against condition, parts availability and the room’s needs. Replacing an indoor unit is not automatically compatible with an existing outdoor unit.','我们结合设备状态、配件供应和房间需求比较维修与换新。单独更换室内机，并不代表它自然兼容现有室外机。'],
        work:[
          {title:['Connections that can be retained','可保留的接口与设施'],text:['We check the new manufacturer’s requirements and whether existing pipe dimensions, rating, condition and insulation can be verified. Mounting, drainage and electrical suitability are reviewed separately, so reuse is a justified part of the scope rather than an assumption.','我们按新机厂家要求，核验原有管径、额定条件、管路状态和保温。固定、排水及供电适配分别评估，使沿用设施有依据，而不是预先假定。']},
          {title:['Removal, commissioning and future access','拆旧、调试与后续检修'],text:['We agree removal access and any finish work before the changeover. After installation we check the agreed operating modes, drainage, mounting and controls, and identify filter access and any limitations on retained components in the handover record.','换机前约定拆除通道及饰面处理。安装后核对约定运行模式、排水、固定和控制，并在交付记录中说明滤网位置及沿用部件的适用条件。']}
        ],
        benefit:['The changeover is planned around both the new equipment and the condition of the connections it will use.','换新方案同时考虑新设备与其所用现有连接的状态。'],
        keywordIds:['R05','R12']
      }
    ],
    quote:{title:['Split system installation and repair quotations','壁挂分体空调安装与维修报价'],text:['Our quote identifies the equipment, agreed work and access assumptions. Installation-only enquiries are assessed for equipment suitability; repair quotations distinguish diagnostic findings from work still requiring confirmation.','报价会列明设备、约定作业和通道条件。自购设备安装会先核对适配性；维修报价会区分已查明的故障和仍需确认的作业。'],points:[['Indoor and outdoor positions, pipe length, wall penetrations and upstairs access.','室内外机位置、管长、穿墙及二层进场。'],['Electrical work, supports, drain discharge and interior protection.','用电作业、支架、排水位置与室内保护。'],['Removal, verified reusable connections and any excluded surface reinstatement.','拆除、已核验的沿用接口及未包含的饰面恢复。']]},
    handover:{title:['A clear record of the installed or repaired system','清楚交付已安装或修复的系统'],text:['We document the work completed, checks available during the visit and any follow-up items. Controller functions and access for serviceable filters are explained as part of the handover.','我们记录已完成作业、到场时可核验的项目及后续事项，并在交付时介绍常用控制和可维护滤网的检修位置。'],checks:[['Operating modes, fan response and indoor/outdoor operation.','运行模式、风机响应及室内外机运行。'],['Drain discharge, mounting and the agreed refrigerant-work checks.','排水、固定及约定的冷媒作业检查。'],['Model details, retained components and remaining limitations.','设备型号、沿用部件和仍存在的限制。']]}
  },
  {
    equipmentId:'multi-split',
    heading:['Melbourne multi-split air conditioning services','墨尔本家用多联分体空调服务'],
    subtitle:['Multi-head installation, single-room faults, servicing and compatible indoor unit replacement.','一拖多空调安装、单房间故障诊断、逐台保养与兼容换新。'],
    intro:['We install and maintain multi-split systems for Melbourne homes and apartments where several rooms share an outdoor unit. We assess the rooms used together, available outdoor space and each indoor head’s connections. Our work separates room-specific problems from faults in common equipment, so the proposed repair or upgrade has a defined scope.','我们为墨尔本住宅及公寓安装和维护多联分体系统，让多个房间共用一台室外机。我们评估同时使用的房间、室外空间及各室内机连接，区分单房间问题与共用设备故障，使维修或升级范围清楚可核验。'],
    sections:[
      {
        id:'installation',title:['Multi-head installation and shared outdoor capacity','一拖多安装与共用室外机容量'],
        intro:['We compare a multi-split layout with separate split systems and ducted options where relevant. Limited outdoor space is considered alongside ceiling access, room use and the consequences of sharing equipment.','我们按现场情况比较多联分体、独立分体与风管方案，将有限的室外空间、吊顶条件、房间使用及共用设备的影响一起考虑。'],
        work:[
          {title:['Approved indoor and outdoor combinations','厂家认可的室内外机组合'],text:['We check approved combination and capacity tables for the selected model. The outdoor unit shares its available capacity between active heads; we explain the expected room combinations and any operating-mode restrictions rather than adding indoor nameplate ratings together.','我们核对所选机型的认可组合和能力表。室外机会在工作中的室内机之间分配可用容量；我们说明常用房间组合及运行模式限制，不把各内机铭牌容量简单相加。']},
          {title:['Separate routes for every indoor head','逐台核对配管与排水'],text:['Each room is checked for pipe length, insulation, service access and condensate discharge. We coordinate the common outdoor position with balcony clearances, mounting and building access, and identify any approvals or other trades that affect the installation.','我们逐个房间检查管长、保温、检修和排水。共用室外机位置会配合阳台净空、固定和楼宇进场，并列明影响安装的审批或其他工种事项。']}
        ],benefit:['The layout reflects the rooms you actually use and the service access needed for each part of the system.','布局对应实际房间使用，并为系统各部分保留检修条件。'],keywordIds:['R28','R31']
      },
      {
        id:'repairs',title:['One indoor unit not working and shared system faults','单台内机不工作与共用系统故障'],
        intro:['We establish whether one head, a group of rooms or the whole system is affected before agreeing the investigation. A healthy room provides useful comparison with an affected one.','我们先确认受影响的是单台内机、几个房间还是整套系统，再确定排查范围。正常房间的运行能为异常房间提供对照。'],
        work:[
          {title:['Local airflow, controls and drainage','局部风量、控制与排水'],text:['We compare mode requests, sensor readings, fan operation and coil condition at affected and working heads. A drain leak or restricted airflow may be local to one room, so these checks are distinguished from shared circuit diagnosis.','我们对比正常与故障内机的模式请求、传感器、风机和盘管。排水漏水或风量受限可能只涉及一个房间，因此会与共用回路检查分开确认。']},
          {title:['Communication and common equipment','通讯与共用设备'],text:['When several heads are affected we review error history, system communication and outdoor response. We verify the findings against the installed model and relevant branches before proposing parts, refrigerant work or a wider equipment changeover.','多个房间同时异常时，我们查看报警记录、系统通讯和室外机响应，并结合已安装机型与相关支路核验，再提出配件、冷媒作业或较大范围换机建议。']}
        ],benefit:['The proposal identifies which heads and common components are involved, rather than assuming every room needs the same work.','方案会列明涉及的内机及共用部件，避免假定所有房间都需要相同处理。'],keywordIds:['R29']
      },
      {
        id:'maintenance',title:['Multi-split servicing across every indoor head','多联分体逐台保养与室外机维护'],
        intro:['We list the indoor heads included in the service. Several rooms sharing one outdoor unit still have individual filters, coils, fans and drains that need separate assessment.','我们会列明纳入保养的室内机。多个房间虽然共用室外机，各自的滤网、盘管、风机和排水仍需分别评估。'],
        work:[
          {title:['Room-by-room condition records','按房间记录设备状态'],text:['We inspect and clean the agreed serviceable components at each head, with protection suited to the occupied room. Drain routes and access limitations are recorded by location so maintenance history remains useful when a later fault affects only one room.','我们逐台检查和清洁约定的可维护部件，并保护在用房间。排水路径和通道限制按位置记录，使日后单间故障也能查到对应维护情况。']},
          {title:['Outdoor condition and combined operation','室外机状态与组合运行'],text:['The shared outdoor coil, clearances and connections are assessed alongside indoor condition. After servicing, we verify the agreed heads respond under suitable operating combinations and identify any limitations that require a separate repair or a different visit.','我们结合内机状态检查共用室外盘管、净空及连接。保养后，在适合的房间组合下核验约定内机的响应，并说明需要另行维修或安排到场的事项。']}
        ],benefit:['A location-based service record helps plan the next visit without losing track of less frequently used rooms.','按房间建立的保养记录，方便安排后续维护，也不会遗漏较少使用的内机。'],keywordIds:['R30']
      },
      {
        id:'replacement',title:['Adding or replacing a multi-split indoor unit','多联分体增装内机与单台更换'],
        intro:['An unused connection does not by itself establish that another head can be added. We assess the complete combination before recommending a room addition or individual replacement.','存在空接口，并不单独代表可以增装内机。我们会核对整套组合，再评估新增房间或单台换新的可行性。'],
        work:[
          {title:['Model, refrigerant and capacity compatibility','机型、冷媒与容量兼容性'],text:['We confirm approved model combinations, refrigerant type, available ports and capacity limits. We also inspect pipe and drain access to the proposed room. Where a matching replacement is unavailable, we explain the implications for the other heads.','我们确认认可机型组合、冷媒类型、可用接口及容量限制，并检查新增房间的配管和排水通道。若已无匹配替换机型，会说明对其他内机的影响。']},
          {title:['Staging the changeover','安排换机次序'],text:['We agree which rooms will be unavailable and which equipment can be retained. Following the work, we verify the affected head and common system response, keeping records of changed model details and any remaining compatibility constraints.','我们约定停用的房间及可保留的设备。完工后核验相关内机和共用系统响应，并记录已更换的机型资料及仍存在的兼容限制。']}
        ],benefit:['A replacement is assessed as part of the connected system, reducing the risk of purchasing a head that cannot operate with the existing outdoor unit.','换新会放在整套连接系统中评估，有助于避免购入无法配合现有室外机运行的内机。'],keywordIds:['R32']
      }
    ],
    quote:{title:['A quotation organised by room and shared equipment','按房间与共用设备划分的报价'],text:['We identify the heads, pipe routes and common outdoor work included. Differences between a single-room repair and a system-wide fault remain visible in the proposal.','我们列明涉及的内机、配管路径及共用室外机作业，使单房间维修与整套系统故障的范围差异清楚可见。'],points:[['Approved equipment combination and normal simultaneous room use.','认可设备组合和日常同时使用的房间。'],['Access, drains, balcony clearances and any building coordination.','通道、排水、阳台净空及楼宇协调。'],['Retained heads, replacement compatibility and agreed downtime.','沿用内机、换新兼容性和约定停用时间。']]},
    handover:{title:['Verification at the heads and the common outdoor unit','内机与共用室外机联合核验'],text:['We check the agreed rooms respond and document the work at each head. Any shared capacity or mode limitations remain clear in the handover.','我们核对约定房间的运行响应，并逐台记录完成的作业；共用容量和模式限制会在交付时说明。'],checks:[['Head identification, controller response and room-by-room airflow.','内机识别、控制响应和各房间送风。'],['Separate drain discharge and common outdoor operation.','各支路排水及共用室外机运行。'],['Updated model combination and any restrictions on further additions.','更新后的机型组合及后续增装限制。']]}
  },
  {
    equipmentId:'ducted',
    heading:['Melbourne ducted air conditioning services','墨尔本住宅风管式中央空调服务'],
    subtitle:['Whole-home reverse-cycle installation, zoning, airflow repairs and ducted system replacement.','全屋风管冷暖空调安装、分区与风量调校、故障维修和主机换新。'],
    intro:['We install, repair and maintain ducted reverse-cycle air conditioning in Melbourne houses and existing-home renovations. We consider the indoor unit, ducts, return path and controls as one connected system. Our proposal accounts for how the home is used, the equipment that remains accessible and the condition of any components proposed for reuse.','我们为墨尔本住宅及既有房屋翻新提供风管式冷暖空调安装、维修和保养。我们的专业空调团队会联合考虑室内机、风管、回风与控制，使方案对应家庭使用方式、设备检修条件及拟沿用部件的实际状态。'],
    sections:[
      {
        id:'installation',title:['Whole-home ducted installation and existing-house retrofits','全屋风管空调安装与旧屋加装'],
        intro:['We assess room heating and cooling needs, usable roof space and a route for getting the indoor unit into position before designing the duct layout.','我们先评估房间冷暖需求、实际屋顶空间和室内机搬入路线，再安排风管布局。'],
        work:[
          {title:['Supply outlets, ducts and return paths','送风口、风管及回风路径'],text:['We plan outlets and insulated duct routes around the structure and other services. Return air is reviewed with doors in their usual positions, so the proposal reflects how air can move through the occupied home rather than only a drawing.','我们结合结构及其他设施规划风口和保温风管，并按日常开关门状态核对回风，使方案对应在用住宅中的实际气流，而不只停留在平面图上。']},
          {title:['Installation and future removal access','安装及后续拆装通道'],text:['We check opening sizes, indoor unit dimensions and support conditions. Space for the filter, fan, controls and condensate components is considered before enclosure, helping avoid an installation that later requires unnecessary ceiling disturbance for routine service.','我们核对开口尺寸、内机大小和支撑条件。封闭吊顶前考虑滤网、风机、控制与排水部件的检修，有助于减少日常维护时不必要的吊顶拆改。']}
        ],benefit:['The installation scope includes access and air paths as well as equipment capacity.','安装范围同时考虑容量、通道与送回风条件。'],keywordIds:['R19','R20']
      },
      {
        id:'repairs',title:['Ducted faults, non-working zones and uneven room temperatures','风管故障、分区失效与房间温差'],
        intro:['We distinguish whole-system loss of heating or cooling from a problem affecting a single room or zone. The controller request is compared with what the equipment actually does.','我们区分整套失冷失热与单个房间、分区的问题，并将控制器请求与设备实际动作对照。'],
        work:[
          {title:['Central equipment and control diagnosis','中央设备与控制诊断'],text:['We inspect the central controller, indoor fan, coil and outdoor operation as appropriate to the reported fault. Errors and sensor readings are assessed against operating conditions before recommending electrical, mechanical or refrigerant repairs.','我们根据故障检查集中控制器、室内风机、盘管和室外机，并结合工况理解报警与传感器读数，再提出电控、机械或冷媒维修范围。']},
          {title:['Zone dampers and airflow balancing','分区风阀与风量平衡'],text:['For a warm bedroom or weak vent, we check damper movement, duct condition, leakage and the return path. We verify the selected equipment’s minimum airflow before adjusting zone operation, rather than closing outlets until the temperature elsewhere appears better.','卧室偏热或风口风弱时，我们检查风阀动作、风管、漏风和回风路径。调整分区前核对设备最小风量，避免只凭关闭风口后其他位置的温度变化判断问题已解决。']}
        ],benefit:['Fault findings identify whether the work belongs at the central unit, a duct branch or the zone controls.','故障记录会明确作业位于中央机组、风管支路还是分区控制。'],keywordIds:['R21','R23','R24']
      },
      {
        id:'maintenance',title:['Ducted servicing and accessible filter maintenance','风管空调保养与可达滤网维护'],
        intro:['We agree the equipment maintenance scope and distinguish it from whole-duct cleaning. Condition, access and the operating pattern determine which items can be checked during the visit.','我们明确设备保养范围，并与整套风管清洗区分。设备状态、通道和运行方式决定本次可检查的项目。'],
        work:[
          {title:['Filters, coils, fans and condensate','滤网、盘管、风机与排水'],text:['We inspect the return filter and accessible coil, fan and condensate components, together with the outdoor unit. Dirt, damaged insulation or drainage defects are recorded so a cleaning visit does not conceal repair work that needs separate agreement.','我们检查回风滤网及可达的盘管、风机、排水部件和室外机。积尘、保温破损及排水缺陷会记录，使清洁保养不掩盖需要另行确认的维修项目。']},
          {title:['Representative zone combinations','具有代表性的分区组合'],text:['After the agreed service we review airflow and controls using suitable zone combinations. We document access restrictions and outstanding duct or damper issues, allowing later maintenance to target the affected parts instead of repeating the same broad inspection.','完成约定保养后，我们用适当的分区组合复核风量和控制，记录通道限制及未解决的风管、风阀问题，方便后续维护针对相关部位安排。']}
        ],benefit:['Maintenance records describe the system condition and the work completed, with clear boundaries around additional duct work.','保养记录说明系统状态与完成作业，并明确额外风管工程的范围。'],keywordIds:['R22','R24','R26']
      },
      {
        id:'replacement',title:['Ducted changeovers and gas-heating conversion assessment','风管机换新与燃气暖风改电冷暖评估'],
        intro:['We assess the existing ducts and controls before proposing to retain them with a new unit. A gas-heating duct network is not assumed suitable for reverse-cycle cooling.','提出沿用方案前，我们会评估现有风管和控制；原燃气暖风管网不能直接假定适合冷暖空调制冷运行。'],
        work:[
          {title:['Existing duct and control suitability','现有风管及控制适配'],text:['We check duct condition, insulation, outlet arrangement and control compatibility against the new equipment. For electrification proposals, cooling load and electrical capacity are included alongside heating needs, with any required duct alterations explained in the scope.','我们按新设备核对风管状态、保温、风口和控制兼容性。电气化改造会同时考虑制冷负荷、供电容量与供暖需求，并说明必要的风管改动。']},
          {title:['Changeover planning and running-cost factors','换机安排与运行费用因素'],text:['We coordinate removal access and equipment dimensions, then verify operation with agreed zones after installation. We explain how insulation, zoning and hours of use affect energy demand, without promising a fixed saving that cannot be established for the property.','我们协调拆装通道和机组尺寸，安装后在约定分区下核验运行。保温、分区和使用时长对能耗的影响会说明，不承诺未经本物业验证的固定节省比例。']}
        ],benefit:['The upgrade distinguishes useful existing infrastructure from items that would compromise the new system.','升级方案会区分可继续使用的设施与可能影响新系统的部件。'],keywordIds:['R25','R26','R27']
      }
    ],
    quote:{title:['A whole-home scope with duct and zoning details','包含风管与分区细节的全屋报价'],text:['We quote the selected equipment alongside the duct, control and access work it requires. The proposal identifies retained components and the conditions that may change the final scope.','我们将所选设备及其需要的风管、控制和通道作业一并报价，并列明沿用部件及可能影响最终范围的条件。'],points:[['Room loads, roof access, indoor unit dimensions and electrical capacity.','房间负荷、屋顶通道、室内机尺寸和供电容量。'],['Supply and return paths, zone count and damper compatibility.','送回风路径、分区数量和风阀兼容性。'],['Duct condition, insulation, drainage and agreed ceiling or finish work.','风管状态、保温、排水及约定的吊顶饰面作业。']]},
    handover:{title:['Verification across the served rooms and zones','覆盖相关房间与分区的交付检查'],text:['We record the installation or repair and review operation in representative zone combinations. Any limits relating to reused ducts, controls or unavailable seasonal conditions are identified.','我们记录安装或维修作业，在代表性分区组合下复核运行，并列明沿用风管、控制或到场季节工况造成的核验限制。'],checks:[['Controller requests, damper response and airflow at agreed areas.','控制请求、风阀响应及约定区域送风。'],['Return filter access, condensate discharge and equipment operation.','回风滤网检修、排水与机组运行。'],['Retained ducts, changed controls and outstanding improvement items.','沿用风管、更新控制和仍待改善的项目。']]}
  },
  {
    equipmentId:'floor-console',
    heading:['Melbourne floor console air conditioning services','墨尔本落地式分体空调服务'],
    subtitle:['Fixed floor-mounted reverse-cycle installation, repairs, servicing and old-console replacement.','固定式低位冷暖落地机安装、维修、保养与旧机更换。'],
    intro:['We install, repair and maintain fixed floor-console air conditioning for Melbourne rooms with limited high wall space. We assess the actual indoor unit and its separate outdoor unit, room furniture and the low-level pipe and drain route. Floor consoles and tall cabinet-style systems are identified by model before the scope is confirmed.','我们为墨尔本高位墙面空间有限的房间提供固定式落地分体空调安装、维修和保养，评估室内机及其独立室外机、家具布置、低位配管和排水。低位落地机与高立柜式机组会按实际机型区分，再确认作业范围。'],
    sections:[
      {
        id:'installation',title:['Fixed floor console selection and installation','固定式落地机选型与安装'],
        intro:['A fixed floor console connects permanently to an outdoor unit. It differs from a portable air conditioner using a window exhaust hose; this service covers the fixed split system.','固定落地分体机通过永久配管连接室外机，与通过窗户接排气软管的移动空调不同；本页服务针对固定式分体设备。'],
        work:[
          {title:['Low-level airflow around the room','低位气流与房间布置'],text:['We review the chosen model’s inlet and outlet positions with furniture, skirting and curtains in place. The proposal considers both heating and cooling and the space needed to remove serviceable filters and the front panel.','我们结合家具、踢脚线与窗帘核对所选机型的进出风口，兼顾冷暖运行，并留出拆取可维护滤网和前面板的空间。']},
          {title:['Mounting surface and permanent connections','固定面与永久连接'],text:['We inspect the mounting surface and routes for refrigerant pipework, insulation, electrical connections and condensate. The drain level matters particularly at a low installation height, so the discharge arrangement is agreed before the indoor position is finalised.','我们检查固定面、冷媒管、保温、电源和排水路径。低位安装尤其需要核对排水标高，因此会在最终确定内机位置前确认排水方式。']}
        ],benefit:['The system is selected for the available space while preserving airflow and maintenance access.','系统适配可用空间，同时保留送风和维护条件。'],keywordIds:['R13','R14','R17']
      },
      {
        id:'repairs',title:['Floor console heating, airflow, noise and leak repairs','落地机不制热、风弱、异响与漏水维修'],
        intro:['We assess whether the complaint relates to the indoor console, controls or common outdoor equipment. The physical model and access are confirmed before promising a component replacement.','我们先区分问题涉及室内落地机、控制还是室外设备，确认具体机型和检修条件后再提出部件更换范围。'],
        work:[
          {title:['Heating and fan response','制热表现与风机响应'],text:['We compare controller requests, sensor readings, airflow and coil condition with outdoor operation. Obstructed low-level airflow and dirty components are considered alongside mechanical and control faults, rather than assuming poor heating means a compressor failure.','我们对照控制请求、传感器、风量、盘管和室外机运行，将低位气流受阻、积尘与机械及控制故障一起评估，不凭制热弱就认定压缩机损坏。']},
          {title:['Water paths and vibration sources','漏水路径与振动来源'],text:['We inspect the tray, drain and connection insulation for an indoor leak. For noise, we review fan condition, casing contact and fixing points, distinguishing the source from any transmitted vibration before agreeing parts or mounting work.','室内漏水会检查接水盘、排水和接口保温；噪声会核对风机、外壳接触和固定点，区分声源与传递振动，再约定配件或固定作业。']}
        ],benefit:['Repairs address the observed fault with a scope suited to the console’s actual installation.','维修针对已观察到的问题，并配合落地机的实际安装条件。'],keywordIds:['R15']
      },
      {
        id:'maintenance',title:['Floor-console cleaning and routine servicing','落地机清洁与例行保养'],
        intro:['We inspect the components accessible on the installed model and identify any furniture or enclosure constraints that affect service work. The maintenance scope remains specific to the fixed unit.','我们按已安装机型检查可达部件，并说明家具或包围结构对检修的限制，保养范围对应这台固定设备。'],
        work:[
          {title:['Filters, coil and fan condition','滤网、盘管与风机状态'],text:['We clean the agreed serviceable filters, coil and fan components with suitable protection of the surrounding room. Low-level grilles and openings are checked for restrictions, and damage or defects needing a repair are recorded separately from cleaning.','我们保护周围室内区域，清洁约定的可维护滤网、盘管和风机部件，检查低位格栅及开口有无阻挡；需要维修的损伤或缺陷会与清洁项目分开记录。']},
          {title:['Drainage and working clearances','排水与作业净空'],text:['We review the accessible tray and drain path and verify discharge after the agreed service. Keeping a record of panel-removal space and fixing locations helps later maintenance proceed without unnecessary changes to furniture or surrounding finishes.','我们复核可达的接水盘和排水路径，并在保养后确认排水。记录面板拆装空间及固定位置，方便后续维护，减少不必要的家具移动或周边饰面改动。']}
        ],benefit:['Servicing records show what was cleaned and what remains accessible for the next visit.','保养记录会说明已清洁部件及下次到场可用的检修条件。'],keywordIds:['R15']
      },
      {
        id:'replacement',title:['Old floor consoles and former heater recesses','旧落地机更换与原暖炉凹位改造'],
        intro:['An existing heater opening is assessed for the proposed air conditioner rather than assumed suitable. We compare equipment dimensions, clearances and removal access before confirming the arrangement.','原暖炉洞口会按拟装空调重新评估，不能预设适用；我们核对机身尺寸、净空和拆装通道后再确认布局。'],
        work:[
          {title:['Recess dimensions and finish work','凹位尺寸与饰面作业'],text:['We check manufacturer clearances and whether air, filters and panels remain accessible inside the proposed recess. Any changes to the opening, mounting or finish are agreed in advance, with other-trade work identified where it affects the project.','我们核对厂家净空，以及凹位内的送回风、滤网和面板能否检修；提前约定开口、固定和饰面改动，涉及其他工种的项目也会列明。']},
          {title:['Existing connections and new model fit','现有接口与新机适配'],text:['We review pipework, drainage, supports and electrical suitability against the replacement model. For tall cabinet-style equipment, parts and model compatibility are investigated specifically. After fitting, we verify the agreed controls, airflow and discharge before handover.','我们按新机核对配管、排水、支撑和供电适配。高立柜式设备会单独核查机型与配件兼容性；装机后复核约定控制、送风和排水再交付。']}
        ],benefit:['The replacement proposal identifies both the equipment fit and the building work needed around it.','换新方案同时说明设备是否适配，以及周边需要完成的建筑作业。'],keywordIds:['R16','R13']
      }
    ],
    quote:{title:['Floor-console service and installation quotations','落地分体机安装与检修报价'],text:['We confirm the model, permanent connections and available low-wall space before scoping installation or repair. A photograph or model record can help identify the unit, with final conditions verified on site.','我们核对机型、永久连接和可用低位墙面空间，再确定安装或维修范围。照片或型号资料有助识别设备，最终条件会在现场核验。'],points:[['Console dimensions, room layout and manufacturer clearances.','机身尺寸、房间布局与厂家净空。'],['Pipe routes, drain levels, mounting and electrical connections.','配管、排水标高、固定和电源接口。'],['Removal access and any agreed recess or finish alterations.','拆除通道及约定的凹位、饰面改动。']]},
    handover:{title:['Operation checks suited to a low-level fixed unit','适配固定低位机的交付检查'],text:['We document what was installed, cleaned or repaired, explain routine control access and identify any conditions affecting future panel or filter removal.','我们记录安装、清洁或维修项目，介绍常用控制，并说明影响日后面板或滤网拆取的条件。'],checks:[['Heating or cooling response and unobstructed low-level airflow.','冷暖响应及低位气流是否畅通。'],['Stable fixing and condensate discharge at the intended point.','固定稳定及冷凝水流向指定排放点。'],['Model details and access to the serviceable front components.','设备型号与前方可维护部件的检修位置。']]}
  },
  {
    equipmentId:'bulkhead',
    heading:['Melbourne bulkhead air conditioning services','墨尔本暗藏式局部风管空调服务'],
    subtitle:['Concealed indoor unit installation, ceiling leak repairs, servicing and replacement.','薄型暗藏内机安装、吊顶漏水检修、保养与室内机更换。'],
    intro:['We install, repair and replace concealed bulkhead air conditioning in Melbourne apartments, renovated rooms and compact ceiling spaces. We assess the low-profile indoor unit, short ducts, grilles and service openings together. Our proposal preserves the discreet appearance while accounting for the work needed to clean, inspect or remove the equipment later.','我们为墨尔本公寓、翻新房间和紧凑吊顶空间提供暗藏式局部风管空调安装、维修和换新。我们联合评估薄型内机、短风管、风口和检修开口，在保持暗藏效果的同时，考虑日后清洁、检查及拆装设备所需的条件。'],
    sections:[
      {
        id:'installation',title:['Concealed indoor unit installation in limited ceiling space','有限吊顶空间内的暗藏内机安装'],
        intro:['We measure the usable cavity rather than relying only on the overall ceiling depth. Beams, cables and other building services can restrict the space available for the unit and connections.','我们测量实际可用夹层，不只看吊顶总深度；梁、线缆和其他设施可能限制内机及接口空间。'],
        work:[
          {title:['Short supply ducts and filtered return air','短送风管与经过滤的回风'],text:['We coordinate the selected unit with the room grille, short duct route and intended return filter. Air paths and grille sizes are reviewed against the model’s airflow requirements, so ceiling space is not treated as an unrestricted return path.','我们协调机型、房间风口、短风管和指定回风滤网，并按机型风量要求核对气流路径及风口尺寸，不把吊顶夹层视作可任意利用的回风通道。']},
          {title:['Openings for installation and maintenance','安装与维护开口'],text:['We check how the indoor unit reaches its position and how the filter, pump and controls can be serviced. Required access is agreed before enclosure or finish work, with removal dimensions considered alongside routine inspection space.','我们确认内机搬入方式，以及滤网、水泵和控制的检修路径。封板或饰面施工前约定开口，同时考虑日常检查和整机拆装所需尺寸。']}
        ],benefit:['The concealed layout includes a practical route for later service work instead of depending on future ceiling demolition.','暗藏布局会纳入可用的后续检修路径，减少将来不得不拆改吊顶的情况。'],keywordIds:['E03']
      },
      {
        id:'repairs',title:['Ceiling water leaks, pump alarms and weak delivery','吊顶漏水、水泵报警与送风不足检修'],
        intro:['We establish where water or poor airflow originates before recommending work on the concealed unit. A wet ceiling alone does not confirm which connection or component has failed.','我们先定位水迹或风弱来源，再确定暗藏机组作业；单凭吊顶潮湿，不能确认具体故障接口或部件。'],
        work:[
          {title:['Drain tray, lift arrangement and insulation','接水盘、提升排水与保温'],text:['We inspect the tray, gravity drain or pump arrangement and accessible insulation. Trap and pump requirements are checked for the installed model, followed by a discharge test where access allows, with any concealed limitations explained.','我们检查接水盘、重力或提升排水配置和可达保温，按机型核对存水弯及水泵要求，在通道允许时测试排水，并说明隐蔽部位的核验限制。']},
          {title:['Fan noise and short-duct restrictions','风机异响与短风管受阻'],text:['We inspect the fan, duct connections and grilles and compare commanded operation with actual delivery. Leakage or air returning to the ceiling cavity is considered alongside fan and control faults, so the repair addresses the affected path.','我们检查风机、接头和格栅，对照控制请求与实际送风，将漏风、送风回到吊顶夹层等情况与风机控制故障一起评估，使维修对应受影响路径。']}
        ],benefit:['The repair scope makes clear which parts can be reached and whether opening or finish work is necessary.','维修范围会说明可达部件，以及是否需要开口或饰面作业。'],keywordIds:['E03']
      },
      {
        id:'maintenance',title:['Bulkhead unit servicing and drain access','暗藏内机保养与排水检修'],
        intro:['We agree the maintainable components and available access before the service. Concealment affects the time and protection needed even when the visible grille is small.','保养前我们会确认可维护部件和可用通道。可见风口虽小，暗藏结构仍会影响作业时间和室内保护安排。'],
        work:[
          {title:['Filter, coil and fan care','滤网、盘管与风机保养'],text:['We inspect and clean agreed accessible filters, coil and fan components. The return arrangement is checked so air passes through the intended filter. We record restrictions or deterioration that cannot be resolved within the cleaning scope.','我们检查并清洁约定可达的滤网、盘管及风机，核对回风是否经过指定滤网，并记录保养清洁范围内无法解决的限制或老化。']},
          {title:['Condensate and service-opening records','排水与检修口记录'],text:['We check accessible drain components and verify discharge after servicing. Locations and limitations of service openings are recorded, making future maintenance easier to plan and helping distinguish a drain repair from a full ceiling-access alteration.','保养后我们检查可达排水部件并确认排水，记录检修口位置和限制，方便安排后续维护，也便于区分排水维修与较大吊顶通道改造。']}
        ],benefit:['The service record relates to the hidden equipment, not just the visible grille and room finish.','保养记录对应吊顶内的设备，而不只反映可见风口和室内外观。'],keywordIds:['E03']
      },
      {
        id:'replacement',title:['Concealed indoor unit replacement and removal planning','暗藏室内机换新与拆装规划'],
        intro:['We confirm the replacement model, connected system and removal route before quoting. Similar casing dimensions alone do not establish compatibility with existing outdoor equipment or controls.','报价前我们核对替换机型、所连接系统和拆除路线。机壳大小接近，并不能单独证明兼容原室外机或控制。'],
        work:[
          {title:['Connections and enclosure fit','接口与吊顶结构适配'],text:['We review refrigerant or water connections as applicable to the installed system, electrical and controller compatibility, grilles and short ducts. The new unit’s servicing requirements are considered so an otherwise fitting replacement remains maintainable.','我们按实际系统核对冷媒或水路接口、电源和控制兼容性、格栅及短风管，同时考虑新内机的检修要求，使尺寸能装入的设备也能继续维护。']},
          {title:['Agreed opening and reinstatement work','约定开口与恢复作业'],text:['We explain how the old unit will be removed and the new one introduced, and identify any enclosure work or other trades. Following installation we check the agreed controls, airflow and drain response and document what remains concealed.','我们说明旧机拆出、新机搬入方式，列明吊顶结构作业或其他工种；安装后核对约定控制、风量与排水，并记录仍隐蔽的部位。']}
        ],benefit:['The changeover accounts for both installation-day access and future work on the new indoor unit.','换新会同时考虑施工当天的通道和新内机日后的检修。'],keywordIds:['E03']
      }
    ],
    quote:{title:['A concealed-system quote with access defined','明确检修条件的暗藏系统报价'],text:['We separate equipment work from any ceiling opening or finish reinstatement. Existing drawings can assist planning, while the usable cavity and connections still need verification.','我们将设备作业与吊顶开口或饰面恢复分开列明。现有图纸有助规划，但可用夹层及接口仍需核验。'],points:[['Cavity dimensions, structural obstacles and indoor unit removal route.','夹层尺寸、结构障碍与内机拆装路线。'],['Supply, filtered return, drain arrangement and controller compatibility.','送风、经过滤的回风、排水及控制兼容性。'],['Protection of occupied rooms and any agreed other-trade or finish work.','在用房间保护及约定的其他工种、饰面作业。']]},
    handover:{title:['Verified operation behind the finished ceiling','吊顶完成后的运行核验'],text:['We document the work and accessible checks, with service openings and any remaining concealed limits clearly described.','我们记录已完成作业和可达检查，清楚说明检修开口及仍存在的隐蔽限制。'],checks:[['Supply and return paths, filter access and agreed fan response.','送回风路径、滤网检修和约定风机响应。'],['Drain or pump discharge and accessible insulation.','排水或水泵排放及可达保温。'],['Compatible model details, opening locations and future removal needs.','兼容机型资料、开口位置和日后拆装条件。']]}
  },
  {
    equipmentId:'evaporative',
    heading:['Melbourne evaporative cooling services','墨尔本蒸发式冷风系统服务'],
    subtitle:['Rooftop evaporative cooler servicing, water-pump repairs, seasonal checks and replacement.','屋顶蒸发冷风机保养、水泵与供水故障维修、季节检查和设备更换。'],
    intro:['We service, repair and replace rooftop evaporative cooling equipment in Melbourne homes. We assess the cooling pads, water circuit, fan and duct delivery together. Evaporative cooling operates differently from refrigerated reverse-cycle air conditioning, so our investigation focuses on the installed cooler, outdoor conditions and how air moves through the served rooms.','我们为墨尔本住宅提供屋顶蒸发式冷风机保养、维修和换新，联合评估湿帘、水路、风机及风管送风。蒸发冷风与冷媒式冷暖空调的运行原理不同，因此我们会结合实际机组、室外条件和房间气流开展检查。'],
    sections:[
      {
        id:'installation',title:['Rooftop evaporative cooler installation and site connections','屋顶蒸发冷风机安装与现场连接'],
        intro:['We assess the roof position, mounting and duct connection before confirming equipment work. Access and roof condition are part of the proposed installation, not separate assumptions left until arrival.','确认设备作业前，我们评估屋顶位置、机座和风管接口，将进场及屋面状态纳入安装方案，而非留到到场时再处理。'],
        work:[
          {title:['Roof access, mounting and flashing','屋顶通道、机座与泛水'],text:['We review safe working access, support and accessible flashing condition, and identify any roof work that needs separate coordination. Dimensions and the existing opening are checked against the chosen model before lifting or removal arrangements are agreed.','我们核对作业通道、支撑和可达泛水状态，列明需另行协调的屋面作业；按所选机型确认尺寸及原开口，再约定搬运或拆除方式。']},
          {title:['Water, drain and air connections','供水、排水及风管连接'],text:['We check supply and discharge arrangements, duct suitability and the model’s control requirements. Air delivery is considered with the served rooms and available outlet paths, so the installation reflects the way evaporative cooling works in the home.','我们核对供排水、风管适用性和机型控制要求，并结合房间及可用排风路径考虑气流，使安装对应蒸发式冷风在住宅中的实际运行方式。']}
        ],benefit:['The agreed scope identifies equipment connections and any roof or building work that affects delivery.','约定范围会列明设备接口，以及影响交付的屋面和建筑作业。'],keywordIds:['E01','E02']
      },
      {
        id:'repairs',title:['Weak evaporative cooling, pump faults and water overflow','蒸发冷风降温弱、水泵故障与溢水维修'],
        intro:['We distinguish weak airflow from poor pad wetting and control problems. Outdoor humidity is also considered when assessing the cooling result, rather than assuming every comfort complaint means a failed pump.','我们区分风量不足、湿帘布水不良与控制问题，也将室外湿度纳入降温评估，不把所有体感问题都归为水泵损坏。'],
        work:[
          {title:['Water level, pump and distribution','水位、水泵与布水'],text:['We inspect the inlet valve, reservoir level, pump filter and distribution channels. Dry pad sections are traced through the water delivery path before parts are proposed, and the observed condition of pads and connected components is recorded.','我们检查进水阀、水箱水位、水泵滤网与布水通道，沿供水路径追查湿帘局部干燥，再提出配件建议，并记录湿帘及相关部件状态。']},
          {title:['Drain, fan and controller response','排水、风机与控制响应'],text:['Overflow is investigated through the installed drain valve or bleed arrangement. We also compare controller commands with fan and pump response, checking the accessible ducts and room air paths when weak delivery forms part of the complaint.','溢水会按设备配置检查排水阀或泄水装置；同时对照控制指令与风机、水泵响应。若报修包含送风弱，还会检查可达风管及房间气流路径。']}
        ],benefit:['The repair recommendation distinguishes water, air and control work, with the operating conditions clearly recorded.','维修建议会区分水路、风路和控制作业，并记录到场工况。'],keywordIds:['E02']
      },
      {
        id:'maintenance',title:['Cooling-pad servicing and seasonal start-up checks','湿帘保养与季节启用检查'],
        intro:['We set the service around the installed model and roof access. Seasonal start-up and shutdown items are included where applicable to the equipment and the agreed visit.','我们按已安装机型和屋顶通道制定保养范围，适用的季节启停项目按设备及本次约定纳入。'],
        work:[
          {title:['Pads, reservoir and serviceable water components','湿帘、水箱及可维护水路部件'],text:['We inspect pad condition, accessible reservoir surfaces, pump filter and water channels, then clean or replace the agreed items. Findings such as deterioration, scale or valve defects are distinguished from the routine cleaning already included.','我们检查湿帘、可达水箱表面、水泵滤网及水道，清洁或更换约定项目；老化、水垢及阀件缺陷会与已包含的例行清洁区分。']},
          {title:['Wet-pad delivery and fan operation','湿帘布水与风机运行'],text:['After the agreed work we review water reaching the pads, fan response and drainage. Model-specific seasonal settings and remaining defects are recorded so the next visit can be planned around actual condition and roof access rather than a generic checklist alone.','完成约定作业后，我们复核湿帘供水、风机响应和排水，记录机型相关季节设置及未解决缺陷，使下次维护依据实际状态和屋顶条件安排。']}
        ],benefit:['Maintenance records explain which water and airflow components were checked and which parts need later attention.','保养记录会说明已检查的供水、风路部件和日后仍需处理的项目。'],keywordIds:['E01']
      },
      {
        id:'replacement',title:['Old evaporative cooler replacement and retained ducts','旧蒸发冷风机换新与风管沿用评估'],
        intro:['We compare repair availability with the condition of the existing cooler and its roof connections. A replacement proposal identifies the components that can remain and the adaptations required for the new model.','我们结合配件供应、旧机及屋顶连接状态比较维修和换新，说明可保留部件及新机需要的接口调整。'],
        work:[
          {title:['Opening, base and connection compatibility','屋顶开口、机座与接口兼容性'],text:['We review the roof opening, mounting, flashing interface, water supply, discharge and duct connections. Where existing ducts are retained, their accessible condition and suitability are assessed rather than treating the old network as automatically adequate.','我们核对屋顶开口、机座、泛水接口、供排水和风管。拟沿用风管时会评估可达状态及适用性，不预设旧管网必然满足新机要求。']},
          {title:['Removal and commissioning arrangements','拆除与调试安排'],text:['We agree access, lifting or handling requirements and any separate roof work before the changeover. Applicable water, drain, fan and controller checks follow installation, with retained parts and outstanding work described in the handover.','换机前约定通道、搬运及需另行安排的屋面作业；安装后完成适用供水、排水、风机和控制检查，交付时说明沿用部件与后续事项。']}
        ],benefit:['The changeover scope covers the cooler and its roof interfaces, helping avoid unplanned connection work during installation.','换新范围同时覆盖机组和屋顶接口，有助于减少施工过程中临时增加连接作业。'],keywordIds:['E01','E02']
      }
    ],
    quote:{title:['Evaporative cooler repair, service and changeover quotes','蒸发冷风机维修、保养与换新报价'],text:['We identify the model, roof access and relevant water and airflow work before confirming the scope. Parts, roof interfaces and work by other trades are made clear where they affect the proposal.','我们核对机型、屋顶通道及相关水路风路作业后确认范围。影响方案的配件、屋面接口和其他工种作业会列明。'],points:[['Roof access, mounting, opening and accessible flashing condition.','屋顶通道、固定、开口及可达泛水状态。'],['Pads, pump, inlet and drain arrangement and controller response.','湿帘、水泵、进排水配置与控制响应。'],['Duct suitability, retained connections and any separate roof works.','风管适用性、沿用接口及另行安排的屋面作业。']]},
    handover:{title:['Water and airflow checks recorded together','联合记录供水与送风检查'],text:['We document the service, repair or replacement and the conditions under which operation was checked. Remaining parts or seasonal items outside the agreed scope are identified.','我们记录保养、维修或换新作业及核验运行时的条件，并列明未纳入约定范围的配件或季节项目。'],checks:[['Water distribution to the pads and applicable drain operation.','湿帘布水及适用的排水运行。'],['Fan and controller response and the accessible delivery path.','风机、控制响应及可达送风路径。'],['Changed components, retained roof connections and follow-up work.','更新部件、沿用屋顶接口及后续作业。']]}
  }
];
