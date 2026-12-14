import type { Text } from './content.ts';
import type { RegionGuide, RegionScenario } from './service-area-guide-types.ts';
import { equipmentDetailPath } from './service-destinations.ts';

const scenarios: readonly RegionScenario[] = [
  {
    title:['Apartments and shared buildings','公寓与共用楼宇'],
    setting:['A concealed indoor unit, balcony outdoor unit or shared central system can make a room-level fault part of a wider building question. Access may involve a ceiling hatch, common area or goods lift.','暗藏室内机、阳台室外机或共用中央系统，都会影响公寓内故障的检查范围。检修还可能涉及吊顶开口、公共区域或货梯。'],
    approach:['We identify the equipment serving the apartment and ask the site contact to confirm the agreed scope and permissions. We then check airflow, controls and drainage alongside the available service access, and explain any dependency on building-managed equipment.','我们先核对公寓使用的设备，并与现场联系人确认所需许可，再结合检修通道检查送风、控制和排水。若涉及楼宇统一管理的设备，我们会说明需要管理方配合哪些工作。'],
    image:'residential-scene',
    alt:['Wall-mounted split air conditioner in a furnished residential living room','住宅客厅内的壁挂式分体空调'],
    links:[
      {label:['Residential air conditioning services','住宅空调服务'],path:'/services/residential-hvac/'},
      {label:['Ducted system assessment','风管空调评估'],path:equipmentDetailPath('ducted')}
    ]
  },
  {
    title:['Offices and multi-tenant buildings','办公楼与多租户空间'],
    setting:['One zone may be uncomfortable while neighbouring tenancies operate normally. VRF groups, fan coil units and building controls need to be understood in relation to the areas they serve.','相邻租户空间可能运行正常，只有某个分区温度异常。排查 VRF 多联机、风机盘管或楼控系统时，需要先理清设备与服务区域的对应关系。'],
    approach:['We compare the affected zones, controller settings and equipment response before defining the repair. For fit-outs or maintenance, we review ceiling access, tenant boundaries and any shared-system isolation with the building contact.','我们对比受影响分区、控制设定和设备响应，再确定检修范围。办公室装修或计划维保时，我们会与楼宇联系人核对吊顶检修条件、租户边界及共用系统的隔离安排。'],
    image:'commercial-scene',
    alt:['Ceiling cassette air conditioner in a glazed office space','玻璃围合办公空间内的天花吸顶式空调'],
    links:[
      {label:['Commercial HVAC services','商业暖通服务'],path:'/services/commercial-hvac/'},
      {label:['VRF system diagnosis','VRF 多联机诊断'],path:equipmentDetailPath('vrf')}
    ]
  },
  {
    title:['Shops, hotels and hospitality','商铺、酒店与餐饮场所'],
    setting:['Guest areas, occupied rooms and trading floors can have different operating hours and cooling loads. A cassette leak or weak air delivery also needs a practical plan to protect finishes and keep access clear.','客区、在住房间与营业区域的使用时间和冷暖负荷各不相同。吸顶机滴水或送风不足时，检修也需要兼顾饰面保护与人员通行。'],
    approach:['We agree the affected areas and service window, then check the relevant filters, coils, fans, drains and controls. Comfort air conditioning is scoped clearly; any ventilation or kitchen-exhaust work is confirmed separately.','我们先确认受影响区域及服务时段，再检查相关滤网、盘管、风机、排水和控制。舒适性空调的服务范围会单独写明；涉及通风或厨房排烟的工作，需另行确认。'],
    image:'hvac-cassette',
    alt:['Four-way cassette air conditioner installed in a commercial ceiling','商业空间吊顶中的四面出风吸顶式空调'],
    links:[
      {label:['Ceiling cassette services','吸顶式空调服务'],path:equipmentDetailPath('cassette')},
      {label:['Planned HVAC maintenance','暖通计划维保'],path:'/services/maintenance/'}
    ]
  }
];

