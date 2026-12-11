import type { EquipmentDetailContent } from './equipment-detail-types.ts';

export const industrialEquipmentDetails: readonly EquipmentDetailContent[] = [
  {
    equipmentId:'chiller',
    heading:['Melbourne chiller services','墨尔本冷水机组服务'],
    subtitle:['Air-cooled and water-cooled chiller maintenance, heat-pump plant repairs and staged replacement.','风冷、水冷与热泵冷热水主机维保、低流量报警检修及分阶段换新。'],
    intro:['We service, diagnose and replace chillers serving Melbourne buildings and industrial facilities. Our assessment connects the unit with its water circuits, heat rejection and controls. We establish the operating conditions behind a complaint before proposing work, so the facility can compare the repair scope, interruption and future maintenance needs.','我们为墨尔本楼宇及工业设施提供冷水机组维保、故障诊断和设备更新。评估时把主机、水路、散热及控制联系起来，先确认故障背后的运行条件，再提出作业方案，便于设施团队比较维修范围、停机影响和后续维护投入。'],
    sections:[
      {
        id:'repairs',
        title:['Chiller alarms, low flow and loss of capacity','冷水机报警、低流量与制冷能力下降的诊断'],
        intro:['A stopped chiller can be responding to a problem elsewhere in the plant. We review the alarm sequence, affected loads and available operating history before deciding which circuit needs attention.','主机停机可能与配套系统条件有关。我们先核对报警顺序、受影响负荷及现有运行记录，再判断需要检修的回路。'],
        work:[
          {title:['Water-flow evidence and the cooling load','水流依据与实际负荷'],text:['We compare water temperatures, pressure readings and available flow evidence with pump operation, valve positions and strainer condition. A pump run signal alone does not prove the required flow through the evaporator. These checks help separate a water-side restriction or instrument issue from a fault within the chiller.','我们将水温、压力和可用流量依据与水泵运行、阀位及过滤器状态对照。水泵运行信号需要结合蒸发器实际供水条件判断，便于区分水侧阻力、仪表问题和主机故障。']},
          {title:['Heat rejection and equipment controls','散热条件与设备控制'],text:['On air-cooled plant we assess condenser coils, fans and the outdoor airflow path. On water-cooled plant we review the condenser-water circuit and its relationship with the unit. We connect field observations with control commands and alarm history before defining parts, refrigerant-side work or associated plant repairs.','风冷设备会检查冷凝盘管、风机及室外气流路径；水冷设备会结合冷却水回路评估散热。现场表现会与控制指令、报警记录一起分析，再界定部件、冷媒侧或关联设备的维修范围。']}
        ],
        benefit:['A diagnosis tied to plant conditions helps the client avoid replacing a major component while the underlying flow or heat-rejection problem remains.','把诊断与系统工况对应起来，有助于避免更换大部件后，原有水流或散热问题仍然存在。'],
        keywordIds:['I10','I11','I12','I13','I14']
      },
      {
        id:'maintenance',
        title:['Planned chiller maintenance with operating records','结合运行记录安排冷水机组计划维保'],
        intro:['Our maintenance scope reflects the particular chiller type, its duty, service history and the access available at the site.','维保范围结合主机类型、设备工况、服务历史及现场检修条件确定。'],
        work:[
          {title:['Tasks matched to the installed plant','按已安装设备确定维护项目'],text:['We assess accessible coils, fans, water-side connections, sensors and operating protections as relevant to the unit. Heat-pump heating modes are considered where fitted. Tasks involving cooling-tower water treatment or other specialist plant are identified separately, keeping responsibility and the maintenance budget clear.','我们按具体机型检查可维护盘管、风机、水侧接口、传感器及运行保护；具备热泵制热功能的主机结合相应模式评估。涉及冷却塔水处理等专门工作时会单独列明责任和费用范围。']},
          {title:['Comparable readings and follow-up priorities','可比运行读数与后续工作重点'],text:['Where operating conditions permit, we record the relevant loaded readings and the conditions in which they were taken. Findings are connected to the equipment number and the work completed. This gives the facilities team a practical basis for spotting a change in performance and prioritising further investigation.','在现场工况允许时，我们记录相关带负荷读数及测量条件，并将发现和已完成工作对应到设备编号。这样的记录便于设施团队比较性能变化，并安排后续检查的先后顺序。']}
        ],
        benefit:['Useful records make subsequent service more focused and help the site plan corrective work before it becomes another unplanned interruption.','可沿用的记录让下一次维护更有针对性，也便于现场提前安排修复工作。'],
        keywordIds:['I10','I11','I12']
      },
      {
        id:'replacement',
        title:['Chiller replacement, installation and return to service','冷水机组更换安装与恢复运行'],
        intro:['We assess the complete changeover route before agreeing a replacement, including how the old unit leaves the building and how the new plant will be maintained.','更换方案会先评估完整拆装路径，包括旧机移出、新机就位以及日后维护条件。'],
        work:[
          {title:['Connections, lifting and the shutdown window','水路接口、吊装与停机窗口'],text:['We review the required duty, hydraulic connections, pipe condition, electrical and control interfaces, lifting access and isolation arrangements. Reusing existing connections depends on their condition and suitability for the proposed unit. Staged work is considered with the facility where the plant arrangement allows it.','我们核对所需工况、水路接口、配管状态、电源和控制接口、吊装通道及隔离安排。原有连接是否沿用，会按状态和新机适配情况判断；系统条件允许时，与设施团队讨论分阶段实施。']},
          {title:['Commissioning within the agreed scope','按约定范围完成调试'],text:['The commissioning plan covers the unit’s required water-flow proof, operating protections and the connected control response. We verify operation in the available load conditions and explain any checks that require a later visit. This keeps the handover aligned with what has actually been demonstrated on site.','调试计划涵盖设备要求的水流证明、运行保护及关联控制响应。我们在可用负荷下复核运行，并说明需要另择工况补做的检查，使交付依据与现场已验证的内容一致。']}
        ],
        benefit:['Considering access and interfaces at quotation stage reduces the risk of extra dismantling and makes future servicing more practical.','在报价阶段考虑拆装通道和接口，有助于减少临时追加拆改，也让后续检修更容易安排。'],
        keywordIds:['I13','I14']
      }
    ],
    quote:{
      title:['A chiller quotation connected to the whole plant','把主机与配套系统一起纳入报价范围'],
      text:['We distinguish diagnosis, chiller work and associated pump, control or heat-rejection work. The proposal identifies the access and operating conditions behind the scope, so maintenance or replacement options can be compared on the same basis.','我们区分诊断、主机作业及相关水泵、控制和散热工作，并说明范围所依据的进场与运行条件，便于在相同基础上比较维保或换新方案。'],
      points:[['Chiller type, duty, condition and the affected loads.','主机类型、工况、状态与受影响负荷。'],['Isolation, lifting, removal, interfaces and available shutdowns.','隔离、吊装、旧机移出、接口及可用停机时段。'],['Commissioning records and any separately coordinated specialist work.','调试记录及需另行协调的专门作业。']]
    },
    handover:{
      title:['Operating evidence for ongoing chiller maintenance','为后续主机维护留下运行依据'],
      text:['We record the work, relevant readings and control changes, together with the conditions of the completed checks. Outstanding dependencies remain visible in the handover rather than being hidden by the disappearance of an alarm.','我们记录已完成工作、相关读数和控制变更，并注明检查工况。尚待处理的关联条件会在交付中说明，便于后续持续跟进。'],
      checks:[['Equipment identification and repair or replacement details.','设备编号及维修、更换明细。'],['Water-flow, protection and control checks within the agreed scope.','约定范围内的水流、保护及控制检查。'],['Further maintenance priorities and access requirements.','后续维护重点与检修条件。']]
    }
  },
  {
    equipmentId:'pumps',
    heading:['Melbourne HVAC water pump services','墨尔本暖通空调水泵服务'],
    subtitle:['Chilled-water, heating hot-water and condenser-water pump repairs, replacement and duty/standby checks.','冷冻水、采暖热水和冷却水泵维修更换，机械密封、振动与主备切换检查。'],
    intro:['We install, repair and maintain circulation pumps on Melbourne building and industrial HVAC systems. We identify the circuit and the duty before proposing work. Our assessment considers the pump, valves, water condition, control demand and connected equipment, helping the client address a recurring circulation problem as well as the visibly damaged part.','我们为墨尔本楼宇及工业暖通系统提供循环泵安装、维修和维护。作业前先确认回路用途和设备工况，再结合水泵、阀门、水路状态、控制需求及关联设备评估，既处理可见损坏，也查明反复出现的循环问题。'],
    sections:[
      {
        id:'repairs',
        title:['Pump leaks, vibration and low differential pressure','水泵漏水、振动及低压差的检修'],
        intro:['The same symptom can have different causes across a chilled-water loop, a heating hot-water loop and a condenser-water loop. We establish which function has been affected first.','冷冻水、采暖热水与冷却水回路中，相似故障表现可能来自不同条件。我们先确认受到影响的系统功能。'],
        work:[
          {title:['Mechanical condition and the surrounding circuit','机械状态与周边水路条件'],text:['We assess seals, bearings, couplings, supports and operating observations as relevant to the complaint. Valve positions, strainers, air in the circuit and flow restrictions are considered alongside the pump. This helps distinguish a damaged component from a system condition that could shorten the life of its replacement.','我们按故障检查密封、轴承、联轴器、支撑及运行表现，并同时核对阀位、过滤器、回路空气和水流阻力，区分部件损坏与可能继续影响新部件使用的系统条件。']},
          {title:['Pressure and flow in the affected branches','受影响支路的压力与供水'],text:['We compare available pressure and flow evidence with the central supply and affected terminal units. A complaint at one fan coil may involve its local valve or branch rather than the central pump. Findings are connected to the actual circuit so the repair scope and the responsible equipment are clear.','我们将可用压力、流量依据与中央供水及受影响末端对照。某台风机盘管异常也可能来自局部水阀或支路，我们会按实际回路明确需要检修的设备和范围。']}
        ],
        benefit:['Checking the circuit as well as the pump helps reduce repeat seal work, unnecessary pump changes and unresolved complaints at the end of the system.','水泵与回路一起检查，有助于减少反复修密封、无效换泵及远端区域持续报修。'],
        keywordIds:['I15','I16','I18','G15']
      },
      {
        id:'optimisation',
        title:['VSD response, primary/secondary pumping and standby operation','变频响应、一次二次泵与备用运行核验'],
        intro:['We relate pump commands to the water-system arrangement, rather than assessing a drive display in isolation.','我们结合水系统布置核对水泵控制指令及实际响应。'],
        work:[
          {title:['Control demand and field response','控制需求与现场响应'],text:['We compare speed commands, run feedback, alarms and relevant pressure measurements. Primary and secondary pumps are assessed against their respective duties. Where poor terminal performance is reported, we consider the branch valves and the available central supply before recommending a change to pump speed or control settings.','我们对照转速指令、运行反馈、报警和相关压力测量，并按各自职责评估一次泵与二次泵。末端表现不佳时，会先结合支路阀门和中央供水条件，再确定是否需要调整转速或控制设置。']},
          {title:['Duty/standby changeover in an agreed window','在约定窗口核验主备切换'],text:['We establish whether the sequence requires standby substitution or pumps running together as load increases. Within the agreed test window, we review availability, changeover, recovery and the connected system response. Existing protections and the facility’s operational restrictions remain part of the test plan.','我们先明确控制逻辑属于备用替换，还是随负荷增加并联加泵，再在约定窗口核对可用状态、切换、恢复及关联系统响应。既有保护与现场运行限制会纳入测试安排。']}
        ],
        benefit:['The client receives a clearer view of available pumping capacity and the conditions on which a dependable changeover relies.','这样的核验便于设施团队了解泵组可用能力，以及可靠切换所依赖的条件。'],
        keywordIds:['I17','I18','G16']
      },
      {
        id:'replacement',
        title:['Pump installation and replacement matched to the system duty','结合系统工况安排水泵安装与更换'],
        intro:['We match a replacement to the required flow and pressure duty, circuit arrangement and maintenance access. Motor power alone does not define the proposed selection.','替换水泵会结合所需流量和压力工况、回路布置及维护空间选配。'],
        work:[
          {title:['Isolation and mechanical interfaces','隔离条件与机械接口'],text:['We assess the connections, supports, space for seals or bearings and the route for removing the old equipment. The scope identifies draining, refilling, venting and control or electrical coordination. Existing pipework and valves are considered for condition and suitability before their reuse is agreed.','我们评估接口、支撑、密封和轴承检修空间，以及旧设备移出路径。范围会列明排水、补水、排气及控制、电气配合，原有管路和阀门是否沿用则按状态与适用性确认。']},
          {title:['Reinstatement and operation after the work','恢复水路与完工后运行复查'],text:['After the agreed work, we check leakage, relevant pressures, running condition and control response under the available load. A useful handover links those readings to the circuit and the work completed. Any further balancing or system issue found during reinstatement is explained before additional work is proposed.','完工后在可用负荷下检查密封、相关压力、运行状态及控制响应，并将读数与所属回路、已完成工作对应。恢复过程中发现其他平衡或系统问题，会在提出追加工作前说明依据。']}
        ],
        benefit:['Planning removal and future maintenance access can reduce repeated dismantling and make later service interruptions easier to organise.','提前考虑拆换及维护空间，有助于减少反复拆装，也便于日后安排检修时段。'],
        keywordIds:['I15','I16']
      }
    ],
    quote:{
      title:['Pump quotations that identify the circuit and interfaces','按所属回路与接口明确水泵报价'],
      text:['We separate pump repair or replacement from the associated valve, drive and water-circuit work. The quotation identifies the operating duty, isolation conditions and restoration checks so the facility can compare the complete scope.','我们将水泵维修或更换与相关阀门、变频器及水路工作分别列明，说明工况、隔离条件和恢复核验项目，便于比较完整范围。'],
      points:[['CHW, HHW or condenser-water duty and the affected equipment.','冷冻水、采暖热水或冷却水用途及受影响设备。'],['Pump condition, connections, supports and service access.','水泵状态、接口、支撑及维护通道。'],['Isolation, reinstatement, controls and agreed operating checks.','隔离、恢复水路、控制及约定运行检查。']]
    },
    handover:{
      title:['A pump handover the next technician can use','可供后续维护沿用的水泵交付记录'],
      text:['We record the equipment, work performed and available operating evidence. The record distinguishes mechanical repairs from system adjustments and identifies any remaining circuit conditions needing attention.','我们记录设备、已完成工作和可用运行依据，区分机械维修与系统调校，并注明仍需关注的水路条件。'],
      checks:[['Leakage, running condition and relevant pressure observations.','密封、运行状态及相关压力记录。'],['Drive response and changeover tests included in the scope.','约定范围内的变频响应及主备切换测试。'],['Service access and remaining valve, strainer or circuit work.','维护空间及后续阀门、过滤器或回路工作。']]
    }
  },
  {
    equipmentId:'plant-room',
    heading:['Melbourne plant room maintenance','墨尔本中央机房整体维保'],
    subtitle:['Planned HVAC plant maintenance, asset-based service reports, duty/standby testing and coordinated shutdowns.','暖通机房计划维保、设备台账与服务报告、主备测试及停机作业协调。'],
    intro:['We organise central-plant maintenance for Melbourne commercial and industrial properties around connected equipment and the services the building needs to retain. Chillers, pumps, valves, air-side plant and controls are assessed as parts of the same operating arrangement. The scope identifies access, shutdowns, records and follow-up responsibilities before the maintenance programme begins.','我们围绕设备之间的关系，以及建筑需要维持的运行功能，为墨尔本商业和工业物业安排中央机房维保。主机、水泵、阀门、空气侧设备及控制作为关联系统评估，并在计划开始前明确通道、停机、记录和后续责任。'],
    sections:[
      {
        id:'maintenance',
        title:['A maintenance programme based on the equipment register','以设备台账为基础的机房维保计划'],
        intro:['A useful plant programme explains which assets are covered and how findings will be followed through. We establish that baseline with the site team.','有效的机房计划需要清楚列明所含设备及异常的后续安排，我们会与现场团队一起建立这一基础。'],
        work:[
          {title:['Equipment duty, history and access','设备职责、历史与检修条件'],text:['We review equipment identification, previous service records, operating hours, condition and access limitations. Proposed tasks and frequency reflect the installed plant and manufacturer requirements. The programme distinguishes routine checks from corrective work, so a maintenance agreement does not leave significant repairs hidden within a general description.','我们核对设备编号、服务历史、运行时长、状态及进场限制，按实际设备和厂家要求确定项目与频次。计划会区分例行检查与修复工作，使维保协议的范围更容易比较。']},
          {title:['Clear interfaces between maintenance responsibilities','明确不同维护责任的接口'],text:['The scope identifies the included mechanical and control tasks, reporting needs and specialist work coordinated through other parties. Where cooling towers or heat-rejection plant are involved, the equipment circuit and water-treatment responsibility are recorded separately. This gives the facility a clearer view of what each visit will cover.','范围会列明机械和控制项目、报告要求及由其他项目方配合的专门作业。涉及冷却塔或散热设备时，设备回路和水处理责任分别记录，便于设施团队了解每次服务涵盖什么。']}
        ],
        benefit:['An asset-based scope makes expenditure and service coverage more transparent, while preserving a clear route for work outside the routine programme.','按设备定义的范围让投入与服务覆盖更透明，也便于处理例行计划之外的工作。'],
        keywordIds:['I04','I32']
      },
      {
        id:'repairs',
        title:['Connected plant checks and recurring fault investigation','关联机房设备检查与反复故障排查'],
        intro:['We connect an alarm or comfort complaint with the plant and circuits serving the affected area.','我们把报警或使用区域的异常，与服务该区域的设备和回路对应起来。'],
        work:[
          {title:['Heat source, pumping and terminal response','冷热源、输送与末端响应'],text:['We compare available main-unit data with pump operation, valve response, water-side readings and affected air-side equipment. Heat rejection is checked in its own circuit. This helps identify whether the lost function belongs to one asset or depends on conditions elsewhere in the plant before separate visits and parts are arranged.','我们对照主机数据、水泵运行、阀门响应、水侧读数及受影响空气侧设备，并在所属回路检查散热条件，判断功能异常属于单台设备，还是受到其他机房条件影响，再安排人员、部件及作业。']},
          {title:['Records that carry an investigation forward','让故障记录支持后续处理'],text:['Findings, replaced parts and agreed control changes are tied to equipment numbers. Unresolved dependencies and checks that could not be completed while the building was operating remain visible in the report. The next service visit can continue from that evidence rather than repeat the same initial investigation.','发现、换件和约定控制变更会对应设备编号。未解决的关联问题，以及建筑运行时无法完成的检查会记入报告，使下一次维护能够沿用现有证据继续处理。']}
        ],
        benefit:['Following the system relationships helps coordinate related work and can reduce repeat attendance for symptoms that share the same underlying cause.','沿系统关系排查便于集中安排关联工作，有助于减少围绕同一原因反复上门。'],
        keywordIds:['I04','I32']
      },
      {
        id:'optimisation',
        title:['Standby capacity and planned shutdown coordination','备用能力与计划停机作业协调'],
        intro:['Maintenance that affects operating plant is planned around the available backup, affected loads and the conditions for returning equipment to service.','涉及运行中设备的维保，会结合可用备用能力、受影响负荷及恢复运行条件安排。'],
        work:[
          {title:['Duty/standby tests with the facility','与设施团队配合主备运行测试'],text:['We establish the intended changeover sequence, including whether pumps substitute for one another or run together as demand rises. Within an agreed test window, we review availability, feedback, alarms and the system response through changeover and recovery. The building’s existing safety functions and operational restrictions remain in place.','我们确认预期切换逻辑，包括水泵互为备用或随需求并联运行，在约定窗口核对可用状态、反馈、报警以及切换和恢复过程中的系统响应。测试配合建筑既有保护和运行限制。']},
          {title:['A staged path through corrective work','分阶段完成修复与更新'],text:['We group tasks by isolation needs, access and their impact on other assets. The work plan identifies who coordinates each interface and which conditions must be checked before restoration. Where a temporary operating arrangement is proposed, its scope and limitations are agreed with the facility before work starts.','我们按隔离、通道及对其他设备的影响组织工作，并明确接口协调方与恢复前检查条件。如需临时运行安排，会在开工前与设施团队确认范围和适用限制。']}
        ],
        benefit:['The site can plan work with a clearer understanding of what remains available and what evidence will support a controlled return to normal operation.','这样的安排便于现场了解作业期间仍可使用的功能，以及恢复常规运行所需的核验依据。'],
        keywordIds:['I17','I32']
      }
    ],
    quote:{
      title:['A defined plant-room maintenance agreement','范围清楚的中央机房维保协议'],
      text:['We set out covered equipment, planned tasks, records and the response to findings. Shutdown-dependent work and separately coordinated duties are identified so the facility can assess the agreement against its operating priorities.','我们列明设备、计划项目、记录及异常跟进方式，并注明依赖停机完成的工作和另行配合的责任，便于设施团队结合运营重点评估协议。'],
      points:[['Equipment register, service frequency and reporting requirements.','设备台账、服务频次及报告要求。'],['Access, isolation, standby arrangements and shutdown windows.','进场、隔离、备用安排及停机窗口。'],['Corrective work, parts and specialist responsibilities distinguished from routine maintenance.','与例行维保分开的修复、部件及专门责任。']]
    },
    handover:{
      title:['Plant records that support the next maintenance cycle','支持下一轮维保的机房记录'],
      text:['We connect completed tasks and observations to the assets and identify unresolved dependencies. The facility receives a record of the agreed checks and priorities for further work.','我们将已完成项目和观察对应设备，注明未解决的关联条件，并交付约定检查结果与后续工作重点。'],
      checks:[['Asset-specific findings, work and relevant operating readings.','按设备记录的发现、作业及相关运行读数。'],['Changeover and restoration checks completed in the agreed window.','约定窗口内完成的切换及恢复检查。'],['Open items, access requirements and the proposed next service scope.','待办事项、进场要求及下一次服务范围。']]
    }
  },
  {
    equipmentId:'cleanroom',
    heading:['Melbourne cleanroom HVAC services','墨尔本洁净车间暖通服务'],
    subtitle:['Controlled-area air handling, filtration, room-pressure checks and coordinated mechanical maintenance.','受控区域空气处理、过滤与房间压差检查，以及配合生产安排的设备维保。'],
    intro:['We maintain and repair the mechanical HVAC equipment and controls serving existing cleanrooms and controlled production areas in Melbourne. We establish the site’s environmental requirements and responsibilities before agreeing the work. Temperature, humidity, filtration, airflow and room pressure are considered together, with the affected area’s operating and production constraints reflected in the service plan.','我们为墨尔本既有洁净室和受控生产区域提供机械暖通设备及控制系统维护、检修。作业前先确认现场环境要求与责任分工，把温湿度、过滤、气流及房间压差一起评估，并将生产和运行限制纳入服务安排。'],
    sections:[
      {
        id:'assessment',
        title:['HVAC equipment and the controlled environment it serves','暖通设备与受控环境要求的对应评估'],
        intro:['The equipment scope starts with the purpose of the area and the performance criteria already established for the site.','设备范围从区域用途及现场已确定的运行指标出发。'],
        work:[
          {title:['Air paths, filters and available records','气流路径、过滤配置与现有记录'],text:['We review the air-handling plant, filter arrangement, supply and return routes, sensors and operating history. Where specified components such as HEPA filters are installed, their access and maintenance requirements are assessed against the actual system. Changes in partitions, equipment or room use are considered where they affect the intended airflow arrangement.','我们核对空气处理设备、过滤配置、送回风路径、传感器及运行历史。设有项目指定高效过滤器等部件时，会按实际系统评估维护通道和要求，并关注隔断、设备或用途变化对既定气流的影响。']},
          {title:['Responsibilities for equipment and acceptance','设备作业与环境验收责任'],text:['We identify the mechanical and control work included in the proposal and the environmental tests coordinated through other project parties. Equipment maintenance does not establish a cleanroom classification or validate a production process. The agreed interfaces make it clear how maintenance, specialist testing and the site’s acceptance activities fit together.','我们明确报价中的机械与控制作业，以及由其他项目方配合的环境测试。设备维护与洁净环境等级确认、生产工艺验证分别界定，便于协调维保、专门测试和现场验收。']}
        ],
        benefit:['Clear scope and responsibility help the facility plan the work without confusing equipment restoration with a broader environmental acceptance requirement.','明确范围与责任，有助于设施团队同时安排设备恢复及项目所需的环境验收。'],
        keywordIds:['I26']
      },
      {
        id:'maintenance',
        title:['Cleanroom HVAC maintenance around production and access','配合生产与进场条件的洁净区域暖通维保'],
        intro:['We agree access, isolation and work-area protection with the site contact before opening or servicing equipment connected to a controlled area.','对接受控区域的设备开检前，我们会与现场联系人商定进场、隔离及工作区域保护。'],
        work:[
          {title:['Filters, fans, coils and drainage','过滤、风机、盘管与排水'],text:['Maintenance tasks follow the installed equipment and the site’s procedures. We consider filter loading, accessible fans and coils, drainage and the condition of seals or air paths within the agreed work. Access for removing service parts is reviewed so routine maintenance does not repeatedly require unnecessary disturbance to the surrounding area.','维护按设备及现场流程开展，结合约定范围检查过滤负荷、可维护风机和盘管、排水，以及密封和气流路径。我们也评估部件拆取条件，使例行维护尽量减少对周边区域的反复拆动。']},
          {title:['Condition-based follow-up and coordination','按设备状态跟进关联工作'],text:['Findings are recorded against the relevant asset and affected area. Restricted filters, air leakage or changes to airflow are considered with the connected equipment before further work is proposed. Where intervention could affect environmental testing or production release, that dependency is discussed with the facility as part of scheduling.','发现会对应相关设备和受影响区域。过滤阻力、漏风或气流变化会结合关联设备分析；可能影响环境测试或生产恢复安排的工作，会作为排期条件与设施团队协调。']}
        ],
        benefit:['Maintenance access and production dependencies considered early can make recurring service more predictable and help avoid repeated opening of controlled spaces.','提前考虑维护通道和生产配合，有助于让例行服务更有计划，减少受控空间反复开检。'],
        keywordIds:['I26']
      },
      {
        id:'repairs',
        title:['Airflow, pressure and control fault investigation','气流、压差与控制异常的关联诊断'],
        intro:['We relate a reported pressure or temperature change to equipment operation and available field evidence.','我们结合设备运行及可用现场依据，分析压差或温度变化。'],
        work:[
          {title:['Measurements and connected ventilation','测量依据与关联通风系统'],text:['We compare relevant readings with fan operation, filter condition, damper response and the surrounding air paths. Sensor or control faults are considered alongside mechanical restrictions. The investigation identifies which equipment work can address the complaint and which changes depend on a wider review of the controlled-area arrangement.','我们将相关读数与风机、过滤状态、风阀响应及周边风路对照，同时检查传感器、控制故障和机械阻力，明确能够处理本次异常的设备工作，以及需结合更大区域重新评估的条件。']},
          {title:['Restoration within the agreed verification scope','按约定核验范围恢复运行'],text:['Following repairs or component changes, we check the relevant operating and control functions under available conditions. Completed checks, settings and remaining limitations are recorded. Where the site requires subsequent classification, monitoring certification or process validation, those activities remain separately coordinated before the area is returned to its intended use.','维修或换件后，我们在可用条件下核对相关运行和控制功能，记录检查、设置及尚存条件。项目要求的等级确认、监测认证或工艺验证会另行协调，配合区域恢复预定用途。']}
        ],
        benefit:['A documented restoration helps the facility understand what the HVAC work has established and what further acceptance activities remain.','清楚的恢复记录便于设施团队了解暖通作业已确认的内容，以及后续仍需完成的验收。'],
        keywordIds:['I26']
      }
    ],
    quote:{
      title:['A cleanroom HVAC scope with clear interfaces','接口与责任清楚的洁净区域暖通报价'],
      text:['We identify the equipment, environmental operating requirements and the work requiring isolation. The proposal separates mechanical maintenance from specialist testing or process-related responsibilities, allowing the site to coordinate one complete work programme.','我们明确设备、环境运行要求及需隔离的工作，将机械维保与专门测试、工艺相关责任分别列明，便于现场统筹完整作业计划。'],
      points:[['Served area, installed equipment, filters and available operating records.','服务区域、已安装设备、过滤配置及运行记录。'],['Access procedures, work-area protection and production windows.','进场流程、工作区域保护及生产配合时段。'],['Equipment checks and separately coordinated environmental acceptance.','设备核验及另行协调的环境验收。']]
    },
    handover:{
      title:['Traceable HVAC work for a controlled area','可追溯的受控区域暖通交付'],
      text:['The handover identifies the assets worked on, completed checks and agreed changes. It also records the dependencies relevant to restoring the area, so the facility has a clear basis for coordinating the remaining activities.','交付会注明作业设备、已完成检查和约定变更，并记录区域恢复所涉及的关联条件，便于设施团队继续协调后续事项。'],
      checks:[['Completed mechanical work, replaced parts and control settings.','已完成机械作业、换件及控制设置。'],['Operating observations and the conditions of the checks.','运行观察及检查时的现场条件。'],['Outstanding specialist tests or site acceptance interfaces.','尚待完成的专门测试或现场验收接口。']]
    }
  },
  {
    equipmentId:'air-distribution',
    heading:['Melbourne air handling and distribution services','墨尔本空气处理与送风系统服务'],
    subtitle:['Industrial airflow diagnosis, supply and return duct repairs, damper checks and measured system balancing.','工业送回风诊断、风管修复、风阀检查与按测量结果开展的风量调校。'],
    intro:['We repair, maintain and adjust air handling and distribution systems serving Melbourne industrial and larger commercial spaces. Our assessment follows the air from the equipment through ducts and terminals and back to the unit. We use the affected area’s operating conditions and relevant measurements to define the work, keeping the proposal focused on usable comfort and practical future access.','我们为墨尔本工业及大型商业空间提供空气处理与输送系统维修、维护及调校。评估沿机组、风管、末端和回风路径开展，结合使用区域工况与相关测量界定工作，使方案围绕实际使用效果及日后维护条件。'],
    sections:[
      {
        id:'repairs',
        title:['Weak supply air, uneven delivery and return-air restrictions','送风弱、风量不均与回风受限的诊断'],
        intro:['Main equipment can be running while occupied areas receive insufficient air. We investigate the delivery path and the available cooling together.','主设备运行时，使用区域仍可能风量不足。我们会把输送路径与可用冷量一起检查。'],
        work:[
          {title:['Airflow evidence from the plant to the outlets','从机组到风口的风量依据'],text:['We compare the affected outlets with reference areas and assess fan operation, filters, dampers, duct condition and return paths. Measurements within the agreed access and scope help locate restrictions or leakage. Air movement at a grille alone does not establish the required delivery across the whole area or the equipment’s operating duty.','我们将受影响风口与参照区域比较，检查风机、过滤、风阀、风管及回风路径，并在约定进场和范围内通过测量定位阻力或漏风。风口有风仍需结合整个区域的输送情况及机组工况判断。']},
          {title:['Building changes and the air available at source','建筑变化与冷源侧条件'],text:['Altered partitions, doors, occupancy and equipment can change how a space uses air. We consider these conditions alongside the air-handling unit and available cooling. The findings distinguish a distribution repair from a source-capacity or wider ventilation issue before an equipment change or duct alteration is proposed.','隔断、门、人员和设备变化可能影响区域风路。我们将这些条件与空气处理设备及可用冷量一起评估，先区分输送修复、冷源能力或更大通风问题，再提出换机或风管改造范围。']}
        ],
        benefit:['Tracing the complete air path helps direct spending to the restriction or system condition responsible for the complaint.','沿完整风路排查，有助于把投入用于造成使用异常的具体阻力或系统条件。'],
        keywordIds:[]
      },
      {
        id:'installation',
        title:['Ductwork, dampers and air-side component repairs or replacement','风管、风阀及空气侧部件的修复与更换'],
        intro:['We scope air-side work around the installed system, the space it serves and the access required to complete and maintain the alteration.','空气侧作业会结合既有系统、服务空间，以及施工和后续维护所需通道确定范围。'],
        work:[
          {title:['Joints, supports and cold-surface insulation','接缝、支撑与冷表面保温'],text:['For agreed duct repairs, we assess joints, supports, insulation and the vapour barrier around cold surfaces. Fan, coil or damper work is coordinated with the connected air-handling plant. The proposal identifies any ceiling opening or access work rather than leaving it to be discovered when the repair begins.','风管修复会评估接缝、支撑、保温及冷表面防潮层，风机、盘管和风阀作业则配合关联机组。涉及吊顶开口或通道处理时，会在方案中明确，便于提前安排。']},
          {title:['Service openings and building interfaces','检修口与建筑接口'],text:['We retain practical access to filters, dampers, actuators and serviceable equipment where the installation allows. Changes to supply or return paths are assessed with the building’s use. Specialist exhaust or a new ventilation duty is defined separately from a comfort-cooling duct repair so the work addresses the correct requirement.','在安装条件允许时，我们保留滤网、风阀、执行器及可维护设备的检修空间。送回风路径调整结合建筑用途评估，专用排风或新增通风任务与舒适空调风管维修分别界定。']}
        ],
        benefit:['Repair details and service access considered together can reduce repeated ceiling disruption during subsequent maintenance.','修复细节与维护空间一起考虑，有助于减少后续检修反复拆动吊顶。'],
        keywordIds:[]
      },
      {
        id:'optimisation',
        title:['Measured balancing and verification under normal operating conditions','按测量结果调校，并在常用工况下复核'],
        intro:['We plan adjustments from the measured and observed conditions of the system, with the affected zones and operating sequence kept in view.','调校结合系统测量和运行观察开展，同时考虑受影响分区及控制顺序。'],
        work:[
          {title:['Airflow adjustments with the system response in view','结合系统响应调整风量'],text:['We assess the relationship between fan duty, filter loading, damper position and the relevant zone demands before making agreed changes. Where measurement is included, settings and readings are recorded together. This makes the result easier to review than an adjustment based only on how one outlet feels at one moment.','约定调整前，我们评估风机工况、过滤负荷、风阀位置与分区需求的关系。范围包括测量时，会将设置和读数一起记录，便于后续复查调校结果。']},
          {title:['Representative use and remaining limitations','有代表性的使用条件与后续安排'],text:['After a repair or adjustment, we check the affected areas in the available operating conditions. If equipment capacity, heat gain or a wider system change limits the outcome, we explain that finding before proposing further work. Maintenance recommendations reflect the components and access identified during the visit.','修复或调整后，我们在可用运行条件下复查相关区域。如效果受到设备能力、热负荷或更大系统变化限制，会先说明依据，再提出后续工作。维护建议结合本次查明的部件状态和检修条件安排。']}
        ],
        benefit:['A recorded adjustment gives the client a clearer basis for judging the improvement and for maintaining the system as the building’s use changes.','有记录的调校便于客户评估改善情况，也为建筑用途变化后的系统维护留下依据。'],
        keywordIds:[]
      }
    ],
    quote:{
      title:['Air-side quotations tied to the affected areas','围绕受影响区域界定空气侧报价'],
      text:['We distinguish investigation, component work, access and balancing. The scope identifies the available operating conditions and the measurements or records included, so the client can assess the proposed work against the actual comfort or airflow issue.','我们区分排查、部件作业、进场配套和风量调校，说明可用工况及包含的测量、记录，便于客户按实际使用问题评估范围。'],
      points:[['Air-handling equipment, duct routes and affected zones.','空气处理设备、风管路径及受影响分区。'],['Fans, dampers, insulation, ceiling access and proposed alterations.','风机、风阀、保温、吊顶检修及拟实施改造。'],['Agreed readings, balancing work and restoration checks.','约定读数、风量调校及恢复运行复查。']]
    },
    handover:{
      title:['Documented airflow work and settings','有记录的风路作业与运行设置'],
      text:['We record the repaired components and agreed settings, with relevant measurements where included. Remaining limitations and access needs are explained so future maintenance can build on the completed work.','我们记录修复部件、约定设置及范围内的相关测量，并说明尚存条件和进场需求，使后续维护可沿用本次成果。'],
      checks:[['Repairs and the zones or equipment affected.','已完成维修及对应分区、设备。'],['Relevant airflow or pressure readings and operating conditions.','相关风量、压力读数及运行条件。'],['Filter, damper and service-access requirements.','滤网、风阀及维护通道要求。']]
    }
  }
];
