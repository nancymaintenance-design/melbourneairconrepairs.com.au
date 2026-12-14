import type { ServiceContent } from './service-content-types.ts';

export const industrialServiceContent: ServiceContent = {
  slug:'industrial-hvac',
  heading:['Industrial HVAC services Melbourne','墨尔本工业空调与中央机房服务'],
  subtitle:['Factory and warehouse air conditioning, chiller maintenance, HVAC pumps and planned plant upgrades.','厂房与仓库空调、冷水机组维保、空调循环泵及机房分阶段更新。'],
  intro:['We plan industrial HVAC work around the areas people use, the equipment that depends on the system and the available shutdown window. Our assessment connects the heat source, water circuits, air distribution and controls, so a repair or upgrade addresses the operating problem and remains accessible for future maintenance.','我们围绕人员使用区域、依赖空调的设备及可用停机窗口安排工业暖通作业。评估时把冷热源、水路、送风和控制联系起来，使维修或改造对应实际运行问题，并为后续检修保留条件。'],
  sections:[
    {
      id:'industrial-sites',
      title:['Factory and warehouse air conditioning installation and upgrades','厂房、仓库及有人作业区域的空调安装与改造'],
      intro:['A warehouse office, packing zone and production floor can have different cooling demands even within one building. We establish which areas require comfort cooling and how door openings, process heat and working hours affect the proposed system.','同一栋建筑内，仓库办公室、包装区和生产车间的冷量需求可能不同。我们明确需要改善舒适度的区域，并结合装卸门开启、设备散热与工作时段确定系统方案。'],
      work:[
        {title:['Loads and occupied zones','负荷与使用分区'],text:['We review occupancy, internal heat gains, ceiling height and air movement at the actual work area. Where practical, we compare conditioning the occupied zones with treating a much larger volume. The proposal explains the limitations of each arrangement rather than selecting capacity from floor area alone.','我们核对人员、内部热源、层高及实际作业位置的气流条件，在可行时比较局部作业区与更大空间的处理方案。报价会说明各方案的适用条件，容量判断同时考虑建筑和运行因素。']},
        {title:['Installation around daily operations','结合日常运营安排施工'],text:['We coordinate equipment positions, outdoor heat rejection, duct routes, maintenance access and the agreed electrical interfaces. Access for lifting or removal is considered before equipment is selected. For work in an occupied facility, we identify the affected zones and agree isolation and reinstatement arrangements with the site contact.','我们协调机位、室外散热、风管路径、维护通道及约定的电气接口，在选定设备前考虑吊装和将来拆换条件。在用厂房施工会明确受影响区域，并与现场联系人商定隔离和恢复运行的安排。']},
        {title:['Industrial fault attendance and affected loads','工业空调报修与受影响负荷核对'],text:['For a breakdown, we connect the equipment number, affected areas, symptoms and available alarm history with the plant arrangement. We agree access and operating constraints before tracing the fault through the relevant chiller, pump, air-side or control circuit. This keeps the investigation tied to the lost function and helps us plan repairs and check that the affected services recover.','发生故障时，我们将设备编号、受影响区域、故障表现及现有报警记录与机房系统对应起来。商定进场和运行限制后，再沿相关主机、水泵、空气侧或控制回路排查，围绕设备实际失去的功能查找原因，再安排维修和恢复运行后的检查。']},
        {title:['Comfort cooling and specialist duties','区分舒适空调与专用工况'],text:['For an existing specialist system, we establish its equipment type, operating requirements and the work the project needs before confirming scope. A server room, process cooling loop or controlled environment is assessed against its own duty; ordinary comfort-cooling assumptions do not establish the capacity, redundancy or validation requirements for that application.','既有特殊用途系统会按具体设备、运行要求和项目任务核对工作范围。服务器机房、生产设备冷却回路及受控环境有各自的工况，容量、备用能力与验证责任需要按项目明确。']}
      ],
      benefit:['This approach directs the budget to the areas and functions that matter, while accounting for access and the cost of maintaining the selected arrangement.','这样的规划把预算用于实际需要改善的区域与功能，同时把检修通道和后续维护投入纳入设备选择。'],
      keywordIds:['I01','I02','I03','I05','I30','I31'],
      related:[{label:['Commercial rooftop and ducted systems','商用屋顶机与风管分体系统'],path:'/services/commercial-hvac/#rooftop'},{label:['Replacement and staged changeovers','设备换新与分阶段切换'],path:'/services/replacement/'}]
    },
    {
      id:'chiller',
      title:['Air-cooled, water-cooled and heat-pump chiller maintenance','风冷、水冷及热泵冷水机组的维保、报警与换新'],
      intro:['A chiller alarm needs the context of its load, water flow and associated plant. We establish whether the equipment is an air-cooled chiller, water-cooled chiller or heating-and-cooling heat-pump plant, then assess the circuit relevant to the reported problem.','冷水机报警需要结合负荷、水流和配套设备判断。我们先识别风冷、水冷或具备冷热水功能的热泵主机，再检查与本次故障有关的回路和工况。'],
      work:[
        {title:['Low-flow and capacity faults','低流量与能力下降的关联检查'],text:['We compare the alarm sequence with water temperatures, available flow evidence, pump operation, valves, strainers and pressure readings. A running pump or an enabled BMS point does not by itself establish the required flow through the evaporator. The findings determine whether the repair belongs to the water circuit, instrumentation, controls or the chiller.','我们将报警顺序与水温、流量依据、水泵运行、阀门、过滤器和压力读数对照。水泵显示运行或楼控已经启用，仍需核对蒸发器的实际供水条件，据此区分水路、仪表、控制及主机检修范围。']},
        {title:['Service matched to the chiller type','按主机类型安排维保'],text:['On air-cooled equipment we assess condenser airflow, coil condition and fan operation. On water-cooled plant we consider the condenser-water circuit and its effect on heat rejection. Refrigerant-side work and heating modes are checked against the particular unit. Cooling-tower water treatment and other specialist duties are identified separately where relevant.','风冷主机重点核对冷凝器气流、盘管状态与风机；水冷主机则结合冷却水回路判断散热。冷媒侧作业及热泵制热模式按具体机型处理，涉及冷却塔水处理等专门工作时会单独明确范围。']},
        {title:['Replacement and return to service','主机更换与恢复运行'],text:['We assess hydraulic connections, pipe loads, electrical and control interfaces, lifting access and the available shutdown window before a changeover. The commissioning scope includes the unit’s required water-flow proof and operating protections. We record the agreed loaded checks so the facilities team has a useful starting point for later comparisons.','换机前评估水路接口、配管条件、电源和控制接口、吊装通道及停机窗口。调试范围包括设备要求的水流确认信号与运行保护，并记录约定负荷条件下的检查结果，供设施团队日后比对。']}
      ],
      benefit:['Separating the plant conditions from a component fault helps avoid unnecessary major replacements and makes the repair scope easier to assess against downtime and operating needs.','把系统工况与具体部件故障分清，有助于减少不必要的大部件更换，也便于按停机影响和运行需要比较维修方案。'],
      keywordIds:['I10','I11','I12','I13','I14'],
      related:[{label:['HVAC water circuits and circulation pumps','空调水路与循环泵'],path:'/services/industrial-hvac/#pumps'},{label:['Controls and BMS verification','控制与楼控运行核验'],path:'/services/optimisation/#bms'}]
    },
    {
      id:'pumps',
      title:['Chilled-water, heating-water and condenser-water pump repairs','冷冻水、采暖热水及冷却水泵的检修与流量恢复'],
      intro:['Different HVAC water circuits perform different jobs. We identify the pump duty and the equipment it serves before assessing a leak, vibration, low differential pressure or a terminal unit that is receiving insufficient water.','不同暖通水回路承担不同功能。我们先确认水泵用途及其服务的设备，再排查漏水、振动、低压差或末端供水不足，区分冷冻水、采暖热水和冷却水回路。'],
      work:[
        {title:['Mechanical condition and the operating point','机械状态与实际运行工况'],text:['We examine seals, bearings, coupling condition, supports and the pump’s operating evidence as appropriate to the symptoms. Flow restrictions, air in the circuit, valve positions and strainer condition are considered alongside the pump. This helps distinguish a component requiring repair from a system condition that could damage the replacement as well.','我们按故障检查密封、轴承、联轴器、支撑及水泵运行表现，同时核对回路阻力、空气、阀位和过滤器。既判断需要检修的部件，也寻找可能继续损伤新部件的系统条件。']},
        {title:['Valves, actuators and variable-speed drives','阀门、执行器与变频驱动'],text:['We compare the control demand with the valve or drive response and the actual pressure or flow evidence. A commanded speed is checked against run feedback and field measurements. For an affected fan coil, the local valve and branch are assessed with the central supply, so responsibility for the fault is clear.','我们比较控制需求、阀门或变频器响应及现场压力、流量依据，核对转速指令与真实运行反馈。涉及某台风机盘管时，会把局部水阀、支路与中央供水一起检查，明确故障归属。']},
        {title:['Pump replacement and planned isolation','水泵更换与回路隔离'],text:['A replacement is matched to the required duty, system arrangement and service access rather than the motor rating alone. We coordinate isolation, draining, refilling, venting and restoration within the agreed scope. After the work, we verify operation under the available load and record relevant pressure, leakage and control observations.','选配替换水泵时，我们考虑实际工况、系统布置及维护空间，并结合约定范围协调隔离、排水、补水、排气和恢复运行。完工后在可用负荷下复核运行，记录压力、密封和控制表现。']}
      ],
      benefit:['Resolving the cause of poor circulation as well as the damaged part can reduce repeated seal work, unnecessary pump changes and recurring complaints at the end of the circuit.','同时处理循环异常的原因与损坏部件，有助于减少反复修密封、无效换泵以及远端区域持续报修的支出。'],
      keywordIds:['I15','I16','I18','G15','G16'],
      related:[{label:['Chilled-water fan coil repairs','冷冻水风机盘管维修'],path:'/services/commercial-hvac/#fcu'},{label:['VSD and BMS diagnosis','变频驱动与楼控诊断'],path:'/services/optimisation/#bms'}]
    },
    {
      id:'plant-room',
      title:['Plant-room maintenance, duty/standby pumps and shutdown planning','机房整体维保、主备泵切换与计划停机安排'],
      intro:['We organise central-plant maintenance around connected assets and their operating roles. The service plan considers the main units, pumps, valves, air-side equipment and controls, along with which loads must remain available during the work.','中央机房维保按设备之间的关系及运行职责安排。服务计划结合主机、水泵、阀门、空气侧设备和控制，也明确作业期间需要维持的负荷与可用备用条件。'],
      work:[
        {title:['An asset-based maintenance scope','按设备台账界定维保范围'],text:['We identify the equipment, service history, access limitations and the reporting the site needs. Inspection frequency and the proposed tasks reflect operating hours, environment, condition and manufacturer requirements. Heat-rejection equipment is assessed in its own circuit; any separate water-treatment or specialist maintenance responsibility is recorded in the scope.','我们核对设备清单、服务历史、进场限制及报告要求，按运行时长、环境、状态和厂家要求确定检查项目与频次。散热设备结合其所属回路评估，水处理或其他专门维护的责任会在范围中明确。']},
        {title:['Heat rejection and connected circuits','散热系统与关联回路检查'],text:['On air-cooled plant we check the condenser coil, fans and the outdoor airflow path. On water-cooled plant we compare cooling-water pump operation, valve positions and available circuit readings with the chiller’s requirements. This distinguishes an associated heat-rejection issue from a fault inside the main unit, while keeping water treatment and specialist cooling-tower work within their separately agreed scope.','风冷设备会检查冷凝盘管、风机及室外气流路径；水冷设备会对照主机要求，核对冷却水泵运行、阀位及可用回路读数。这样的检查有助于区分关联散热问题与主机内部故障，水处理和冷却塔专门作业则按另行约定的范围安排。']},
        {title:['Duty/standby changeover and system response','主备切换与系统响应核验'],text:['We establish whether the sequence calls for standby changeover or additional pumps running together. During an agreed test window we check available status, run feedback, alarms and the pressure or terminal response through changeover and recovery. Testing respects the existing safety functions and the site’s approval conditions.','我们区分备用切换与负荷增加时的并联加泵，在约定窗口核对可用状态、运行反馈、报警以及切换和恢复过程中的压力、末端响应。测试遵循既有保护功能和现场授权条件。']},
        {title:['Staged work and useful records','分阶段作业与可追溯记录'],text:['We coordinate isolations and access, identify which checks require shutdown and agree the conditions for returning plant to service. Work records connect findings, replaced parts and control changes to the equipment number. Unresolved dependencies are reported, so the next visit can build on evidence instead of restarting the same investigation.','我们协调隔离与通道，明确需停机完成的检查和恢复条件，并将发现、换件及控制变更对应到设备编号。尚未解决的关联条件会记入报告，使下一次维护可以沿用现有证据。']}
      ],
      benefit:['A defined plant-wide scope makes maintenance purchasing more transparent and helps coordinate the work that would otherwise create repeated call-outs or avoidable disruption.','清楚的机房整体范围有助于比较维保投入，也便于把原本可能分散报修的关联工作集中安排，减少不必要的运营干扰。'],
      keywordIds:['I04','I17','I32'],
      related:[{label:['Planned HVAC maintenance agreements','暖通计划维保协议'],path:'/services/maintenance/'},{label:['Chiller maintenance and replacement','冷水机组维护与更换'],path:'/services/industrial-hvac/#chiller'}]
    },
    {
      id:'cleanroom',
      title:['Cleanroom HVAC maintenance and controlled airflow','洁净室暖通维保、过滤与压差运行配合'],
      intro:['For an existing cleanroom or controlled manufacturing area, we establish the environmental requirements and the systems serving the space before agreeing the work. Temperature, filtration, airflow direction and room pressure may have different acceptance criteria and responsibilities.','既有洁净室或受控生产区域的工作，会先核对环境要求及配套系统，再明确范围。温度、过滤、气流方向与房间压差可能有不同的验收指标和责任分工。'],
      work:[
        {title:['Equipment and environmental requirements','设备与环境指标的对应关系'],text:['We review the air-handling equipment, filter arrangement, supply and return paths, sensors and available operating records. HEPA filters or other specified components are considered against the particular installation. The scope identifies which equipment and control work is included and which environmental tests depend on other project parties.','我们核对空气处理设备、过滤配置、送回风路径、传感器及既有运行记录。项目指定的高效过滤器等部件按实际系统处理，并明确设备、控制作业及由其他项目方承担的环境测试。']},
        {title:['Maintenance around the controlled area','结合受控区域安排维护'],text:['We agree access, isolation and the protection needed around the work area. Filter, fan, coil, drainage and control tasks follow the equipment and site requirements. Inspection considers restricted filters, air leakage and changes to the intended air paths, while respecting the site’s procedures for contamination-sensitive spaces.','我们商定进场、隔离和工作区域保护，按设备及现场要求处理滤网、风机、盘管、排水和控制。检查会关注过滤阻力、漏风及气流路径变化，并配合现场对受控区域的管理要求。']},
        {title:['Restoration and agreed verification','恢复运行与约定核验'],text:['We record the completed equipment work and verify the operating and control functions within the agreed scope. Environmental classification, process validation, specialist exhaust and monitoring certification are separate project requirements where applicable. Any changes affecting those responsibilities are discussed before the system is handed back for use.','我们记录已完成的设备工作，并验证约定范围内的运行和控制功能。环境等级确认、工艺验证、专用排风及监测认证按项目分别明确，涉及这些责任的变更会在交付前协调。']}
      ],
      benefit:['Clear responsibility for equipment maintenance and environmental acceptance helps the facility plan downtime and avoid a repair being mistaken for a complete cleanroom validation.','把设备维护与环境验收责任说清，有助于设施团队安排停机、复测和恢复使用，避免交付范围出现遗漏。'],
      keywordIds:['I26'],
      related:[{label:['Air handling unit maintenance','空气处理机组维保'],path:'/services/commercial-hvac/#ahu'},{label:['System recommissioning','暖通系统再调试'],path:'/services/optimisation/'}]
    },
    {
      id:'air-distribution',
      title:['Industrial supply-air, return-air and ductwork repairs','工业送回风、风管保温与作业区气流改善'],
      intro:['Weak air delivery can persist even when the main equipment is operating. We assess the path from the air-handling equipment to the occupied area and back, including the effects of altered partitions, damaged ducts and restricted return air.','主机运行时，作业区域仍可能送风不足。我们检查从空气处理设备到使用区域再返回机组的完整路径，结合隔断变化、风管损坏和回风受限判断问题。'],
      work:[
        {title:['Airflow evidence before adjustments','按实际风量安排调校'],text:['We compare the affected outlets with reference areas and assess fan operation, filters, dampers, duct condition and return paths. Where access and scope allow, measurements are used to locate the restriction or leakage. The inspection distinguishes air-distribution faults from a lack of available cooling at the source.','我们将受影响风口与参照区域对比，检查风机、过滤、风阀、风管和回风路径，并在进场和范围允许时通过测量定位阻力或漏风，区分送风问题与冷源能力问题。']},
        {title:['Duct repairs and access for future service','风管修复与日后维护空间'],text:['For agreed duct repairs, we assess joints, supports, insulation and the condition of the vapour barrier around cold surfaces. Access for dampers, filters and associated equipment is retained. Air paths are considered with the building’s use; a ventilation or exhaust requirement is scoped separately from a comfort-cooling duct repair.','风管修复会评估接缝、支撑、保温及冷表面防潮层，并保留风阀、滤网和相关设备的检修条件。气流路径结合建筑用途安排，专门通风、排风需求会与舒适空调风管维修分别界定。']},
        {title:['A balanced return to normal use','恢复常用工况后的复查'],text:['After an agreed repair or adjustment, we review the relevant zones under representative operating conditions. Measurements and settings are recorded where included in the scope. If the underlying limitation is equipment capacity, building heat gain or a wider system change, we explain that finding before proposing further work.','约定维修或调整完成后，我们在有代表性的运行条件下复查相关区域，并按范围记录测量和设置。如果限制来自设备能力、建筑热负荷或更大系统变化，会在提出追加工作前说明依据。']}
      ],
      benefit:['Restoring the intended air path can improve usable comfort without immediately replacing the central equipment, while preserving access keeps later servicing more practical.','恢复合理风路有机会通过针对性修复改善使用体验；保留检修空间，也让后续保养更容易安排。'],
      keywordIds:[],
      related:[{label:['Air handling and fan coil services','空气处理与风机盘管服务'],path:'/services/commercial-hvac/#ahu'},{label:['Airflow and control optimisation','送风与控制优化'],path:'/services/optimisation/'}]
    }
  ],
  quote:{
    title:['Industrial HVAC quotations built around operating requirements','把设备、停机和恢复条件一起纳入工业暖通报价'],
    text:['We establish the equipment and affected areas, the work that can be verified during operation and the checks requiring isolation. The quotation distinguishes inspection, repair or replacement work from associated access and specialist responsibilities, so the facility can compare the scope against its operational priorities.','我们明确设备和受影响区域、运行期间能够完成的检查，以及需隔离后实施的工作。报价区分诊断、维修或更换、进场配套和专门责任，便于设施团队结合运营重点比较范围。'],
    points:[['Equipment duty, system arrangement, spare parts and the condition of existing interfaces.','设备工况、系统布置、备件及既有接口状态。'],['Shutdown windows, lifting, safe access, isolation and any agreed temporary operating arrangements.','停机窗口、吊装、安全进场、隔离及约定的临时运行安排。'],['Electrical and controls coordination, water-circuit reinstatement, commissioning and the required records.','电气和控制配合、水回路恢复、调试及交付记录。'],['Environmental or process acceptance, specialist testing and responsibilities identified separately where relevant.','涉及环境或工艺验收、专门测试时，单独明确项目和责任。']]
  },
  handover:{
    title:['A plant handover that supports the next maintenance visit','让运行交付成为下一次维护可沿用的依据'],
    text:['We verify the agreed work in the available operating conditions and explain any limitations on the checks completed. Recording the equipment state and changes gives the facility a practical baseline for maintenance planning, rather than relying only on the fact that an alarm has disappeared.','我们在可用工况下验证约定工作，并说明已完成检查的条件与限制。设备状态和变更记录可作为后续维保的基准，使交付不仅停留在报警消除。'],
    checks:[['Equipment identification, relevant operating readings, completed repairs and control changes.','设备编号、相关运行读数、已完成的维修与控制变更。'],['Water-flow proof, protections and duty/standby functions included in the agreed testing window.','约定测试窗口内的水流确认信号、保护功能及主备运行检查。'],['Access, parts requiring further attention and a maintenance scope matched to condition and site use.','维护通道、仍需关注的部件，以及结合设备状态和使用情况的后续范围。']]
  }
};