const systemNotes: readonly {id:string; symptoms:Text; scope:Text}[] = [
  {id:'cassette',symptoms:['Indoor dripping, weak delivery or a drain-pump alarm.','室内滴水、送风弱或排水泵报警。'],scope:['We trace the tray, pump and drain route and check airflow, with ceiling access and protection agreed before opening the unit.','我们追查接水盘、水泵和排水路径，并核对风量；拆检前先确认吊顶通道及现场保护。']},
  {id:'ducted',symptoms:['Uneven room temperatures, weak zones or a noisy return-air path.','房间温差大、某分区风量弱或回风噪音明显。'],scope:['We assess supply and return paths, filters, dampers and controller commands before proposing adjustments or a changeover.','我们检查送回风路径、滤网、风阀与控制指令，再提出调校或换机建议。']},
  {id:'vrf',symptoms:['A group alarm, several indoor units affected or inconsistent zone response.','群组报警、多台内机异常或分区响应不一致。'],scope:['We relate alarm history and unit addressing to actual equipment operation, distinguishing a local indoor-unit fault from a shared-system issue.','我们把报警记录、内机地址与设备实际运行对应起来，区分局部内机故障与共用系统问题。']},
  {id:'fcu',symptoms:['Poor temperature control, fan noise, water marks or a valve that does not respond.','温度控制异常、风机噪音、水迹或阀门不响应。'],scope:['We check the fan, filter, coil, condensate drain and relevant valve controls, coordinating any water-side isolation with the building team.','我们检查风机、滤网、盘管、冷凝水排水及相关阀门控制；需要隔离水路时，与楼宇团队协调。']},
  {id:'bms',symptoms:['Recurring alarms, unreliable readings or equipment that does not follow the schedule.','反复报警、读数异常或设备未按时段运行。'],scope:['We compare the control request, sensor feedback and physical response. Any agreed setting changes are recorded and checked with the relevant equipment.','我们核对控制请求、传感器反馈和设备实际响应；约定的设定调整会记录，并结合设备运行复核。']}
];

const visitSteps: readonly {title:Text; copy:Text}[] = [
  {title:['Share the equipment and symptoms','提供设备与故障资料'],copy:['Send the address, affected rooms or tenancies, equipment or controller photos and any error code. Let us know when the issue occurs and what changed recently.','请提供地址、受影响房间或租户、设备或控制器照片及故障代码，并说明异常出现的时间和近期变动。']},
  {title:['Agree which equipment we will inspect','确认要检查的设备和现场配合'],copy:['Identify the site contact and the equipment owner or manager. We clarify which equipment is included and what approvals or building-team support are needed.','明确现场联系人及设备的业主或管理方。我们核对纳入检查的设备，以及所需许可和楼宇团队配合事项。']},
  {title:['Agree access and any shutdown','协调检修通道与停机安排'],copy:['Confirm induction, loading or parking arrangements, lifts, ceiling openings and available working hours. For shared equipment, agree the affected zones and isolation window first.','核对入场流程、装卸或停车、货梯、吊顶开口及可作业时间。涉及共用设备时，先约定受影响分区与隔离时段。']},
  {title:['Agree operating checks and handover','商定完工检查和记录'],copy:['Before work starts, we agree the operating conditions the site can provide, the checks to be made after completion and the records to be handed over. We also clarify how unresolved items and conditions requiring further observation will be documented.','开工前，我们会商定试机条件、完工后检查哪些项目，以及提供哪些记录。暂时无法确认的问题和仍需观察的运行情况，也会在记录中说明。']}
];

