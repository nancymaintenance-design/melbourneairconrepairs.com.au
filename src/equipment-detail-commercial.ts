import type { Text } from './content.ts';
import type { EquipmentDetailContent } from './equipment-detail-types.ts';
import type { ServiceSection, ServiceWork } from './service-content-types.ts';
import { commercialServiceContent } from './service-content-commercial.ts';
import { generalServiceContent } from './service-content-general.ts';

type Chapter = {
  id: string;
  title: Text;
  intro: Text;
  extra: ServiceWork;
  benefit: Text;
};

// Retain reviewed technical paragraphs while giving each system its own complete page.
function chapters(system: string, additions: readonly Chapter[]): ServiceSection[] {
  const original = system === 'bms'
    ? generalServiceContent.find(page=>page.slug==='optimisation')?.sections.find(section=>section.id==='bms')
    : commercialServiceContent.sections.find(section=>section.id===system);
  if (!original || original.work.length !== additions.length) throw new Error('Missing commercial service source: '+system);
  return additions.map((addition,index)=>({
    id:addition.id, title:addition.title, intro:addition.intro,
    work:[original.work[index],addition.extra], benefit:addition.benefit,
    keywordIds:index===0 ? original.keywordIds : []
  }));
}

export const commercialEquipmentDetails: readonly EquipmentDetailContent[] = [
  {
    equipmentId:'cassette',
    heading:['Ceiling cassette air conditioning services in Melbourne','墨尔本天花吸顶式空调服务'],
    subtitle:['We install and service shop and office cassettes, diagnose cooling and drain faults, and verify operation after repairs.','我们为商铺与办公室安装、检修和保养吸顶机，定位制冷及排水故障，并在完工后复核运行。'],
    intro:[
      'We install, repair, maintain and replace ceiling cassette air conditioners in occupied Melbourne shops, offices and hospitality spaces. Our professional air conditioning team considers the ceiling, the people below it and the outdoor equipment together. We define the access and protection needed before opening the unit, then check the completed work under the conditions available on site.',
      '我们为墨尔本在用商铺、办公室和餐饮场所提供天花吸顶式空调安装、维修、保养与换新。专业空调团队会把吊顶空间、下方使用区域及室外设备一起考虑，拆检前明确进场与现场保护，完工后在现场可用工况下核验结果。'
    ],
    sections:chapters('cassette',[
      {
        id:'installation', title:['Cassette installation and ceiling coordination','吸顶机安装与吊顶施工协调'],
        intro:['We plan the cassette location around the room layout, ceiling fittings and a workable route to the outdoor unit. The installation also needs a practical way to reach the filter, pump and electrical compartment later.','我们结合房间布局、吊顶设施及室外机配管条件确定机位，并把后续滤网、水泵和电气部件的检修通道纳入安装安排。'],
        extra:{title:['Protection above occupied areas','使用区域上方的现场保护'],text:['We agree how desks, counters or stock will be protected and when ceiling work can proceed. Where the ceiling or support requires another trade, we identify that interface in the proposal so the air conditioner is not fitted around an unresolved building detail.','我们提前确认桌面、柜台或货品的保护方式和吊顶作业时段。支撑或吊顶需其他工种处理时，会在方案中明确接口，避免设备安装后才发现建筑配套尚未落实。']},
        benefit:['An agreed ceiling and access scope helps avoid later opening-up work simply to reach a drain pump or remove a service panel.','提前明确吊顶与检修条件，有助于减少日后仅为拆取水泵或面板而重复开拆的工作。']
      },
      {
        id:'repairs', title:['Cassette cooling faults and ceiling water leaks','吸顶机不制冷与天花滴水维修'],
        intro:['We trace the moisture source and compare the cassette’s cooling and drainage operation before proposing a pump, controller or refrigeration repair. The findings define the equipment work and any separate ceiling repairs.','我们追查水源，对照吸顶机的制冷与排水表现，再提出水泵、控制或制冷回路的维修范围，并区分设备工作与另行处理的吊顶修复。'],
        extra:{title:['Repair checks before ceiling reinstatement','吊顶恢复前的维修复核'],text:['After the identified fault is addressed, we repeat the relevant operating and drainage checks rather than relying on the disappearance of an alarm. We tell the site manager which checks were completed and whether a different load or further observation is needed before finishes are reinstated.','处理已确认故障后，我们复测相关运行和排水项目，并以实际结果核验维修。我们会向现场负责人说明完成了哪些检查，以及吊顶饰面恢复前是否还需其他负荷条件或继续观察。']},
        benefit:['The operator receives a clearer account of the water source, the repaired component and any separate ceiling or insulation work.','运营方可以清楚了解水源、已维修的部件，以及是否还有独立的吊顶或保温工作。']
      },
      {
        id:'maintenance', title:['Cassette maintenance and compatible replacement','吸顶机计划保养与兼容换新'],
        intro:['We tailor servicing to the cassette’s condition and use. Replacement is considered alongside the ceiling opening, outdoor unit and controller so that a new indoor unit is not assumed to be interchangeable with the old one.','保养范围结合吸顶机状态及使用环境确定。换新同时考虑吊顶开口、室外机和控制器，并核对新旧内机是否属于厂商允许的组合。'],
        extra:{title:['Maintenance access after a changeover','换新后的维护条件'],text:['Where we change equipment or drainage, we verify that the service panel and removable parts remain accessible. We record the installed combination and explain what routine servicing can cover, helping the property plan visits without reopening newly finished ceiling areas unnecessarily.','涉及设备或排水改动时，我们复核检修面板和可拆部件是否仍可接近，记录实际安装组合并说明后续保养范围，方便物业安排维护，减少不必要地开拆新吊顶。']},
        benefit:['Service records and usable access make future visits easier to scope and help prevent the same drainage problem being treated repeatedly without a clear history.','维护记录和可用检修通道便于后续报价，也有助于避免缺少历史资料时反复处理同一排水问题。']
      }
    ]),
    quote:{title:['Cassette service scope and quotation','吸顶机服务范围与报价'],text:['Our quotation distinguishes the cassette work from ceiling, access or outdoor-unit work and identifies any conditions still to be confirmed. We plan visits around the affected trading area where practical.','报价区分吸顶机本体、吊顶配套、进场及室外机工作，并注明仍需确认的条件；现场可行时配合受影响营业区域安排作业。'],points:[['Indoor and outdoor model combination, ceiling opening and reachable service parts','内外机型号组合、吊顶开口和可达检修部件'],['Drain pump, pipework or insulation work supported by the diagnosis','根据诊断确定的排水泵、管路或保温工作'],['Protection, access arrangements and applicable commissioning checks','现场保护、进场安排和适用调试项目']]},
    handover:{title:['Cassette testing and maintenance handover','吸顶机测试与维护交接'],text:['We record the work completed and explain any follow-up that depends on trading conditions, load or further moisture observation.','我们记录完成内容，并说明依赖营业工况、负荷或继续观察水迹的后续事项。'],checks:[['Cooling or heating operation, fan response and applicable alarms','核验冷暖运行、风机响应及相关报警'],['Drainage operation and the components affected by the repair','核验排水运行和本次维修涉及的部件'],['Installed model details, access points and ongoing service scope','记录机型、检修位置和后续保养范围']]}
  },
  {
    equipmentId:'vrf',
    heading:['VRF and VRV air conditioning services in Melbourne','墨尔本 VRF／VRV 多联机空调服务'],
    subtitle:['We plan commercial VRF installations, diagnose branch and communication faults, and verify compatible replacements across the connected zones.','我们规划商用多联机安装，定位支路及通讯故障，并在兼容换新后核验所连接分区的运行。'],
    intro:['We work on VRF and VRV air conditioning serving multiple rooms, floors or tenancies. Our professional air conditioning team separates local indoor-unit problems from faults in shared outdoor equipment, refrigerant branches and control networks. We agree the affected areas and the testing window with the building team before making changes that could interrupt other users.','我们为服务多个房间、楼层或租户区域的 VRF／VRV 多联机提供检修与安装服务。专业空调团队会区分单台内机问题与共用室外设备、冷媒支路、控制网络故障，调整前与设施团队明确受影响区域及测试窗口，兼顾其他使用者。'],
    sections:chapters('vrf',[
      {
        id:'installation',title:['VRF installation and tenancy control planning','VRF 安装与租户控制分组'],
        intro:['A multi-zone design needs to reflect how the spaces are occupied, not only the number of indoor units. We define which areas share equipment and how that affects operating modes, schedules and later access.','多区域方案需要结合实际使用方式。我们明确各区域共用哪些设备，以及这种组合对运行模式、时间表和日后维护的影响。'],
        extra:{title:['Future changes and service access','后续改造与检修条件'],text:['We identify serviceable branch components, accessible joints and controller locations as part of the installation scope. Where a tenancy may be subdivided later, we discuss the limits of the proposed grouping and document the agreed arrangement rather than implying that every future indoor unit can be added without review.','安装范围中会明确支路部件、可检修连接和控制器的位置。如租户未来可能分隔空间，我们会说明现有分组的限制并记录约定布置，后续增加内机仍需核对系统条件。']},
        benefit:['A documented grouping helps the property understand shared responsibilities and limits avoidable disruption during later fit-outs.','分组记录有助于物业理解共用设备责任，并在后续装修时减少可避免的停机影响。']
      },
      {
        id:'repairs',title:['VRF alarms, communications and branch repairs','VRF 报警、通讯与支路维修'],
        intro:['We map the affected rooms and shared equipment to establish the fault boundary. This gives the building team a defined repair scope before a local component or common system is changed.','我们对应受影响房间与共用设备，确定故障边界，再向设施团队说明局部部件或共用系统的维修范围。'],
        extra:{title:['Evidence for the repair recommendation','维修建议的检查依据'],text:['We compare alarm timing and the response of affected and unaffected units under the available conditions. If a fault is intermittent, we distinguish confirmed findings from items needing further monitoring, so the proposed repair is not presented as proven solely because a controller has been reset.','我们在可用工况下对照报警时间及故障、正常机组的响应。间歇故障会区分已确认结果与仍需监测的事项，并说明维修依据；控制器复位后的暂时恢复也会纳入后续判断。']},
        benefit:['The building team can see why a particular head, branch, controller or common component is included in the repair.','设施团队可以清楚了解为何维修涉及某台内机、支路、控制器或共用部件。']
      },
      {
        id:'maintenance',title:['VRF maintenance and staged equipment replacement','VRF 计划维保与分阶段换新'],
        intro:['We plan servicing and changeovers around the connected system. Retaining parts of a VRF installation depends on documented compatibility, equipment condition and the operating needs of the areas that remain in use.','维保及换新按整套连接关系安排。能否保留部分设备，取决于厂商兼容条件、设备状态及继续使用区域的运行需求。'],
        extra:{title:['Asset records for recurring service','持续维保的设备记录'],text:['We relate the indoor-unit identities, controllers and served spaces in the service record. For staged work, the handover identifies what changed, what remains connected and any tests reserved for a later stage or different operating load. This helps subsequent visits start from the actual system arrangement.','维护记录会对应内机身份、控制器和服务空间。分阶段施工的交接资料注明本次改动、继续连接的设备，以及需后续阶段或其他负荷再测的项目，使下一次检修以实际系统布置为依据。']},
        benefit:['Clear compatibility and asset records support targeted maintenance and a more informed comparison of partial and full-system replacement.','兼容性和设备记录便于安排有针对性的保养，也能更清楚地比较局部换新与整套更新。']
      }
    ]),
    quote:{title:['VRF project scope and building coordination','VRF 项目范围与楼宇协调'],text:['We specify the connected equipment and affected areas, the available evidence and any investigation needed before a component or changeover can be fixed in price.','我们明确连接设备、受影响区域和现有检查依据，并说明在确定部件或换新固定报价前仍需完成的调查。'],points:[['Model generation, refrigerant, branch arrangement and controllers','设备代际、冷媒、支路布置和控制器'],['Tenancy access, shared-equipment responsibilities and shutdown window','租户进场、共用设备责任与停机窗口'],['Addressing, mode and branch-response checks applicable to the work','与施工相关的地址、模式和支路响应核验']]},
    handover:{title:['VRF recommissioning and system records','VRF 再调试与系统交接'],text:['We explain the scope tested and any remaining restrictions before returning the affected areas to normal control.','受影响区域恢复正常控制前，我们说明已测范围和仍存在的限制。'],checks:[['Recognition and operation of affected indoor and outdoor equipment','受影响内外机的识别及运行'],['Controller, branch and operating-mode response','控制器、支路和运行模式响应'],['Updated unit references, changes and follow-up tests','更新后的设备标识、修改和后续测试']]}
  },
  {
    equipmentId:'commercial-ducted',
    heading:['Commercial ducted split air conditioning services in Melbourne','墨尔本商用风管分体空调服务'],
    subtitle:['We install commercial ducted splits, repair uneven air delivery and coordinate ceiling-unit changeovers with existing ducts, drainage and controls.','我们安装商用风管分体机，修复送风不均，并结合原有风管、排水与控制安排吊顶机组换新。'],
    intro:['We install, repair and maintain commercial ducted split systems with separate indoor and outdoor units. We assess how the indoor fan and coil, refrigerant pipework, ducts and controls serve the tenancy together. Our scope accounts for fit-out changes and maintenance access as well as the capacity of the replacement equipment.','我们提供带独立内外机的商用风管分体空调安装、维修和保养，联合评估室内风机盘管、冷媒管、风管与控制对租户区域的服务情况。方案兼顾装修后的布局变化、检修通道和设备容量。'],
    sections:chapters('commercial-ducted',[
      {
        id:'installation',title:['Commercial ducted split installation and fit-outs','商用风管分体安装与装修配套'],
        intro:['The indoor unit and outdoor unit are connected by refrigerant pipework. We review both equipment locations alongside the duct route, return path and ceiling work before agreeing the installation.','内外机通过冷媒管相连。安装安排同时核对两端机位、风管路径、回风条件和吊顶配套。'],
        extra:{title:['Maintenance space in a finished ceiling','完工吊顶中的维护空间'],text:['We agree how the filter, drain tray, fan and relevant electrical components can be reached after the ceiling is finished. If the proposed indoor-unit position needs a service hatch or a larger removal opening, that work is identified before installation and coordinated with the fit-out team.','吊顶完成后如何接近滤网、接水盘、风机及相关电气部件，会在安装前确认。机位需要检修口或更大的拆装开口时，我们提前列明并与装修团队协调。']},
        benefit:['Planned access can reduce the building work needed for routine servicing or a later indoor-unit repair.','预先安排检修通道，有助于减少日常保养或内机维修附带的建筑开拆。']
      },
      {
        id:'repairs',title:['Ducted split cooling faults and uneven room temperatures','风管分体故障与房间冷热不均'],
        intro:['We compare room conditions with indoor-unit delivery, outdoor-unit operation and zone commands. The diagnosis separates local air-path work from equipment repairs before we recommend a change.','我们把房间状况与内机送风、外机运行和分区指令对照，先区分局部风路工作与设备维修，再提出适合现场的修复方案。'],
        extra:{title:['Repairs by affected room and component','按受影响房间和部件确定维修'],text:['We identify whether the issue follows one branch or the whole system. Where a partition or outlet has changed during a fit-out, we include that alteration in the assessment and explain whether local duct work, controls work or equipment diagnosis is the useful next step.','我们区分故障影响一条支路还是整套系统。装修调整过隔断或风口时，会把改动纳入检查，并说明适合开展局部风管修复、控制处理还是设备进一步诊断。']},
        benefit:['The operator can compare a targeted room or duct repair with a wider equipment repair on a clear, like-for-like scope.','运营方可按明确范围比较局部房间或风管维修与更大范围的设备检修。']
      },
      {
        id:'maintenance',title:['Ducted split maintenance and compatible changeovers','风管分体维保与兼容换新'],
        intro:['A new unit has to suit the retained air path and connections. We review those interfaces and the service history before setting out the work that can stay and the work that needs changing.','新机需要适应保留的风路与连接。我们核对接口和维护记录，明确哪些部分可继续使用、哪些需要调整。'],
        extra:{title:['Practical servicing for the actual tenancy','结合租户实际使用安排保养'],text:['We set filter, coil and drainage checks around accessibility, occupancy and operating conditions. Where duct or zoning restrictions remain, we record them rather than treating a routine clean as a correction for every comfort complaint. This gives later repair and replacement decisions a clearer starting point.','保养结合可达条件、人员使用及运行环境安排滤网、盘管和排水检查。仍有风管或分区限制时，我们会记录这些条件，并说明清洁本身能处理的范围，便于后续维修或换新判断。']},
        benefit:['Compatible equipment and documented air-path limitations help avoid spending on a changeover that leaves the original room comfort issue unresolved.','明确设备兼容性及风路限制，有助于避免换机后原有房间冷热问题仍未解决的重复投入。']
      }
    ]),
    quote:{title:['Ducted split quotation and retained services','风管分体报价与原有配套'],text:['We describe the indoor and outdoor equipment, existing connections proposed for reuse and any duct, drain or control changes needed for the agreed result.','报价明确内外机、拟保留连接，以及为达到约定效果所需的风管、排水或控制改动。'],points:[['Matched indoor and outdoor units, pipe route and electrical interfaces','匹配的内外机、冷媒管路径和电气接口'],['Duct condition, external static pressure and zoning scope','风管状态、外部静压和分区工作范围'],['Ceiling access, tenancy protection and staged shutdown arrangements','吊顶进场、租户现场保护和分段停机安排']]},
    handover:{title:['Ducted split commissioning and service access','风管分体调试与检修交接'],text:['We document the agreed representative outlet and control checks and explain any limits arising from the retained duct network.','我们记录约定的代表性风口和控制测试，并说明保留风管网络带来的限制。'],checks:[['Operating modes, representative airflow and zone response','运行模式、代表性风量和分区响应'],['Drainage and modified refrigerant or control interfaces','排水及改动后的冷媒或控制接口'],['Installed model pairing and reachable maintenance components','实际安装的机型组合和维护部件通道']]}
  },
  {
    equipmentId:'rooftop',
    heading:['Rooftop packaged air conditioning services in Melbourne','墨尔本屋顶整体式空调服务'],
    subtitle:['We install, repair and maintain packaged rooftop units, coordinating lifting, roof interfaces and supply-and-return duct connections during replacement.','我们安装、检修和维保屋顶整体式机组，换新时统筹吊装、屋面接口以及送回风管连接。'],
    intro:['We service rooftop packaged air conditioners with the compressor, coils and supply fan housed in one cabinet. These systems serve commercial spaces through supply and return ducts. We assess the equipment and the roof interfaces together, including the practical access and shutdown arrangements required to complete and maintain the work.','我们检修把压缩机、盘管和送风机集成在一个机柜内的屋顶整体式空调。此类设备经送回风管服务商业空间，专业团队会联合评估设备、屋面接口、施工进场及日后维护需要的停机条件。'],
    sections:chapters('rooftop',[
      {
        id:'installation',title:['Packaged rooftop installation and lifting coordination','屋顶整体机安装与吊装协调'],
        intro:['The rooftop cabinet and its duct connections form one installation scope. We identify the site interfaces before ordering or scheduling removal, especially where a replacement has a different footprint.','机柜和风管接口需要一并评估，尤其新旧外形尺寸不同时，会在订货或安排拆除前确认现场衔接。'],
        extra:{title:['Roof logistics and retained connections','屋面施工组织与保留接口'],text:['We establish how the unit and service parts can reach the roof, which areas below may be affected and where agreed duct transitions will be fitted. Structural or weatherproofing work is coordinated with the responsible parties and identified separately so the equipment quotation reflects the actual division of work.','我们确认整机及维护部件的上屋面方式、可能受影响的下方区域和风管过渡段位置。结构或防水工作与责任方协调并分别列明，使设备报价准确反映各方范围。']},
        benefit:['A coordinated scope helps the site compare complete changeover work instead of equipment price alone.','协调完整的范围，便于现场按整项换新工作比较方案和费用。']
      },
      {
        id:'repairs',title:['Packaged unit refrigeration, fan and damper repairs','整体机制冷、风机与风阀维修'],
        intro:['Poor delivery inside the building can arise at the rooftop cabinet or in the connected air path. We compare controller demand with actual fan, coil and damper operation before defining the repair.','室内送风效果差可能来自屋顶机柜，也可能来自相连风路。我们比对控制需求与风机、盘管和风阀实际运行，再明确维修。'],
        extra:{title:['Repeated trips and part replacement decisions','反复停机与部件更换判断'],text:['We review the available trip history and the operating conditions that accompany it. If a protective stop involves temperature, airflow or another system condition, we investigate that condition as part of diagnosis rather than assuming the control itself has failed. Our recommendation records what has been established.','我们核对现有停机记录及伴随工况。保护停机涉及温度、风量或其他系统条件时，会把这些条件纳入诊断，查明依据后再提出部件或控制维修建议。']},
        benefit:['The site receives a repair recommendation linked to observed operation and can see what remains unconfirmed before committing to larger parts.','现场可以依据实际运行了解维修建议，并在投入较大部件费用前明确尚待确认的事项。']
      },
      {
        id:'maintenance',title:['Rooftop maintenance and replacement performance checks','屋顶整体机维保与换新运行核验'],
        intro:['We plan recurring maintenance around roof access, weather exposure and operating hours. A changeover also needs checks at the connected supply and return path, not only at the new cabinet.','周期维保兼顾屋面进场、露天环境和运行时段。换机核验也包括相连送回风路径。'],
        extra:{title:['Records that support future maintenance','支持后续维护的现场记录'],text:['We record the components maintained, relevant readings and any remaining issues with the base, duct connection or access. Where a test depends on a particular load or outdoor condition, the handover identifies that limitation and any agreed follow-up so subsequent service starts with a useful operating history.','我们记录保养部件、相关读数，以及底座、风管连接或进场仍存在的问题。测试依赖特定负荷或室外条件时，交接会说明限制和约定跟进，便于后续维保使用有效运行记录。']},
        benefit:['A documented rooftop service scope helps separate recurring equipment maintenance from roof and building work that may need another party.','清楚的屋顶维保记录，有助于区分设备日常维护与需其他责任方处理的屋面建筑工作。']
      }
    ]),
    quote:{title:['Rooftop package unit quotation','屋顶整体机项目报价'],text:['We describe equipment work, roof logistics and retained duct interfaces together, with the permissions and other trades needed for the agreed changeover.','报价一并说明设备工作、屋面施工组织和保留风管接口，并列明约定换新所需审批及配合工种。'],points:[['Unit size, capacity, curb or base and duct adaptation','机组尺寸、容量、底座和风管适配'],['Lifting, roof access, site isolation and trading impacts','吊装、屋面进场、现场隔离和营业影响'],['Controls, supply and return airflow, and commissioning scope','控制、送回风和调试范围']]},
    handover:{title:['Packaged unit restart and operating records','整体机恢复运行与资料交接'],text:['We agree the checks before the site is handed back and record limitations that require a separate visit or different operating conditions.','交还现场前按约定完成核验，并记录需另行到访或其他工况复测的限制。'],checks:[['Fan, cooling or heating and applicable outdoor-air response','风机、冷暖和适用新风功能响应'],['Drainage, duct connections and modified controls','排水、风管接口和改动后的控制'],['Installed asset, service clearances and remaining building interfaces','新装资产、检修净空和剩余建筑接口']]}
  },
  {
    equipmentId:'ahu',
    heading:['Air handling unit services in Melbourne','墨尔本空气处理机组 AHU 服务'],
    subtitle:['We maintain AHU fans, filters and coils, diagnose drainage and airflow faults, and plan component refurbishment around plantroom access.','我们维护 AHU 风机、滤网及盘管，排查排水和风量故障，并结合机房拆装通道安排部件翻修。'],
    intro:['We inspect, maintain, repair and assess refurbishment of air handling units serving Melbourne commercial buildings and facilities. Our professional air conditioning team relates the central AHU to the zones it serves, including filtration, heat exchange, dampers and the connected ducts. This gives the site a clearer basis for targeted repairs and scheduled renewal.','我们为墨尔本商业楼宇和设施提供空气处理机组检查、维保、维修及翻修评估。专业空调团队结合 AHU 及所服务区域，联合考虑过滤、换热、风阀和风管，为有针对性的维修及计划更新提供依据。'],
    sections:chapters('ahu',[
      {
        id:'maintenance',title:['AHU fan, filter and coil maintenance','AHU 风机、滤网及盘管维护'],
        intro:['We set the service scope around the actual fan arrangement, filter sections and accessible coil faces. Running condition and delivery measurements help distinguish routine service needs from a fault that needs repair.','维护范围按实际风机布置、过滤段和可达盘管确定，并结合运行和输送数据区分例行保养与需维修的故障。'],
        extra:{title:['Access and a useful maintenance baseline','检修通道与有效维护基线'],text:['We agree isolation and access to the unit before opening panels, then document the condition and relevant readings available during the visit. Where pressure or airflow information is missing, we explain which checks can be established now and what requires additional measurement rather than assuming a filter change resolves the complaint.','开面板前先约定隔离和进场，并记录当次可检查的状态与读数。缺少压力或风量资料时，我们说明现阶段可确认的结果和所需补测，不把更换滤网视为所有风量投诉的完整处理。']},
        benefit:['The facilities team can plan maintenance against documented condition and identify faults needing a separate repair scope.','设施团队可以依据状态记录安排维护，并把需另行维修的故障明确列出。']
      },
      {
        id:'repairs',title:['AHU drainage and local airflow fault diagnosis','AHU 排水与局部送风故障诊断'],
        intro:['We check the affected zone and compare its air path with AHU conditions before changing shared settings. This keeps the repair focused while accounting for other areas served by the same unit.','我们先检查受影响区域，并把该处风路与 AHU 工况对照，再评估共用设定，兼顾同台机组所服务的其他区域。'],
        extra:{title:['Water source and running-condition verification','水源与运行工况复核'],text:['For moisture at the unit, we distinguish collected condensate from leaks or condensation on other surfaces. We verify relevant drainage performance with the fan operating where required and record any access or operating limits that prevent a complete check at that visit.','机组出现水迹时，我们区分冷凝水、其他泄漏及表面结露，并按需要在风机运行时核验排水表现，同时记录当次因进场或运行条件无法完整检查的项目。']},
        benefit:['The agreed repair can address the identified air or water path rather than altering a central unit that also serves unaffected areas.','维修可针对已确认的风路或水路，同时兼顾共用机组服务的正常区域。']
      },
      {
        id:'replacement',title:['AHU refurbishment, component replacement and recommissioning','AHU 翻修、部件更换与再调试'],
        intro:['Where the casing and connections can remain useful, component work may be assessed alongside complete replacement. The proposal distinguishes condition findings from the performance changes the site expects.','机壳和接口仍具留用条件时，可同时评估部件翻修与整机更换，并区分设备状态与现场期望改善的运行表现。'],
        extra:{title:['Removal route and restored system operation','拆装路径与系统恢复'],text:['We check how coils, fans or motors can be removed and brought back through the plantroom. After the agreed work, we verify the relevant operating and control response, record changed components and identify any balancing or other checks that depend on wider building access.','我们核对盘管、风机或电机的机房拆装搬运路径。约定工作完成后，验证相关运行与控制响应，记录更换部件，并说明仍依赖更大范围楼宇进场的平衡或其他测试。']},
        benefit:['A scoped refurbishment comparison helps avoid replacing sound sections while retaining components that would soon make the same access work necessary again.','明确翻修范围，有助于合理留用状态良好的部分，并识别可能很快再次需要同类拆装的部件。']
      }
    ]),
    quote:{title:['AHU assessment and refurbishment quotation','AHU 评估与翻修报价'],text:['We describe the affected sections of the unit, the connected areas and the checks supporting repair, refurbishment or renewal.','报价说明受影响机组段、服务区域及支持维修、翻修或更新的检查依据。'],points:[['Fan, filter, coil, casing and available operating data','风机、滤网、盘管、机壳和可用运行资料'],['Isolation, component removal route and plantroom access','隔离条件、部件搬运路径和机房进场'],['Airflow, drainage, controls and applicable acceptance checks','风量、排水、控制及适用验收项目']]},
    handover:{title:['AHU commissioning and maintenance record','AHU 调试与维护记录'],text:['The handover identifies changed components and the operating conditions used for the checks, so the site can relate future observations to the work completed.','交接注明更换部件和测试工况，方便现场将日后观察与本次施工对应。'],checks:[['Relevant fan performance, readings and damper response','相关风机表现、读数和风阀响应'],['Drainage and accessible service components','排水及可接近维护部件'],['Changes, remaining restrictions and further balancing needs','修改内容、剩余限制和后续平衡需求']]}
  },
  {
    equipmentId:'fcu',
    heading:['Fan coil unit services in Melbourne','墨尔本风机盘管 FCU 服务'],
    subtitle:['We diagnose FCU water, air and control faults, repair leaks and valves, and coordinate servicing or replacement with the building team.','我们联合诊断 FCU 水侧、空气侧与控制故障，检修漏水和阀门，并与物业协调保养及兼容换新。'],
    intro:['We install, repair, service and replace fan coil units in Melbourne offices, hotels and managed buildings. For a water-served FCU, the local fan, coil and valve depend on central water supply as well as the room controls. We establish the terminal’s identity and responsibilities before recommending local work or further central-plant investigation.','我们为墨尔本办公室、酒店和在用楼宇提供风机盘管安装、维修、保养与更换。水系统 FCU 的局部风机、盘管及阀门还依赖中央供水和房间控制。我们先明确末端身份和责任范围，再建议局部维修或中央机房进一步调查。'],
    sections:chapters('fcu',[
      {
        id:'water-side-repairs',title:['FCU cooling faults, valves and water-side repairs','FCU 制冷故障、阀门与水侧维修'],
        intro:['We compare local demand, supply-water conditions and valve operation with the terminal’s actual heating or cooling. That establishes whether the agreed work belongs at the FCU, its branch or the central supply.','我们将局部需求、供水条件和阀门动作与末端实际冷暖表现对照，确定工作范围应落在风机盘管、支路还是中央供水。'],
        extra:{title:['Local terminal and central plant responsibilities','末端与中央机房责任衔接'],text:['We agree who can authorise water isolation and coordinate tests that involve shared branches. If the local terminal is responding but central water conditions remain unsuitable, we report that distinction so a room-level part is not quoted as a complete solution to a building-wide issue.','涉及共用支路时，会明确水路隔离授权方并协调测试。末端已正常响应但中央水侧条件仍不适用时，我们会单独说明，避免把房间部件维修作为整栋楼问题的完整方案。']},
        benefit:['The property can separate a local valve repair from supply-side work and coordinate the correct people for each scope.','物业可区分局部阀门维修与供水侧工作，并按范围协调相应人员。']
      },
      {
        id:'maintenance',title:['FCU leak repairs, fan noise and routine servicing','FCU 漏水、风机异响与例行保养'],
        intro:['We locate the water source and check the air path around the terminal. Service scope depends on which components are reachable without disrupting finished rooms or adjacent services.','我们定位水源并核对末端风路，结合完工房间及邻近设施，明确可以接近的维护部件。'],
        extra:{title:['Room protection and drainage checks','房间保护与排水复核'],text:['For occupied rooms we agree protection and access before opening the ceiling or unit. After drain or fan work, we verify the affected operation and explain whether staining, insulation or ceiling finishes require a separate scope. The service record identifies what was accessed and what could not be inspected.','在用房间先约定保护及进场，再打开吊顶或机组。排水或风机施工后复核相关运行，并说明水渍、保温或吊顶饰面是否需另行处理，记录可检查及未能接近的部位。']},
        benefit:['Clear access and work records make repeat service easier to plan without assuming that every indoor leak comes from the same component.','明确进场与施工记录便于安排后续服务，也能保留每次室内漏水实际水源的依据。']
      },
      {
        id:'replacement',title:['FCU installation and compatible terminal replacement','FCU 安装与兼容末端换新'],
        intro:['The replacement terminal needs to suit the water circuit, controls and air path. We review the intended duty and room constraints before confirming a new unit or a component-only option.','新末端需要适配水路、控制和风路。我们先核对运行需求及房间限制，再确认更换机组或局部部件的选择。'],
        extra:{title:['Removal, isolation and room-by-room work','拆装隔离与按房间施工'],text:['We check isolation provisions and the route for removing the old FCU through the available ceiling opening. In hotels or occupied offices, we agree the sequence and how each area returns to service. The quote distinguishes terminal work from alterations to shared pipework, finishes or controls.','我们检查隔离条件及旧机通过现有吊顶开口的搬运路径。酒店或在用办公室项目会约定施工顺序和各区域恢复方式，报价区分末端工作与共用管路、饰面或控制改动。']},
        benefit:['A coordinated terminal scope supports a targeted changeover while making the effect on other rooms and shared water services clear.','协调后的末端范围便于有针对性地换新，并明确对其他房间和共用水路的影响。']
      }
    ]),
    quote:{title:['FCU repair and changeover quotation','FCU 维修与换新报价'],text:['Our scope identifies the terminal, the work supported by the diagnosis and the central services or access arrangements required to complete it.','范围明确末端机组、诊断支持的工作，以及施工所需的中央配套或进场安排。'],points:[['Asset identity, valve arrangement and supply water conditions','资产标识、阀门布置和供水条件'],['Fan, coil, controls, drainage and insulation work','风机、盘管、控制、排水和保温工作'],['Water isolation, ceiling removal and tenant coordination','水路隔离、吊顶拆装和租户协调']]},
    handover:{title:['FCU testing and building-team handover','FCU 测试与物业交接'],text:['We record local operation and identify checks that depend on the central plant operator or a different water-side condition.','记录局部运行，并列明依赖机房操作方或其他水侧条件的测试。'],checks:[['Fan speeds, valve command and actual terminal response','风速、阀门指令和末端实际响应'],['Drainage and relevant supply and return conditions','排水及相关供回水工况'],['Changed parts, room identity and retained access','更换部件、房间标识和保留检修通道']]}
  },
  {
    equipmentId:'bms',
    heading:['HVAC controls and BMS services in Melbourne','墨尔本暖通控制与 BMS 楼宇管理服务'],
    subtitle:['We trace HVAC alarms through field signals and equipment response, review schedules and control sequences, and verify authorised interface changes.','我们沿现场信号与设备响应追查暖通报警，复核时间表和控制顺序，并核验授权范围内的接口修改。'],
    intro:['We investigate HVAC control and BMS issues by relating the screen information to the equipment on site. Our professional air conditioning team checks commands, field signals and mechanical response together. We agree the available access and the limits of the control scope with the site team before changing schedules, settings or interfaces that affect other areas.','我们把 BMS 画面信息与现场设备对照，排查暖通控制和楼宇管理异常。专业空调团队联合检查指令、现场信号与机械响应，修改影响其他区域的时间表、设定或接口前，先与设施团队明确可用权限及工作边界。'],
    sections:chapters('bms',[
      {
        id:'diagnostics',title:['BMS commands, schedules and equipment response','BMS 指令、时间表与设备响应'],
        intro:['We trace the operating request, interlocks, status signals and equipment response to locate the fault. The diagnosis defines whether the work involves a schedule, sensor, interface or equipment component.','我们核对运行请求、联锁、状态信号和设备响应，定位异常，再明确工作涉及时间表、传感器、接口还是设备部件。'],
        extra:{title:['Operating permission and change control','运行权限与修改约定'],text:['We identify who can approve local overrides, schedule changes and testing of shared plant. Before a change is made, we record the relevant original settings and the expected response. Where a proprietary system requires another controls provider, we describe that interface rather than promising unrestricted access to every BMS.','我们确认谁可以批准本地强制、时间表改动及共用设备测试，修改前记录相关原设定和预期响应。专有系统需其他楼控方配合时，会明确接口及责任，而不假定已具备所有系统权限。']},
        benefit:['An agreed controls scope makes responsibility and operational impact clearer before settings affecting occupants are changed.','先约定控制范围，便于在修改影响使用者的设定前明确责任及运行影响。']
      },
      {
        id:'sensors-and-signals',title:['HVAC sensor, pressure and signal verification','暖通传感器、压力与信号核验'],
        intro:['A plausible value on a screen can still be unsuitable for the control decision being made. We compare available field measurements with the reported value and its intended use in the sequence.','画面上看似合理的读数仍可能不适合当前控制判断。我们把现场测量、显示读数及其在控制序列中的用途对照。'],
        extra:{title:['Sensor repair and related equipment conditions','探头维修与关联设备工况'],text:['When a signal appears abnormal, we review its relationship with wiring, controller input and actual airflow or water conditions. The recommendation distinguishes a sensor or connection fault from a genuine system condition, with any access or monitoring needed to confirm an intermittent event set out separately.','信号异常时，我们检查线路、控制器输入与实际风水工况的关系，区分传感器或连接故障与真实系统状态，并单独说明确认间歇异常所需的进场或监测。']},
        benefit:['The site can prioritise measured sensor or wiring work without overlooking a mechanical condition that the control is correctly reporting.','现场可依据测量安排探头或线路工作，并兼顾控制系统正在正确报告的机械工况。']
      },
      {
        id:'interfaces-and-optimisation',title:['BMS interfaces, recurring alarms and controlled optimisation','BMS 接口、反复报警与控制优化'],
        intro:['We define the relevant interface and points before investigating repeated events or changing a sequence. Available trend history and site observations help test whether an adjustment suits the actual building use.','调查反复事件或修改序列前，我们明确接口及点位，并结合可用趋势资料和现场观察，判断调整是否适合建筑实际使用。'],
        extra:{title:['Verification and useful change records','修改核验与交接记录'],text:['After an authorised adjustment, we compare the intended command and actual response, document the changed settings and release temporary overrides as agreed. Where performance needs observation across occupied hours or another load, we describe the follow-up rather than declaring a long-term saving from a single short test.','授权调整后，我们比对预期指令与实际响应，记录修改设定并按约定解除临时强制。需跨营业时段或其他负荷观察的表现，会说明后续核验安排，并以实际数据评估长期效果。']},
        benefit:['Documented changes make the system easier for facilities staff and later service providers to understand and maintain.','修改记录便于设施人员及后续维护方理解系统，也能减少缺少背景时的反复调整。']
      }
    ]),
    quote:{title:['HVAC controls scope and authorised access','暖通控制范围与授权进场'],text:['We identify the HVAC equipment and control layer included, available documentation and any specialist-provider involvement before agreeing investigation or modification.','约定调查或改造前，我们明确涵盖的暖通设备和控制层、可用资料及需专业接口方配合的内容。'],points:[['Affected assets, points, alarms and available trend history','受影响资产、点位、报警和可用历史趋势'],['Approved access, controls-provider interfaces and testing window','授权权限、楼控方接口和测试窗口'],['Original settings, proposed changes and verification method','原设定、拟修改内容和核验方法']]},
    handover:{title:['Controls commissioning and documented changes','控制调试与修改交接'],text:['We hand over the checked response, agreed modifications and any monitoring still required under other operating conditions.','我们交接已核验响应、约定修改，以及仍需其他运行工况监测的事项。'],checks:[['Commands, feedback and actual equipment response','指令、反馈和设备实际响应'],['Changed settings, approved overrides and interface points','修改设定、授权强制状态和接口点位'],['Remaining alarms, operating limits and follow-up observations','剩余报警、运行限制和后续观察项目']]}
  }
];
