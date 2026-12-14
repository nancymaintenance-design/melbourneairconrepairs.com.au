import type { RegionGuide } from './service-area-guide-types.ts';
import { equipmentDetailPath } from './service-destinations.ts';

export const southGuide: RegionGuide = {
  scenarioHeading:['Replacement and servicing in spaces already in use','在现有使用空间中安排换机与保养'],
  scenarioIntro:['A balcony position, a concealed pipe route or a shop’s opening hours can shape the work as much as the equipment model. These examples explain what needs checking; they are not completed project case studies.','阳台机位、暗藏配管或商铺营业时间，都会影响工作范围。以下常见情景用于说明应检查的条件，并非已完成项目案例。'],
  systemsHeading:['Check the unit, connections and drainage together','联合检查机组、连接与排水'],
  systemsIntro:['A service visit, a targeted repair and a replacement are different scopes. We use the symptoms and condition of the installed system to establish which work is relevant.','日常保养、针对性维修与设备更换是不同工作范围。我们依据异常现象和现有系统状态，确定适合开展的工作。'],
  planHeading:['Resolve the replacement and service details early','提前理清换机与保养条件'],
  planIntro:['Photos and a description of the existing route help us identify the questions a site assessment needs to answer. The proposal should explain access, retained connections and the checks agreed after work.','照片及原有管线路径说明，有助于明确现场评估要解决的问题。方案应说明进场方式、可保留连接及工作完成后约定的检查。'],
  coverageIntro:['Choose your suburb to carry it into the enquiry, and add the address and unit location. We will confirm the actual property, equipment and access arrangements rather than assume a particular system for the area.','选择所在郊区可将其带入咨询，请再补充地址与机组位置。我们会确认实际物业、设备及进场安排，不按地区预设某种系统。'],
  readingHeading:['Understand the difference between service, repair and replacement','了解保养、维修与换新的区别'],
  readingIntro:['These articles discuss a repair-or-replace assessment, the scope beyond filter cleaning and the checks needed when a ceiling cassette leaks.','以下文章说明修换评估、滤网清理之外的保养范围，以及吸顶机滴水时需要进行的检查。'],
  faqHeading:['Questions about balconies, old pipes and cleaning','阳台机位、旧管与清洗常见问题'],
  faqIntro:['Existing connections can be useful, but they do not establish compatibility or explain every fault. Confirm the scope before deciding on a clean, a part replacement or a new unit.','既有连接可能具备利用价值，但不能直接证明兼容性，也不能解释全部故障。决定清洗、更换部件或换机前，应先明确检查范围。'],
  enquiryHeading:['Show us the existing unit and its connections','让我们了解原机与连接条件'],
  enquiryIntro:['Include the suburb, equipment photos, fault symptoms and the outdoor-unit position. For a shop or hotel, also tell us the areas in use and any limits on service times.','请提供郊区、设备照片、异常现象及室外机位置。商铺或酒店还请说明在用区域及服务时段限制。'],
  enquiryLabel:['Discuss a southern-suburbs visit','咨询南区上门服务'],
  scenarios:[
    {
      title:['Apartment balcony changeovers','公寓阳台机位拆旧换新'],
      setting:['A new outdoor unit must fit more than the old unit’s footprint. Available clearances, balcony access, mounting points and the route for removing equipment all need to be understood.','新室外机不能只看是否放得进旧机占地。周围间距、阳台通道、固定位置及旧机移出路径，都需要先确认。'],
      approach:['We assess the indoor–outdoor pairing and existing pipe and electrical connections alongside the physical position. Any building permissions, common-area access or special handling are clarified with the arranging contact before the work is agreed.','我们同时评估内外机配对、原有冷媒管及电源连接和实际机位。所需楼宇许可、公共区域通行或特殊搬运，需在确认工作前与安排检修的联系人说明。'],
      image:'hvac-wall-split',alt:['Wall-mounted indoor split-system air conditioner in a living room','客厅内的壁挂式分体空调室内机'],
      links:[{label:['Split-system replacement assessment','分体空调更换评估'],path:equipmentDetailPath('wall-split')},{label:['Equipment replacement options','设备换新方案'],path:'/services/replacement/'}]
    },
    {
      title:['Existing pipe routes and concealed drains','既有配管与暗藏排水'],
      setting:['Water marks, deteriorated insulation or an old drain connection can be hidden behind finishes. A replacement quote needs to distinguish an accessible connection from a route that cannot yet be inspected.','水迹、老化保温或旧排水接头可能藏在饰面后。换机报价应区分可检查的连接，与暂时无法检查的暗藏路径。'],
      approach:['We trace visible pipe and drainage sections, review the outlet and identify what needs further access. If concealed work is proposed, opening, protection and reinstatement are agreed as part of the scope; retaining old pipes is conditional on suitability for the replacement.','我们追查可见的配管与排水段、核对排水出口，并说明哪些位置需要进一步打开检查。涉及暗藏施工时，开口、保护与恢复须纳入约定范围；旧管是否保留，取决于对新设备的适用性。'],
      image:'hvac-ducted',alt:['Linear air outlet and return-air grille in a residential ceiling','住宅吊顶上的线形送风口和回风格栅'],
      links:[{label:['Ducted system service and changeovers','风管系统保养与换新'],path:equipmentDetailPath('ducted')},{label:['Drainage and fault diagnosis','排水与故障诊断'],path:'/services/repairs/'}]
    },
    {
      title:['Shop and hospitality cleaning or repairs','商铺与餐饮住宿场所清洗或检修'],
      setting:['Dust on a filter, weak airflow, a drain-pump alarm and a unit that does not cool are not the same service request. The inspection also needs a practical way to protect stock, fittings and occupied areas.','滤网积尘、风量弱、排水泵报警和不制冷，并不是同一种服务需求。检查还需要兼顾商品、设施及在用区域的保护。'],
      approach:['We define whether the initial visit is routine maintenance or diagnosis of a reported fault. Access to the cassette panel, coil and drain is reviewed against trading or guest hours. Any parts or additional repairs are scoped from the findings, not treated as automatically included in cleaning.','我们先明确初次上门是例行维保，还是针对已报告故障的诊断，并结合营业或住客使用时间核对吸顶机面板、盘管与排水的检修条件。配件及额外维修按检查结果确定，不默认包含在清洗中。'],
      image:'hvac-cassette',alt:['Four-way ceiling cassette air conditioner in a commercial interior','商业室内空间的四面出风吸顶式空调'],
      links:[{label:['Cassette cleaning and fault service','吸顶机清洗与故障服务'],path:equipmentDetailPath('cassette')},{label:['Routine maintenance scope','例行维保范围'],path:'/services/maintenance/'}]
    }
  ],
  systems:[
    {id:'wall-split',symptoms:['Indoor dripping, persistent noise, lost cooling or an ageing unit considered for replacement.','室内滴水、持续噪音、不制冷，或旧机准备更换。'],scope:['We check airflow and the relevant drain, mounting or operating fault before choosing the repair scope. For replacement, the existing pipe condition, electrical connection and outdoor clearances are reviewed against the new equipment.','我们先检查风量及相关排水、固定或运行故障，再确定维修。换机时按新设备要求评估旧管状态、电源连接及室外机间距。']},
    {id:'ducted',symptoms:['A concealed unit leaks, a zone is weak or an old system needs a changeover.','暗藏机组漏水、分区风弱，或旧系统需要换新。'],scope:['We assess return-air access, duct and drain condition and the path for removing the indoor unit. Retaining existing ducts or zoning is a documented assessment, not a blanket part of every changeover.','我们评估回风检修、风管与排水状态，以及内机拆出路径。保留原风管或分区控制需明确评估，不能作为所有换机项目的默认做法。']},
    {id:'cassette',symptoms:['Visible dirt, weak four-way delivery, ceiling water marks or a controller alarm.','可见积尘、四面送风弱、吊顶水迹或控制器报警。'],scope:['Cleaning can address accessible filter, coil or pan contamination within the agreed service. A failed pump, damaged tray or operating fault needs a repair assessment, with ceiling access and protection considered separately.','清洗可按约定范围处理可达滤网、盘管或接水盘的积污。水泵失效、接水盘损坏或运行故障需要维修评估，并另行考虑吊顶检修及保护。']}
  ],
  steps:[
    {title:['Document the existing position and fault','记录原机位置与异常'],copy:['Send model and installation photos, the balcony or outdoor position and any visible drain outlet. Explain whether you need routine service, fault diagnosis or a quotation to replace the unit.','请提供机型和安装照片、阳台或室外机位置，以及可见排水出口，并说明需要日常保养、故障诊断还是换机报价。']},
    {title:['Review which connections can remain','核对可保留的连接'],copy:['We identify the pipe route, drainage, mounting and supply connections that can be assessed, and flag concealed sections or compatibility questions requiring a site visit.','我们说明哪些配管、排水、固定和电源连接可评估，并标明需要上门查看的暗藏段或兼容性问题。']},
    {title:['Agree handling, protection and working hours','约定搬运、保护与作业时段'],copy:['Confirm permission for any common-area access, the removal route and protection of finished or occupied spaces. For tenancies, agree when panels can be opened and equipment stopped.','确认涉及公共区域的通行许可、旧机搬出路径，以及饰面和在用空间的保护。租户场所还需约定可拆开面板和停机的时段。']},
    {title:['Set the agreed completion checks','明确完成后的检查内容'],copy:['Before work begins, agree the drainage and operating checks relevant to the service or replacement, using the conditions available at the property. Record concealed sections not verified and any recommended follow-up.','开始工作前，按物业可提供的工况，约定与保养或换机相关的排水和运行检查，并记录未核验的暗藏部分及建议的后续事项。']}
  ],
  questions:[
    {question:['Can the old refrigerant pipes be reused for a replacement?','换机时可以继续使用旧冷媒管吗？'],answer:['Only after checking the replacement requirements and the existing pipe size, condition, insulation and accessible connections. Compatibility with the refrigerant and equipment also matters. A route that is concealed may need further investigation before reuse can be agreed.','需先核对新机要求，以及旧管尺寸、状态、保温和可达接头，还要确认冷媒与设备兼容性。暗藏路径可能需要进一步检查，才能约定是否保留。']},
    {question:['Will a larger outdoor unit fit in the current balcony position?','更大的室外机能直接放在原阳台机位吗？'],answer:['The physical footprint is only one check. The required clearances, airflow, fixing, service access and handling route must also suit the proposed unit. Any building requirements for that location need to be confirmed by the arranging contact.','占地尺寸只是其中一项。所需间距、通风、固定、检修及搬运路径都应适合新机，相关机位的楼宇要求也需由安排检修的联系人确认。']},
    {question:['Does a dirty or leaking air conditioner just need cleaning?','空调脏污或漏水，只做清洗就可以吗？'],answer:['A cleaning scope can address contamination that is accessible and serviceable. Water may also come from a drain restriction, failed pump, cracked tray or icing. We identify the source before deciding whether cleaning alone is appropriate.','清洗可处理可达且适合清洁部位的积污。但水迹也可能来自排水受阻、水泵失效、接水盘开裂或结冰，需要先辨明来源，再判断仅清洗是否合适。']},
    {question:['Can only the indoor cassette be replaced?','吸顶机可以只换室内机吗？'],answer:['That depends on the approved indoor–outdoor pairing, refrigerant, controls and ceiling opening. We identify both sides of the existing system and review the available replacement before proposing an indoor-only change.','需视允许的内外机配对、冷媒、控制及吊顶开口判断。提出只换内机的方案前，我们会识别原系统两端，并核对可用的替换设备。']},
    {question:['Can cleaning be arranged while a shop or hotel remains in use?','商铺或酒店使用期间能安排清洗吗？'],answer:['We discuss the affected areas, panel access, protection and any need to stop the equipment. Work may need a separate window or staged access; the plan is agreed with the site contact rather than assumed from normal opening hours.','需要讨论受影响区域、面板通道、现场保护及设备是否必须停机。工作可能需要单独时段或分阶段进场，安排应与现场联系人约定，不能仅按正常营业时间推断。']}
  ],
  readingSlugs:['repair-replace','split-system-service-checklist','cassette-leak'],
  keywordIds:['R03','R04','R05','R08','R09','R12','R25','C13','C14','C15']
};