const operationalQuestions: readonly {question:Text; answer:Text}[] = [
  {question:['Can I arrange a visit for an apartment or leased tenancy?','公寓住户或租户可以安排上门吗？'],answer:['You can contact us with the symptoms and address. Before work is agreed, we ask you to confirm who can authorise the visit and which equipment is privately managed or shared. Building-managed plant may require coordination with the owners corporation, landlord or facility team.','您可以先提供地址和故障现象。确认工作前，需要核对有权安排检修的联系人，并区分自有设备和共用设备。楼宇统一管理的机组可能需要业主委员会、出租方或设施团队参与协调。']},
  {question:['What if I cannot find the model or asset number?','找不到机型或资产编号怎么办？'],answer:['A clear photo of the indoor unit, controller and any visible label is a useful start. Tell us where the equipment is located and which areas are affected. The building manager may have an equipment register or drawings; please do not enter restricted plant areas to obtain them.','可以先提供室内机、控制器及可见标签的清晰照片，并说明设备位置和受影响区域。楼宇管理方可能持有设备台账或图纸；无需为寻找编号进入受限机房。']},
  {question:['Will a repair affect other floors or tenants?','维修会影响其他楼层或租户吗？'],answer:['That depends on the equipment and isolation points. We first identify the connected units, water circuits or controlled zones. If a shared shutdown is needed, the affected areas and authorised isolation arrangements must be agreed with the site contact before work starts.','这取决于设备连接方式和隔离位置。我们先核对关联内机、水路或控制分区。若需要共用系统停机，须在开工前与现场联系人确认受影响区域及获准的隔离安排。']},
  {question:['Can work be planned around business or guest hours?','能否配合营业或住客使用时间安排？'],answer:['Tell us the hours that matter to the site and any restrictions on noise, loading or ceiling access. We discuss a suitable service window and whether the work can be staged. Availability and any additional arrangements are confirmed when the scope is agreed.','请说明重要使用时段，以及噪音、装卸或吊顶检修限制。我们会讨论合适的服务窗口及分阶段作业的可能性；具体可安排时间和额外事项在确认范围时约定。']},
  {question:['What should we confirm before approving a quotation?','确认报价前应核对哪些内容？'],answer:['Check the included equipment, diagnostic or repair scope, access assumptions, parts and any exclusions. For concealed or shared systems, also confirm responsibility for opening and reinstatement, isolation support and the operating checks or records included at handover.','请核对纳入服务的设备、诊断或维修范围、进场假设、配件及排除项。暗藏或共用系统还应确认开口与饰面恢复、隔离配合，以及交付时包含的运行复查或记录。']}
];

export const innerGuide: RegionGuide = {
  scenarioHeading:['Plan the work around the property','围绕物业的实际使用安排服务'],
  scenarioIntro:['Apartments, offices and hospitality spaces can share equipment while needing different service arrangements. The following situations show how access and operating requirements shape the work.','公寓、办公楼与餐饮住宿场所可能共用设备，却有不同的检修安排。以下情景说明进场条件和使用需求如何影响工作范围。'],
  systemsHeading:['Start with the equipment serving your space','从服务您所在空间的设备入手'],
  systemsIntro:['A similar symptom can have a different cause in a cassette, a shared VRF group or a water-side terminal. These service pages explain the equipment-specific scope.','同样的异常，在吸顶机、共用 VRF 系统或水系统末端中可能有不同原因。下面的设备页面说明我们怎样检查和处理这些问题。'],
  planHeading:['Four things to agree before work starts','开工前先确认四件事'],
  planIntro:['In occupied buildings, we plan the visit around the people using the space. Early information helps us work out which equipment we can inspect and who needs to be involved.','在仍有人使用的楼宇里，我们会配合现场使用安排上门。提前了解情况，有助于确定哪些设备可以检查，以及需要哪些人员配合。'],
  coverageIntro:['Select your suburb to include it in the enquiry. We confirm the address, equipment and building access before agreeing the visit.','选择所在郊区，可将地区信息带入咨询。确认上门前，我们会核对具体地址、设备与楼宇进场条件。'],
  readingHeading:['Understand the system before deciding the work','了解系统问题，再安排服务'],
  readingIntro:['Read our explanations of fit-out planning, VRF fault diagnosis and planned maintenance for occupied commercial buildings.','通过装修配套规划、VRF 故障诊断和商业计划维保文章，了解在用楼宇的技术判断。'],
  faqHeading:['Questions about inner-city service visits','内城区上门服务常见问题'],
  faqIntro:['Practical points to clarify with the person arranging access, authorising work or managing the building.','与负责进场、授权工作或管理楼宇的联系人，可以提前确认以下事项。'],
  enquiryHeading:['Share the address, equipment and symptoms','提供地址、设备与故障现象'],
  enquiryIntro:['Tell us the suburb, affected areas and any access requirements. Your enquiry will include inner Melbourne so we can discuss the relevant site and service scope.','请说明所在郊区、受影响区域和进场要求。咨询中会带入内城区信息，便于我们沟通具体现场及服务范围。'],
  enquiryLabel:['Enquire about inner Melbourne','咨询内城区服务'],
  scenarios,
  systems:systemNotes,
  steps:visitSteps,
  questions:operationalQuestions,
  readingSlugs:['office-fitout-hvac-planning','vrf-fault','ppm'],
  keywordIds:['C06','C08','C09','C12','C13','C26','C29','C32','R23','R24']
};
