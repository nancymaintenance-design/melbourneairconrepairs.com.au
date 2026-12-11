import type { Text } from './content.ts';
import type { AdviceEditorialRevision, AdviceTechnicalSource } from './advice-research-types.ts';

const section=(heading:Text,copy:Text)=>({heading,copy});

const drainInstallation:AdviceTechnicalSource={
  label:['Daikin · FTKM/FTXM wall-mounted installation and test items','Daikin · FTKM／FTXM 壁挂机安装与试运行项目'],
  url:'https://www.daikin.eu/content/dam/global-assets/DameaWebsite/ProductGroups/Wall-Mounted/FTKM-PVMK--RKM-PVMK--FTXM-PVMK--RXM-PVMK/FTKM-PVMK%2C%20RKM-PVMK%2C%20FTXM-PVMK%2C%20RXM-PVMK%20Intallation%20Manual%20EN-AR.pdf',
  kind:'manufacturer',supports:['Model-specific examples of drainage, insulation, mounting and trial-operation checks; the applicable equipment manual remains the reference.','用于核对排水、保温、固定及试运行项目的机型示例；实际作业仍以对应设备手册为依据。']
};
const leakCauses:AdviceTechnicalSource={
  label:['Trane · Why is my mini split leaking water?','Trane · 分体机室内漏水原因'],
  url:'https://www.trane.com/residential/en/resources/troubleshooting/ductless-systems/mini-split-leaking-water/',kind:'manufacturer',
  supports:['Distinguishes condensate restrictions, damaged trays, icing and installation-related leaks.','区分冷凝排水受阻、接水盘损坏、结冰及安装相关漏水。']
};
const pumpDiscussion:AdviceTechnicalSource={
  label:['Heating Help · Mini Split Condensate Pump discussion','Heating Help · 分体机冷凝水泵讨论'],
  url:'https://forum.heatinghelp.com/discussion/170348/mini-split-condensate-pump',kind:'forum',
  supports:['A field-discussion prompt about short cycling and discharge routing, not a pump-selection or installation standard.','提供水泵短周期与排放路径的现场讨论线索，不作为选泵或安装标准。']
};
const zoneManual:AdviceTechnicalSource={
  label:['Mitsubishi Electric · PAC-ZC zone-controller installation manual','Mitsubishi Electric · PAC-ZC 分区控制器安装手册'],
  url:'https://www.mitsubishielectric.com.au/wp-content/uploads/2022/03/Installation_Manual-Zone_Controller_IM.pdf',kind:'manufacturer',
  supports:['Compatible controller examples covering dampers, sensors, common/spill zones and test runs; arrangements vary by model.','用于核对风阀、传感器、公共／泄压分区及试运行的兼容控制器示例；不同机型的布置并不相同。']
};
const roomDiscussion:AdviceTechnicalSource={
  label:['Whirlpool · No air in one room discussion','Whirlpool · 单房间无风讨论'],url:'https://forums.whirlpool.net.au/thread/360mxm53',kind:'forum',
  supports:['Shows why a room-level complaint needs investigation of the branch and damper before assuming whole-system replacement.','提供单房间故障先核对支路与风阀、再讨论整机更换的现场讨论线索。']
};
const maintenanceGuide:AdviceTechnicalSource={
  label:['Mitsubishi Electric Australia · What a professional service covers','Mitsubishi Electric Australia · 专业保养项目说明'],
  url:'https://www.mitsubishielectric.com.au/blog/signs-that-its-time-to-service-your-air-conditioner/',kind:'manufacturer',
  supports:['Service categories include filters, fans, coils, drains and operating checks; scope depends on the installed system.','保养类别涵盖滤网、风机、盘管、排水与运行检查，具体范围取决于已安装系统。']
};
const faultResearch:AdviceTechnicalSource={
  label:['Kim et al. · Residential heat-pump cooling faults, NISTIR 7350 (2006)','Kim 等 · 住宅热泵制冷故障研究，NISTIR 7350（2006）'],
  url:'https://www.nist.gov/publications/performance-residential-heat-pump-operating-cooling-mode-single-faults-imposed-nistir',kind:'paper',
  supports:['Laboratory research separates airflow, charge and circuit faults under stated conditions; it supplies no universal field threshold for inverter splits.','实验研究分别考察风量、冷媒量与回路故障；研究条件不能直接作为所有变频分体机的现场阈值。']
};
const installationResearch:AdviceTechnicalSource={
  label:['Winkler et al. · Installation faults and energy use, Applied Energy (2020)','Winkler 等 · 安装故障与能耗研究，Applied Energy（2020）'],
  url:'https://research-hub.nlr.gov/en/publications/impact-of-installation-faults-in-air-conditioners-and-heat-pumps--2/',kind:'paper',
  supports:['Accessible author abstract identifies airflow and refrigerant-charge installation faults as research variables; U.S. stock results are not a local saving promise.','可访问的作者摘要把风量和冷媒量安装偏差列为研究变量；美国住宅模型结果不作为本地节能承诺。']
};
const commissioningGuide:AdviceTechnicalSource={
  label:['PNNL · Heat-pump quality installation and commissioning','PNNL · 热泵安装质量与调试指南'],
  url:'https://basc.pnnl.gov/resource-guides/heat-pump-quality-installation-and-commissioning',kind:'public',
  supports:['A technical framework for matching equipment, testing the installation and documenting control and distribution performance.','用于设备匹配、安装测试及控制与输配性能记录的技术框架。']
};
const replacementGuide:AdviceTechnicalSource={
  label:['ENERGY STAR · When is it time to replace?','ENERGY STAR · 设备何时值得评估换新'],
  url:'https://www.energystar.gov/saveathome/heating-cooling/replace',kind:'public',
  supports:['Frames repeat repairs, comfort and system condition as assessment factors; overseas age and savings figures are not applied to a Melbourne quotation.','把反复维修、舒适度与系统状态列为评估因素；不将海外年限或节省比例直接套用于墨尔本报价。']
};
const boardManual:AdviceTechnicalSource={
  label:['Daikin · RXSQ-TAVJU service diagnosis and PCB configuration example','Daikin · RXSQ-TAVJU 故障诊断与板卡配置示例'],
  url:'https://cdn.daikincloud.io/PIM/Assets/Documents/SM-RXSQ24-60TAVJU.pdf',kind:'manufacturer',
  supports:['A model-specific example distinguishing supply, sensors, communication and PCB faults, including capacity configuration after spare-board replacement.','用于区分供电、传感器、通讯及板卡故障的机型示例，也说明备用板卡换装后的容量配置要求。']
};

export const residentialArticleRevisions:readonly AdviceEditorialRevision[]=[
  {
    slug:'dripping',
    excerpt:['We trace indoor water marks through the tray, drain and pipe insulation, then assess airflow and icing where needed. The repair scope follows the confirmed cause and the access available in the property.','我们沿水迹、接水盘、排水管和配管保温追查原因，并按需要复核风量与结冰情况。维修方案同时考虑已确认的故障和物业内的检修条件。'],
    sections:[
      section(['We trace where the water first appears','我们先追查水迹的来源'],[
        'We establish whether water starts at the louvre, behind the casing or beside the wall penetration, and relate it to the operating mode and time in service. Those locations lead to different checks: a tray overflowing, a leaking connection, moisture forming on insulation or water entering from outside. We also distinguish normal outdoor drain discharge from an indoor leak. Before opening the unit, we consider protection of the room and whether water has affected adjacent finishes or electrical equipment, so access and any isolation can be planned appropriately.',
        '我们先核对水迹最早出现在出风口、机身背面，还是穿墙孔附近，再与运行模式和漏水出现时间对照。这些位置分别指向接水盘溢流、接头漏水、保温表面结露或外部进水等不同检查方向。制冷时水从指定室外排水口排出，与室内漏水需要分开判断。开盖前，我们还会考虑家具和饰面的保护，核对邻近电气设备是否受到影响，并据此安排检修通道及必要的隔离工作。'
      ]),
      section(['We follow the complete condensate route','我们核对整条冷凝水路径'],[
        'Our drainage inspection follows water from the collection tray to its intended outlet. A restriction at one accessible end does not tell us whether the concealed section has an adverse fall, a sag or a loose joint. Where a condensate pump is fitted, we assess the collector position, water-level control, discharge route and pump requirements together. Repeated starts are considered alongside how water collects and leaves the assembly, rather than taken as proof of a failed motor. We compare the arrangement with the relevant equipment instructions before defining the cleaning, pipework or component repair required.',
        '排水检查会从接水盘一直追查到指定出口。即使某个可达位置有堵塞，也不能据此排除隐藏管段的反坡、下垂或接头松动。装有冷凝水泵时，我们会一起核对集水装置的位置、水位控制、排放路线与水泵适用要求。反复启停需要结合水如何汇入和排出判断，不能单凭这一现象认定电机损坏。我们会对照实际布置及对应设备要求，再明确需要清理排水、调整管线还是维修部件。'
      ]),
      section(['Drainage and icing need different evidence','排水受阻与盘管结冰分别确认'],[
        'A leak that appears as ice melts needs a broader assessment than a blocked drain alone. We consider filter and coil condition, fan response and the available airflow before attributing icing to the refrigerant circuit. Operating conditions and model behaviour matter, particularly with variable-capacity equipment. We do not treat a single cold pipe or a brief temperature reading as a complete diagnosis. If further circuit investigation is justified, we explain the findings and scope separately from the drainage work, avoiding an unnecessary part or refrigerant recommendation.',
        '如果漏水集中出现在化冰时，检查范围就不能只停留在排水管。我们会先核对滤网、盘管、风机响应及可用风量，再判断是否有依据继续检查冷媒回路。变频设备的运行工况和对应机型特征尤其重要，单个管段偏冷或短时间的温度读数，不能代替完整诊断。如确需进一步检查回路，我们会把发现的问题与排水作业分别说明，避免在原因尚未确认时便提出换件或补充冷媒的建议。'
      ]),
      section(['We define cleaning and repair separately','清理与部件维修有明确边界'],[
        'Clearing debris may be sufficient when the drain is sound and the obstruction is the verified cause. A split tray, a damaged connection, deteriorated insulation or a pump fault needs a different repair proposal. We assess whether the affected component can be reached without damaging the casing or finishes and identify any concealed section that remains unverified. Cleaning is quoted for the accessible components and agreed level of dismantling. A deeper strip-down, replacement part or opening into a wall or ceiling is described as a separate scope before work proceeds.',
        '当管线本身完好、且堵塞已被确认为原因时，清理可能就是所需工作；接水盘开裂、接头损坏、保温失效或水泵故障，则需要不同的维修方案。我们会评估能否在保护外壳和饰面的前提下接近故障部件，并列明仍无法核实的隐藏管段。清洁报价会说明可达部件与约定拆解程度。更深层拆洗、配件更换，或对墙面、吊顶开口，会在施工前作为独立工作范围与使用方确认。'
      ]),
      section(['We plan access around the occupied room','结合在用房间安排进场与施工'],[
        'A bedroom wall unit, an apartment above another tenancy and an indoor head beside fitted cabinetry present different access and protection needs. We agree how the work area will be reached, which furniture or finishes need protection and where water from testing can discharge. Where a drain passes through shared or concealed space, we clarify the boundary of our work and any additional trade involvement. The quotation distinguishes diagnosis, confirmed repair, replacement components and reinstatement assumptions, allowing the customer to understand the likely disruption before a visit is booked.',
        '卧室壁挂机、公寓内机，以及紧邻定制柜体的设备，所需通道和保护措施并不一样。我们会确认作业区如何到达、哪些家具和饰面需要保护，以及测试排水的接纳位置。排水管经过共用或隐藏空间时，还会说明我们的作业边界，以及是否需要其他工种配合。报价中会区分诊断、已确认维修、替换部件及饰面恢复的适用条件，让客户在确定上门安排前，了解工作范围与可能影响。'
      ]),
      section(['We verify discharge and record the result','复核排水并留下可追溯记录'],[
        'After the agreed repair, we verify discharge at the intended outlet and revisit the original leak points during the operating conditions available on site. We check that covers and insulation disturbed by the work are restored appropriately. A short visit cannot reproduce every extended humid-day condition, so the record states what was tested and any remaining limitation. We also identify the accessible service points and recommend a maintenance scope related to the findings, helping a later visit distinguish a recurring drainage defect from a separate airflow or operating issue.',
        '完成约定维修后，我们会确认水流到指定出口，并在现场可实现的运行条件下复查原有漏水点，同时核对拆动过的外壳和保温是否妥善恢复。较短的上门时段未必能复现持续高湿天气下的所有情况，因此记录会明确测试内容与尚存限制。我们也会标注可达的维护位置，按实际发现提出后续保养范围，使下次检修能够分清是原排水问题反复，还是新的风量或运行异常。'
      ])
    ],sources:[leakCauses,drainInstallation,pumpDiscussion]
  },
  {
    slug:'control-board-replacement-checks',
    excerpt:['We separate supply, communication, sensor and connected-load faults before proposing a control board. The decision includes the correct part, configuration, underlying cause and the checks needed after replacement.','我们先区分供电、通讯、传感器及相连负载故障，再提出电控板维修方案，并一起核对配件匹配、配置要求、诱发原因与换装后的运行复核。'],
    sections:[
      section(['We establish what the controls stopped doing','我们先确认控制功能如何失常'],[
        'A blank controller, a unit that acknowledges a command without starting and a system that repeatedly resets do not imply the same failed part. We compare the reported event with the display, response of the connected units and any fault history available from that model. The indoor board, outdoor main board and inverter module have different responsibilities. We identify the actual indoor and outdoor combination before interpreting a code, and keep the initial diagnosis open until supply conditions, communication and relevant feedback have been considered together.',
        '控制器黑屏、收到指令却不启动，以及设备反复重启，并不意味着同一块部件损坏。我们会把报修经过与显示状态、相连机组响应，以及对应机型能够提供的故障记录对照。室内机主板、室外机主控板和变频模块各有不同作用，因此会先识别实际室内外机组合，再解释故障码。只有将供电条件、通讯和相关反馈一起核对，才有依据缩小诊断范围，不会把一个报警直接等同于整块电控板报废。'
      ]),
      section(['We follow the model-specific fault path','按对应机型分别核对信号与部件'],[
        'Our technical checks follow the relevant service information and are carried out within the applicable electrical and refrigeration work arrangements. We assess whether the control receives the intended command and whether sensor, communication and connected-load responses are plausible. A defective cable, connector, fan motor or supply condition can resemble a board fault and may also affect a new part if left unresolved. The quotation therefore separates the diagnostic evidence from an assumption that a replacement board will cure every symptom, and identifies any further investigation still required.',
        '技术检查会依据对应维修资料，并按适用的电气、冷媒作业责任安排进行。我们会核对控制器是否收到预期指令，以及传感器、通讯和相连负载的响应是否合理。线路、接头、风机电机或供电条件异常，都可能表现得像板卡故障，未解决时也可能影响新配件。因而报价会把诊断证据与换板假设分开说明，明确哪些故障已定位、哪些条件仍需进一步核实，避免以试换部件代替必要的判断。'
      ]),
      section(['We investigate why the failure occurred','确认故障部件，也追查相关原因'],[
        'Visible board damage can narrow the investigation, but we also consider the condition around it. Water ingress, contamination, heat, deteriorated connectors or a failed connected component may explain why the board stopped operating. We record the confirmed observation rather than attributing every damaged board to a power surge. Where the evidence points outside the air-conditioning assembly, we coordinate the appropriate investigation before recommissioning. Addressing a contributing condition forms part of the proposed repair, while unrelated defects and anything that could not be reproduced are listed separately.',
        '板卡可见损伤有助于缩小范围，我们也会检查其周边条件。进水、污染、散热环境、接头老化或相连部件故障，都可能与失效有关。记录会写明现场已确认的现象，不会把所有损坏笼统归因于电涌。线索指向空调设备之外时，我们会在复机前协调相应检查。已证实的诱发条件会纳入拟定维修范围；无关缺陷和未能复现的现象则单独列出，使配件更换与原因处理之间有清楚关系。'
      ]),
      section(['We match the part and its configuration','核对板卡版本与换装配置'],[
        'We use model, serial and approved-part information to confirm the intended replacement and any superseded revision. Similar appearance or a matching connector is not sufficient evidence of compatibility. Some systems require model-specific capacity, addressing or field settings after a spare board is fitted; the service manual provides an example of why configuration matters, not a universal procedure for every split system. We include the relevant set-up in the work scope and make any uncertainty about part availability, lead time or retained components clear before ordering.',
        '我们按型号、序列信息及认可配件资料核对替换件，包括被新版本取代的旧编号。外形相似或插头能够连接，并不足以证明兼容。部分系统装入备用板卡后，还需要按机型确认容量、地址或现场设置；维修手册中的相关示例说明了配置的重要性，并不代表所有分体机都使用同一流程。报价会包含适用的设定工作，并在采购前说明配件供应、交期或沿用部件方面尚待确认的条件。'
      ]),
      section(['We compare a defined repair with a changeover','用明确维修范围比较换新方案'],[
        'A board quotation should describe diagnosis, the approved component, fitting, configuration and operating verification as a coherent job. We also consider the condition of the compressor, coils, mounting and paired equipment, so an expensive electrical repair is not assessed in isolation from the rest of an ageing system. Where parts are no longer supported or another major defect is present, we can explain a changeover alternative. That comparison is based on the actual scope and property requirements; we do not use a fixed age or a generic percentage to decide for the customer.',
        '电控板报价应把诊断、匹配配件、安装、配置与运行核验作为完整工作说明。我们也会考虑压缩机、盘管、固定和配对机组状态，避免把较高费用的电气维修与整套老设备的状况割裂。配件已停止支持，或另有重大缺陷时，可一起说明换新选择。比较依据是实际范围和物业需求，不以一个固定年限或通用费用比例替客户作决定，也不会在只掌握报警代码时便确定整机必须更换。'
      ]),
      section(['We verify response after the repair','按原故障条件复核控制与运行'],[
        'Following replacement, we confirm the intended settings, controller response, communication between the paired units and the available cooling or heating operation. We revisit the condition that originally triggered the fault where it can be reproduced. Intermittent resets or faults dependent on weather, load or another connected unit may need longer observation, which is stated in the record. The handover identifies the fitted part and configuration work and distinguishes a completed repair from items awaiting further evidence, making later support more useful than a simple statement that the display now lights up.',
        '换装后，我们会核对适用设置、控制器响应、配对机组通讯，以及现场可实现的冷暖运行，并尽量复现最初触发故障的条件。依赖天气、负荷或其他相连机组的间歇故障，可能需要更长观察，这些限制会写入记录。交付资料会注明所装配件和配置工作，区分已完成维修与仍待证据确认的事项。这样后续支持能够沿着已有结果继续核查，而不是只留下显示屏已经亮起的简单结论。'
      ])
    ],sources:[boardManual,commissioningGuide,replacementGuide]
  },
  {
    slug:'split-system-not-cooling',
    excerpt:['We compare airflow, sensing, outdoor response and circuit behaviour before deciding why a split system has lost cooling. Any repair proposal follows the evidence available for that model and the conditions on site.','我们先对照风量、温度感应、室外机响应与回路表现，再判断分体机失冷原因，并以对应机型和现场工况下的证据确定维修范围。'],
    sections:[
      section(['We establish the cooling demand and response','先核对制冷需求与设备响应'],[
        'Our assessment begins with the operating mode, control demand and the way the indoor and outdoor units respond during the visit. A fan running in the room does not establish that the system is producing cooling, while a short pause or changing output can be part of normal control behaviour. We relate the complaint to room conditions, recent operation and any available fault history. This gives the subsequent tests a defined context and helps distinguish a loss of capacity from a control condition that is preventing the expected operation.',
        '检查会从运行模式、控制需求，以及到场时室内外机的响应开始。室内有风，并不能证明系统正在有效制冷；短暂停顿或输出变化，也可能属于设备正常控制过程。我们会把报修现象与室温、近期运行情况及可用故障记录联系起来，为后续测量建立明确工况。这样能够区分设备确实失去制冷能力，还是某项控制条件使它没有按使用方预期运行，避免尚未判断便直接提出补充冷媒。'
      ]),
      section(['We assess the air path before the circuit','先看空气侧，再解释回路数据'],[
        'We inspect the accessible filter, coil and fan condition and assess the delivery and return path. A restriction can change both comfort and the way the coil operates, so a temperature comparison without airflow context is incomplete. We relate the fan response and available airflow evidence to the room demand before deciding whether the refrigerant circuit needs further investigation. Weak cooling alone does not establish low refrigerant charge. The measurements are interpreted against the installed model, its operating mode and the load it is serving, so the proposed work addresses the supported cause.',
        '我们会检查可达的滤网、盘管和风机状态，同时评估送风与回风路径。气流受限既影响舒适度，也会改变盘管运行，因此脱离风量背景的温度比较并不完整。我们会把风机响应、可取得的风量证据与房间需求联系起来，再确定是否需要继续检查冷媒回路。制冷偏弱本身不能证明冷媒不足。测量会结合已装型号、运行模式及当时负荷解释，让后续工作针对有证据支持的原因。'
      ]),
      section(['We compare sensors, commands and outdoor operation','对照传感器、指令和室外机运行'],[
        'If delivery is reasonable but cooling remains weak, we compare the sensed temperature and control request with the outdoor unit’s actual response. Sensor location, communication and protection events can all influence output. We also consider outdoor air access and coil condition, particularly when a unit runs poorly during hot weather. An alarm is used to locate the relevant diagnostic branch, rather than as an automatic instruction to change a board or compressor. Findings that depend on a condition unavailable during the visit are recorded as limitations, not represented as a confirmed failure.',
        '风量大致正常而制冷仍弱时，我们会把温度感应和制冷请求与室外机实际响应对照。传感器位置、通讯及保护事件都可能影响输出；炎热天气表现不佳时，也会考虑室外通风和盘管状态。报警用于引导对应诊断方向，并不自动意味着要更换电控板或压缩机。某项判断依赖到场时无法实现的条件，我们会如实说明限制，不把尚未复现的情况写成已经确认的故障。'
      ]),
      section(['Circuit work follows a justified diagnosis','有依据后再确定冷媒回路作业'],[
        'Where the evidence warrants refrigerant-circuit investigation, we use the applicable service information and suitable operating conditions. A suspected charge problem requires consideration of the leak source, condition of the affected component and whether the rest of the system remains serviceable. We explain the distinction between diagnostic work and the proposed repair before extending the scope. Refrigerant work is arranged under the applicable responsibilities and is not presented as a routine top-up that replaces finding the reason for the loss of cooling.',
        '当现有证据支持继续检查冷媒回路时，我们会依据适用维修资料，在适合判断的工况下展开核查。怀疑冷媒量异常，还需要考虑泄漏来源、受影响部件状态，以及其余系统是否具备继续使用条件。扩大作业范围前，我们会说明诊断与拟定维修之间的区别。冷媒作业按适用责任安排，不会把补充冷媒当作例行处理，更不会以此代替寻找失冷原因所需的检查。'
      ]),
      section(['We quote the confirmed fault and site access','报价对应故障，也对应现场通道'],[
        'A sensor replacement at an accessible indoor unit is different from a concealed pipe repair or work at an elevated outdoor position. We allow for the actual access route, protection of finishes, the matched part and any further testing needed after the repair. If a major component is affected, the proposal also considers the paired unit’s condition and the practicality of a changeover. We separate confirmed tasks from provisional items so the customer can assess the recommendation without assuming the first diagnostic visit includes every possible repair.',
        '可达室内机的传感器更换，与隐藏配管维修或高位室外机作业，所需安排明显不同。我们会把进场路径、饰面保护、匹配配件，以及维修后还需完成的核验纳入报价。涉及较大部件时，也会考虑配对机组状态与换新的实施条件。已确认项目与暂定事项会分别列出，让客户能够理解建议的依据，而不会误以为首次诊断上门已经包含所有可能出现的维修。'
      ]),
      section(['We verify cooling under the available load','在可实现负荷下核验制冷效果'],[
        'At completion we revisit the original complaint through airflow, control response and cooling behaviour under the conditions available on site. We record the work, relevant readings and any retained limitation rather than relying only on a brief feeling of cold air at the outlet. When a defect developed over a long run period, we distinguish the checks completed during the visit from any agreed follow-up. Maintenance recommendations then address the actual findings, such as restricted air paths or drainage condition, instead of implying that cleaning alone cures every future cooling problem.',
        '完工时，我们会在现场可实现的条件下，从风量、控制响应和制冷表现重新核对原报修问题。记录会说明所做工作、相关读数及沿用条件，而不是仅凭风口短暂变凉便认定所有问题已经解决。故障若在长时间运行后才出现，会区分到场完成的核验与另行约定的跟踪。后续维护建议也会围绕实际发现，例如气流受限或排水状态，不会暗示清洗能够解决今后所有制冷故障。'
      ])
    ],sources:[faultResearch,maintenanceGuide,commissioningGuide]
  },
  {
    slug:'one-room',
    excerpt:['We compare the affected room with the equipment and rooms connected to it. Air delivery, return paths, controls and local heat load help us define a room-level repair without overlooking a shared-system fault.','我们把受影响房间与相连设备、其他区域一起比较，从送回风、控制及局部负荷判断维修范围，并兼顾系统共用部件可能存在的问题。'],
    sections:[
      section(['We identify what actually serves the room','先识别服务这个房间的设备'],[
        'We establish whether the room has an independent split, an indoor head sharing a multi-split outdoor unit or an outlet on a ducted zone. Those arrangements can produce the same comfort complaint but lead to different investigations. We relate the affected room to the control layout and to the rooms that still perform normally. This comparison helps locate the fault without treating healthy rooms as proof that every shared component is sound. We also consider whether a change in room use or building layout altered the load the equipment now serves.',
        '我们会先确认房间使用的是独立分体机、共用室外机的多联分体内机，还是风管系统某个分区的风口。相似的舒适度问题，在这些系统中对应不同检查方向。随后把受影响房间与控制布置、仍能正常工作的区域联系起来比较，既帮助缩小故障位置，也不把其他房间正常简单视为所有共用部件都完好。房间用途、装修或建筑布局发生变化时，还会评估设备当前承担的负荷是否已经改变。'
      ]),
      section(['We compare delivery and return conditions','同一工况下比较送风与回风'],[
        'We assess the affected room alongside a useful comparison area during the same operating period. Weak delivery, adequately cool air that does not reach the occupied area and normal airflow at an unexpected temperature are different findings. We consider the return route and door position as part of the air path, not merely the supply grille. Glazing, sun exposure, people and equipment can also change room demand. The resulting assessment connects comfort with measured or observed conditions instead of attributing the complaint immediately to insufficient system size.',
        '比较会尽量放在同一运行时段，选取有参考意义的区域一起核对。送风很弱、冷风未能覆盖常用位置，以及风量正常却温度异常，是不同的现场发现。我们会把回风路径和房门状态纳入空气流通判断，而不是只看送风格栅；玻璃、日晒、人员和设备也会改变房间负荷。这样可将舒适度与实测或观察到的条件联系起来，不会仅凭一个房间偏热便直接判断整套设备容量不足。'
      ]),
      section(['For ducted rooms, we follow the branch','风管房间沿支路与风阀排查'],[
        'On a ducted installation, we relate the zone command to the relevant damper and branch duct. A detached connection, compressed flexible duct, restricted outlet or damper that does not reach its intended position can reduce delivery to one area. We also review the return arrangement and whether several outlets share the same branch. Comparing the affected branch with an available working branch helps us locate where delivery changes, under comparable control conditions. We confirm the repair position through accessible inspection and measurements, and identify any ceiling access needed before concealed work is included in the scope.',
        '对风管系统，我们会沿分区指令核对相关风阀和支路。接口脱开、软风管受压、风口受阻，或风阀未到达预期位置，都可能使局部送风下降。还要确认回风安排，以及多个风口是否共用同一支路。在可比较的控制条件下，我们会对照异常支路与仍可正常送风的支路，缩小送风变化发生的位置，再依据可达检查和测量确定维修范围。涉及隐蔽管线时，会先说明所需吊顶通道，再安排后续作业。'
      ]),
      section(['For multi-splits, we separate local and shared effects','多联分体区分局部与共用影响'],[
        'When indoor heads share one outdoor unit, we compare their operating requests, fan and coil condition, communication and response under a defined combination of rooms. A local sensor or drainage issue differs from a restriction or capacity limitation affecting the shared equipment. We account for the permitted operating combinations of that model before interpreting a room that does not respond. Where the evidence points to a branch or refrigerant-circuit problem, the investigation is scoped separately; we do not assume that replacing a single head will be compatible or resolve the cause.',
        '多台内机共用室外机时，我们会在明确的房间运行组合下，对照各内机请求、风机与盘管状态、通讯及响应。局部传感器或排水问题，与影响共用设备的受限条件和容量问题，需要分别判断。解释某个房间为何不响应前，也会核对该型号允许的运行组合。线索若指向支路或冷媒回路，则另行明确检查范围，不预先假定单独换一台内机就一定兼容，或能够解决真正原因。'
      ]),
      section(['We align the repair with access and room use','维修方案兼顾通道与房间使用'],[
        'We explain whether the findings call for a local airflow correction, control repair, serviceable-component clean or a broader system assessment. The proposal considers occupied areas, ceiling access, fixed joinery and any parts that must be matched to the existing system. Where a design change is appropriate, we assess the effect on other rooms rather than simply redirecting more air to the complaint area. This keeps the work linked to both the local fault and the needs of the building, with any additional access or reinstatement agreed before the work begins.',
        '我们会说明现场发现对应的是局部风量整改、控制维修、可维护部件清洁，还是更大范围的系统评估。方案会考虑房间使用、吊顶通道、固定柜体，以及需要与现有系统匹配的配件。确有必要调整设计时，还会评估对其他房间的影响，而不是只把更多风量转到报修区域。作业范围因此能够同时回应局部故障和整栋建筑需求，额外进场与饰面恢复条件也会在施工前明确。'
      ]),
      section(['We verify the room without losing the comparison','复核目标房间，也复核相连区域'],[
        'After correction we compare the affected room and the relevant reference areas again, using the agreed operating arrangement. For a ducted system that includes damper response and delivery; for a multi-split it includes the behaviour of the selected connected heads. Room temperature recovery also depends on load and elapsed time, so we document the conditions rather than promising an immediate identical temperature in every room. The handover identifies the changes made, retained limitations and any ongoing service needs, giving future visits a useful baseline for the same complaint.',
        '整改后，我们会按约定运行组合，再次对比目标房间与相关参考区域。风管系统会核对风阀响应和送风，多联分体则复核所选相连内机的表现。室温恢复还与负荷和运行时间有关，因此记录会说明测试条件，不承诺所有房间立即达到相同温度。交付资料会标明改动、沿用限制和后续维护需求，给未来同类报修留下可比较的基线，也方便判断问题是否来自新的房间使用条件。'
      ])
    ],sources:[zoneManual,roomDiscussion,commissioningGuide]
  },
  {
    slug:'zoning',
    excerpt:['We compare the zone request with damper movement, branch airflow and return conditions. Adjustments account for the indoor unit’s permitted operating range and the effect on the other occupied zones.','我们把分区请求与风阀动作、支路风量和回风条件对照，并结合内机允许工况及其他使用区域的影响，安排维修或风量调校。'],
    sections:[
      section(['We map the complaint to the actual zone','先把报修房间对应到真实分区'],[
        'A label on the wall controller does not always describe every outlet connected to that zone. We establish which rooms, ducts, dampers and sensors belong together and how the complaint changes with the active-zone combination. We also review any recent fit-out or controller changes. The purpose is to identify whether a whole zone is affected, a single branch is restricted or the room load no longer matches the original arrangement. This first map prevents a control replacement being proposed for a distribution problem elsewhere in the air path.',
        '墙面控制器上的分区名称，未必完整反映该区实际连接的所有风口。我们会核对房间、风管、风阀和传感器的对应关系，并比较不同开启组合下问题如何变化，也会考虑近期装修或控制器改动。首先要分清是整个分区受影响、单条支路受限，还是房间负荷已不适合原有布置。建立这种对应关系，有助于避免把空气路径其他位置的问题误作控制器故障，进而提出无必要的配件更换。'
      ]),
      section(['We compare the command with damper movement','控制指令与风阀实际动作一起看'],[
        'We relate the controller’s demand to the actuator and the damper’s actual travel, considering the interface and position information available on that installation. A screen showing an open zone does not establish that its blade moved correctly. Equally, a moving actuator does not prove that the attached branch is clear. We inspect the relevant connections and physical arrangement within the agreed access. The diagnosis identifies which part of that chain is supported by evidence, so control, actuator and duct work can be separated in the quotation.',
        '我们会把面板需求与执行器、风阀的实际行程联系起来，并结合该系统能提供的接口和位置信息判断。屏幕显示分区已开，并不能证明叶片实际到位；执行器有动作，也不代表后面的支路畅通。在约定通道范围内，我们会核对相关连接和机械布置，明确指令、执行器、风阀及风管这条链路中，哪一部分已有证据支持故障判断，从而在报价里区分控制、执行器与管道工作。'
      ]),
      section(['We assess the branch and return-air path','支路阻力与回风路径同步评估'],[
        'We investigate weak delivery through the accessible branch, outlet and return route, including the effect of room doors and any shared return area. Where measurements are appropriate, they are interpreted with the indoor unit’s fan data and the current zone arrangement. Flexible ducts can be disconnected, constricted or poorly routed; those possibilities require inspection rather than an assumption based on branch length alone. We consider filter and coil condition as shared influences as well, particularly when several zones deteriorated at the same time.',
        '送风偏弱时，我们会检查可达支路、风口和回风路线，包括房门状态及共用回风区的影响。需要测量时，会结合内机风机资料与当时分区组合解释读数。软风管可能有脱接、受压或走向不合理等情况，这些都应由检查确认，不能只凭支路较长便作结论。滤网和盘管状态也可能同时影响多个区域，因此若几个分区一起变差，我们会把这些共用条件一并核对。'
      ]),
      section(['We respect the system’s airflow arrangements','调校遵循系统适用的风量安排'],[
        'The number of zones that can operate together and any common or spill-zone arrangement depend on the matched unit and controller. We identify the installed layout, the unit’s airflow requirements and how the controller maintains the permitted operation as zones open and close. Those relationships are established before changing damper limits or balancing settings. We then assess the effect on the remaining occupied areas, rather than judging a change by one room alone. The agreed settings and any retained operating limits are documented, helping later service preserve the intended airflow arrangement.',
        '可同时运行的分区数量，以及是否设置公共区或泄压区，要看实际匹配的内机和控制器。我们先确认已装布局、机组风量要求，以及控制器在各区启闭时如何维持允许的运行组合，再考虑修改风阀限位或平衡设置。调整后还会评估其余在用区域的表现，不只凭一个房间改善就结束核验。约定设置和仍需保留的运行限制会留下记录，让后续保养能够维持原本需要的送风条件，同时减少其他位置的噪声或风量问题。'
      ]),
      section(['We agree mechanical and control work separately','明确机械整改与控制维修范围'],[
        'A damaged damper or failed actuator calls for different access and parts from a controller-mapping correction. We describe the confirmed work, the ceiling or roof-space access needed and any occupied-room restrictions. When ducts are retained, their accessible condition and any unverified section are recorded. Where the findings suggest the zoning concept itself no longer suits the building, a redesign assessment is distinguished from a fault repair. This makes the proposed scope understandable and avoids suggesting that an upgraded wall panel alone can correct every distribution problem.',
        '风阀损坏、执行器失效与控制器对应关系有误，所需通道和配件并不相同。我们会说明已确认作业、吊顶或屋顶空间进场条件，以及在用房间的限制。继续沿用风管时，会记录可达部分的状态和尚未核验的管段。若问题表明原有分区方案已不适合建筑使用，则会把重新评估设计与故障维修分开说明，不会暗示仅升级墙面面板便能修复所有输配问题。'
      ]),
      section(['We test more than one operating combination','用不同分区组合复核结果'],[
        'Verification includes the agreed damper response and air delivery under more than one relevant zone combination, where the site allows. We compare the complaint area with the other rooms affected by the adjustment and note any noise or control behaviour that needs attention. The record identifies the settings changed and the conditions used for testing, so a later service does not have to reconstruct the arrangement from scratch. Any limitation caused by inaccessible ductwork or operating conditions outside the visit is stated alongside the completed work.',
        '现场条件允许时，复核会涵盖不止一种相关分区组合，确认约定的风阀响应与送风。我们会把报修区域与受到调整影响的其他房间比较，并留意是否产生需要处理的噪声或控制表现。记录会标明改动设置和测试工况，使后续保养不必重新推测系统布置。风管无法接近，或某些运行条件在到场期间不能实现时，也会在已完成工作之外明确这些限制，方便后续继续判断。'
      ])
    ],sources:[zoneManual,roomDiscussion,commissioningGuide]
  },
  {
    slug:'repair-replace',
    excerpt:['We compare a defined repair with a properly scoped replacement, using the fault, parts support, remaining equipment condition and the property’s requirements. The decision includes installation quality and ongoing service access, not only the equipment price.','我们依据已确认故障、配件支持、其余设备状态和物业需求，比较明确的维修与换新范围，并把安装质量及后续检修条件一起纳入判断。'],
    sections:[
      section(['We establish the defect before comparing prices','先明确故障，再比较修换费用'],[
        'A replacement recommendation is more useful when the customer understands what has failed and what a repair would involve. We distinguish a small verified component defect from a major circuit or compressor problem and identify anything still awaiting diagnosis. We also review whether the complaint is caused by the equipment itself or by air distribution, installation or changed room demand. A new unit may inherit an unresolved site problem, so the comparison starts with a defined defect and a clear description of the conditions the chosen option must address.',
        '客户先了解哪里发生故障、维修需要做什么，换新建议才有实际比较价值。我们会区分已确认的小部件问题与较大的回路或压缩机故障，并列出仍待诊断的事项，也会判断报修现象来自设备本身、送回风、安装条件，还是房间需求变化。新机也可能继续受到未解决现场问题的影响，因此修换比较会从明确故障开始，说明无论选择哪种方案，都需要处理哪些真实条件。'
      ]),
      section(['We assess the rest of the existing system','把故障部件放回整套系统评估'],[
        'We consider the coils, mounting, drainage, accessible pipework and paired equipment alongside the failed part. Maintenance history, repeated faults, parts support and access for future service all influence the practicality of another repair. Age supplies context but does not decide the outcome by itself. We explain which parts of the existing system can reasonably remain and which conditions could still affect comfort or reliability after the proposed repair. That gives the customer a clearer view of what the expenditure covers, while keeping observed condition separate from assumptions about the remaining service life.',
        '评估不会只看坏掉的配件，还会结合盘管、固定、排水、可达配管和配对机组。维护记录、反复故障、配件支持，以及日后检修通道，都会影响再次维修是否合适。年限可作为背景，不能单独决定结果。我们会说明原系统哪些部分适合继续使用，以及完成这次维修后，哪些既有条件仍可能影响舒适度或运行可靠性，让客户清楚本次费用能够覆盖什么，同时分清已观察状态与对剩余寿命的推测。'
      ]),
      section(['We make the repair quotation complete','维修报价包含配件与完工核验'],[
        'We describe the confirmed repair, the approved component or materials, access arrangements and the checks needed before returning the system to service. Diagnostic visits, a later parts visit and any concealed-work allowance are identified where relevant. A low initial figure is difficult to compare if configuration, removal, refrigerant work or follow-up testing sits outside it. We make these boundaries clear, including conditions that could change the scope after further investigation. This allows a repair option to be assessed as the job actually proposed rather than as an isolated part price.',
        '维修报价会说明已确认工作、认可配件或材料、通道安排，以及复机前需要完成的检查。适用时会列出诊断上门、配件到货后的再次进场，以及隐藏作业的暂定条件。若配置、拆除、冷媒作业或后续核验不在初始金额内，单独比较配件价格容易失去意义。我们会把这些边界写清楚，也说明进一步检查可能改变范围的情况，让客户比较的是实际拟定的维修工作。'
      ]),
      section(['We scope the replacement around the property','换新按物业现况重新核对'],[
        'A changeover includes more than fitting an outdoor cabinet of similar size. We review the room or zone demand, approved indoor/outdoor pairing, mounting, drainage, electrical arrangements and route for removal and delivery. Retaining an existing connection requires evidence that it suits the proposed manufacturer’s requirements and remains in acceptable condition. We identify which items are included, which are subject to verification and where another trade or finish reinstatement may be needed. The proposal then reflects the new equipment and the real site conditions it will use.',
        '换新不只是换上一台外形相近的室外机。我们会重新核对房间或分区需求、认可的室内外机组合、固定、排水、用电安排，以及拆旧与运入通道。沿用旧连接需要有依据，既要满足拟用厂家要求，也要核验现有状态。方案会标明包含项目、仍需确认的设施，以及可能涉及的其他工种或饰面恢复，使报价同时对应新设备与其实际使用的现场条件。'
      ]),
      section(['We explain performance without a blanket saving claim','性能比较结合使用方式与安装条件'],[
        'We consider the proposed equipment’s ratings alongside its suitability for the room load, air distribution and commissioning requirements. A replacement needs to deliver useful comfort in the property, so our comparison includes how rooms are used and any retained installation conditions. We explain likely changes without promising a fixed reduction in bills, because operating costs also depend on use, tariffs, weather and maintenance. Where comfort is the main concern, we identify whether the work addresses delivery, controls or load matching, helping the customer understand what will materially change after a repair or replacement.',
        '我们会把拟用设备的额定表现，与房间负荷、空气输配和调试要求一起比较。换新需要在实际住宅中提供合适的冷暖效果，因此也要考虑房间使用方式和准备沿用的安装条件。我们会说明预期变化，费用判断则结合使用、能源价格、天气及维护情况，不承诺固定的账单下降比例。客户主要关注舒适度时，我们会解释拟定工作究竟改善送风、控制还是负荷匹配，让维修或换新后实际能够改变的内容更加清楚。'
      ]),
      section(['We plan handover and future support with the choice','选择方案时一起考虑交付与维护'],[
        'For either option we agree access, likely disruption and what will be checked at completion. A repair record identifies the fault and fitted part; a changeover record also identifies the matched equipment, retained connections and commissioning scope. We explain any limitation that remains because of an inaccessible element or conditions that could not be reproduced. Maintenance advice relates to that equipment and the findings, so the chosen option has a practical path for ongoing care. The customer receives a comparison grounded in service scope rather than pressure to accept a universal replacement rule.',
        '无论维修还是换新，我们都会约定进场、可能影响及完工核验内容。维修记录会注明故障和所装配件，换新资料还会说明设备匹配、沿用连接与调试范围。某些部位无法接近，或部分条件未能复现时，会明确仍然存在的限制。维护建议也会围绕具体设备和现场发现，让所选方案具备实际后续照顾路径。客户因此能够按服务范围作比较，而非被一个通用换新规则推动决定。'
      ])
    ],sources:[replacementGuide,installationResearch,commissioningGuide]
  },
  {
    slug:'split-system-installation-only',
    excerpt:['For customer-supplied equipment, we confirm the indoor/outdoor pairing and assess the room, mounting, pipe route and drainage before agreeing installation. The quotation includes the appropriate commissioning and the condition of any proposed retained connections.','自购设备安装前，我们会核对室内外机匹配，评估房间、固定、走管与排水，再确认安装范围，并说明调试要求和拟沿用连接的适用条件。'],
    sections:[
      section(['We confirm what equipment is being installed','先核对设备组合与安装资料'],[
        'We establish the indoor and outdoor model combination, capacity and supplied accessories before committing to an installation-only scope. A similar capacity label does not establish that two units can operate as an approved pair. The assessment also considers the available installation information, the condition of supplied components and whether any essential interface or bracket must be provided separately. Where a detail remains unverified, we describe it as a quotation condition rather than assuming that every item inside the packaging is suitable for the property and intended arrangement.',
        '确认只做安装的范围前，我们会核对室内外机型号组合、容量和随附配件。容量标签相近，并不能证明两台机组就是认可配对；安装资料是否齐备、所供部件状态如何，以及是否还需另配接口或支架，也会一起评估。尚未核实的项目会列为报价条件，不会预先假定包装内所有部件都适合现场与拟定布置。这样能够在进场前明确设备与安装责任，减少开工后才发现关键设施不匹配的情况。'
      ]),
      section(['We assess the room and both unit positions','房间需求与室内外机位一起评估'],[
        'Our site assessment considers the room’s use, glazing, exposure and occupied area alongside the proposed indoor location. We assess whether air can reach the space effectively and whether serviceable components will remain accessible. Outdoors, the proposal considers discharge and intake space, mounting support, potential vibration transfer and the route for future maintenance. These factors can change the installation scope even when the equipment has already been purchased. We explain any mismatch between the proposed position and the applicable manufacturer’s requirements before agreeing how the work should proceed.',
        '现场评估会把房间用途、玻璃、日晒和常用区域，与室内机拟放位置一起考虑，核对送风能否有效覆盖空间，以及日后是否能接近可维护部件。室外方案则会考虑进排风空间、支撑固定、振动传递和未来检修路线。即使设备已经购入，这些条件仍可能改变安装范围。拟定机位与适用厂家要求有差异时，我们会在确定作业安排前说明问题，而不是只按最短走管距离决定位置。'
      ]),
      section(['We plan pipework and drainage as a route','配管、排水与穿墙作为完整路线规划'],[
        'We compare the refrigerant pipe and condensate routes with the indoor/outdoor arrangement and the actual access. Back-to-back work differs from a longer concealed run or an upper-storey position. Drainage needs a viable discharge path, and pipe insulation and penetrations need suitable detailing for the location. Where an existing line is proposed for reuse, we verify its dimensions, condition and suitability against the new equipment’s requirements. Any concealed part that cannot be confirmed is identified, so reuse remains a reasoned part of the proposal rather than an automatic saving.',
        '我们会结合室内外机布置和实际通道，比较冷媒管与冷凝水的完整路径。背靠背安装、较长隐藏走管及二层机位，各有不同条件。排水需要可行的去向，保温和穿墙处理也需适合所在位置。拟沿用旧管线时，会按新设备要求核对尺寸、状态与适用性；无法确认的隐藏部分会单独指出。沿用因此是经过判断的方案内容，不会被预先作为当然节省费用的条件。'
      ]),
      section(['We coordinate the work around the property','施工安排兼顾物业使用与工种衔接'],[
        'We agree the access route, work area, interior protection and responsibilities for the related electrical and refrigeration work. Apartments, shared access, upper floors and fitted joinery can affect sequencing and the number of visits. Where a wall opening, support or surface reinstatement involves another trade, the boundary is made clear in the quotation. This planning is part of delivering an installation that can be completed and serviced, rather than simply connecting the supplied units. Changes to the agreed position or route are reviewed before they are incorporated into the work.',
        '我们会先约定通道、作业区、室内保护，以及相关电气和冷媒工作的责任安排。公寓、共用出入位置、楼层和固定柜体，都可能影响工序及上门次数；穿墙、支撑或饰面恢复涉及其他工种时，会在报价中明确边界。这些规划是为了让安装既能顺利实施，也便于后续维护，而不只是把所供机组接起来。约定机位或路线需要变更时，也会在纳入作业前重新核对影响。'
      ]),
      section(['We include commissioning in the installation','安装范围同时包含适用调试'],[
        'Our installation proposal includes the applicable integrity, control and operating checks, using the matched model’s instructions and the work performed. We verify drainage, mounting and the agreed operating response, and assess air delivery under the conditions available. Any model-specific settings or connection requirements are checked against the installed combination rather than assumed from a similar-looking unit. The completion record identifies the checks performed, relevant settings and any follow-up needed when a required operating condition is unavailable. A successful start therefore sits within a documented handover that explains how the completed installation was verified.',
        '安装方案会包含与所做工作相应的完整性、控制和运行核验，并以匹配机型资料为依据。我们会检查排水、固定和约定的运行响应，在到场工况下评估送风。涉及特定机型的设置或连接要求，会按实际设备组合核对，不凭外观相近就作相同处理。交付记录会标明完成的检查、相关设置，以及某些运行条件无法具备时所需的跟进，让设备成功启动之外，还有清楚的资料说明安装已经如何核验。'
      ]),
      section(['We document the supplied equipment and future access','交付记录连接到日后的维护'],[
        'At handover we identify the installed model combination, retained components and relevant installation assumptions. We explain the serviceable-filter access and the agreed maintenance needs without representing routine cleaning as a substitute for fault diagnosis. Where the equipment or a concealed connection carries an unresolved limitation, it is stated in the record. This gives the customer a clear account of what our installation work covered and gives future technicians a useful starting point, particularly where the equipment supply and the installation were handled by different parties.',
        '交付时会记录已安装型号组合、沿用部件及相关安装条件，并说明可维护滤网的位置和约定的后续照顾范围。日常清洁与故障诊断有不同目的，我们不会把二者混为一谈。设备或隐藏连接仍存在未确认限制时，也会如实写入记录。这样客户能够清楚了解我们的安装工作包含什么；尤其在供货与安装由不同方承担时，未来技术人员仍有可追溯的起点，不必重新推测当时如何连接和调试。'
      ])
    ],sources:[drainInstallation,commissioningGuide,installationResearch]
  },
  {
    slug:'split-system-service-checklist',
    excerpt:['We set split-system maintenance around condition, access and operating history. Filters, coils, fans, drainage and control response are considered together, with remaining defects recorded separately from the cleaning completed.','我们按设备状态、检修条件与运行记录安排保养，把滤网、盘管、风机、排水及控制响应一起考虑，并将清洁成果与仍待维修的问题分别记录。'],
    sections:[
      section(['We define the service around the actual unit','先按设备状态确定保养范围'],[
        'A maintenance visit begins with the installed model, its operating history and the access to indoor and outdoor components. We distinguish a routine service from a deeper dismantling or a diagnostic visit for a reported fault. The condition of a frequently used living-room unit can differ from that of an occasional-use bedroom system, so the scope is not based only on elapsed time. We agree which components can be reached, the protection required in the occupied room and which observations will be recorded before cleaning changes the evidence.',
        '保养会先核对型号、运行经过，以及室内外部件的接近条件，区分例行维护、较深层拆洗与针对报修故障的诊断。长期使用的客厅机与偶尔开启的卧室机，实际状态可能明显不同，因此范围不会只按经过多少时间决定。清洁前，我们会确认哪些位置能够到达、在用房间需要哪些保护，并记录可能影响判断的原有现象，避免清洁改变表面状态后，反而失去追查故障的线索。'
      ]),
      section(['We consider the complete indoor air path','滤网之外，关注盘管与风机气路'],[
        'We assess serviceable filters, the accessible indoor coil and the fan or blower rather than treating a clean filter as proof that the complete air path is clear. Cleaning methods and dismantling depend on the component and the applicable manufacturer information. We protect the nearby finishes and controls and explain when an inaccessible coil surface or fan assembly needs a separate strip-down. The objective is to restore the agreed serviceable condition without assuming that every noise, smell or loss of cooling is simply a cleaning problem.',
        '我们会一起评估可维护滤网、可达的室内盘管和风机，不以滤网干净代表整条气路都畅通。清洁方法和拆解程度取决于部件及适用厂家资料，现场也会保护周边饰面与控制部分。盘管某些表面或风机组件无法直接处理时，会说明是否需要另行拆洗。目标是在约定范围内恢复可维护状态，不会把所有异响、异味或失冷都简单归成清洁问题，更不会对尚未检查的位置作已清洗的描述。'
      ]),
      section(['We include condensate collection and discharge','接水盘与排水也属于保养对象'],[
        'We consider the tray, accessible drain connections and intended discharge point, with any fitted condensate pump assessed under its applicable service requirements. Visible discharge does not establish that every concealed joint is sound, so we record the accessible route and any limitation. Where staining, recurring water marks or overflow evidence appears, we distinguish the maintenance tasks from a repair investigation. This connects drainage care with the occupied room’s protection and gives a future technician more useful information than a generic entry saying the unit was cleaned.',
        '接水盘、可达排水接头和指定出口会一并纳入考虑，配有冷凝水泵时，则按其适用维护要求评估。看得到出口排水，不等于所有隐藏接头都已核实，因此记录会说明检查到的路线与限制。出现污迹、反复水痕或溢流迹象时，也会把保养项目与进一步维修检查区分开。这样排水维护才能与房间保护相衔接，后续技术人员得到的也不只是设备已经清洁的笼统记录。'
      ]),
      section(['We assess outdoor airflow and installation condition','室外散热与安装状态一并核对'],[
        'At the outdoor unit we review the accessible coil, air path, mounting and visible pipe insulation within the agreed scope. Restricted airflow, loose support or deteriorated insulation may require a separate corrective task rather than being resolved by an indoor clean. Access itself can affect the visit, particularly on elevated brackets or restricted balconies. We identify what can be inspected and serviced safely under the planned arrangements, and make any additional access requirement clear before extending the work. The service record keeps indoor and outdoor findings connected to the same system.',
        '室外机部分会在约定范围内核对可达盘管、气流路径、固定和可见配管保温。散热受限、支撑松动或保温老化，可能需要单独整改，不能只靠室内清洁解决。高位支架和狭小阳台等位置，也会影响到场安排。我们会明确在已计划条件下能够安全检查和维护哪些项目，扩大范围前说明额外通道要求，并在同一系统记录中连接室内与室外发现，方便后续持续比较状态。'
      ]),
      section(['We compare operation after the agreed cleaning','清洁后复核控制、风量与运行'],[
        'We review controller response, fan operation and the available temperature response after the agreed service, relating the result to the operating mode and conditions at the visit. This is not a guarantee of full capacity under every possible load, and it does not automatically establish refrigerant condition. A reported fault that remains after cleaning is identified for further diagnosis. We also check that disturbed covers, filters and accessible connections are restored appropriately, so the maintenance outcome includes both the work completed and a clear account of what still needs attention.',
        '约定保养完成后，我们会结合到场模式和工况，复核控制器响应、风机及可实现的温度表现。这并不代表已证明设备在所有负荷下都能达到完整容量，也不能自动确认冷媒状态。清洁后仍存在的报修问题，会列入进一步诊断事项。拆动过的外壳、滤网和可达连接也会核对是否妥善恢复，使保养成果既说明完成了什么，也清楚交代哪些问题仍需处理，而不是只留下外观变干净的结论。'
      ]),
      section(['We use findings to plan the next visit','用实际发现安排后续维护'],[
        'We document equipment details, accessible service points, relevant operating observations and outstanding defects. The next maintenance interval is considered with manufacturer guidance, usage and the site environment rather than imposed as a universal schedule for every home. If a component needs repair or deeper access, that work is distinguished from the completed visit so it can be assessed separately. This provides a practical baseline for ongoing care and helps avoid repeating the same clean while a drainage, control or mechanical issue continues unresolved.',
        '记录会保留设备资料、可达维护位置、相关运行观察及待处理缺陷。后续间隔会结合厂家指引、使用情况和现场环境考虑，不向所有住宅套用同一周期。部件需要维修或更深层检修通道时，会与已完成保养分别说明，便于独立评估。这样的资料可成为持续照顾设备的实际基线，帮助后续到访区分正常积尘变化与未解决的排水、控制或机械问题，减少只重复相同清洁却没有推进故障处理的情况。'
      ])
    ],sources:[maintenanceGuide,leakCauses,commissioningGuide]
  }
];

export const residentialSeriesRevisions:readonly AdviceEditorialRevision[]=[
  {
    slug:'split-systems',
    excerpt:['We explain a residential split system through its air path, heat-transfer circuit, controls and drainage. Those relationships guide how we assess poor cooling, weak delivery and indoor water leaks before planning installation, repairs or maintenance.','我们从空气路径、换热回路、控制和排水解释住宅分体系统，并用这些运行关系判断失冷、风量不足及室内滴水，再规划安装、检修与维护。'],
    sections:[
      section(['We identify the indoor and outdoor relationship','先识别室内外机及其连接关系'],[
        'We begin with the actual indoor and outdoor models and whether one outdoor unit serves one room or several indoor heads. A wall-mounted indoor unit contains an air path, heat exchanger and condensate arrangement; the outdoor assembly and connecting circuit support heat transfer. The controller links a room demand to the equipment’s permitted operation. Establishing that relationship helps us decide which components are local to a room and which are shared, and prevents a visually similar replacement being assumed compatible with an existing system.',
        '我们会先确认实际室内外机型号，以及一台室外机服务一个房间，还是连接多台内机。壁挂机内部包括气流路径、换热器和冷凝水收集部分，室外组件与相连回路共同完成热量转移，控制器则把房间需求传递到设备允许的运行方式。明确这些关系后，才能分清哪些部件属于局部、哪些由多个区域共用，也能避免仅凭外形相似，便认定新内机可以兼容原有室外机。'
      ]),
      section(['Cooling and heating move heat in different directions','制冷与制热体现不同换热方向'],[
        'During cooling, the indoor coil removes heat from room air and the outdoor side rejects it. A reverse-cycle system changes the role of those heat exchangers for heating. Output and operating pauses depend on the model, demand and conditions, so we interpret them through the applicable control sequence. In heating, outdoor defrost can temporarily change operation; we distinguish expected behaviour from a repeated fault using the relevant information. This explanation gives context to diagnosis without suggesting that one sound, pause or pipe temperature identifies a failed component.',
        '制冷时，室内盘管从房间空气吸收热量，室外侧把热量排向外界；冷暖型系统制热时，两侧换热器的角色发生改变。输出变化和运行暂停与型号、需求及工况有关，因此我们会按适用控制过程解释。制热中的室外化霜也可能暂时改变运行，需要结合资料分清预期表现与反复故障。理解这些关系，是为了给诊断建立背景，而不是把某个声音、停顿或管温直接对应成一种损坏部件。'
      ]),
      section(['Air delivery depends on more than the selected fan speed','实际送风取决于完整空气路径'],[
        'The indoor fan circulates room air through the serviceable filter and heat exchanger, but the resulting delivery also depends on cleanliness, obstruction and the layout of the occupied space. We consider intake and discharge together, including furniture, curtains and the service access that the installation leaves available. A fan-speed command and actual airflow are not interchangeable evidence. Where fresh-air ventilation is relevant, we verify the separate arrangement rather than assuming that an operating wall split supplies outdoor air. These distinctions help us connect comfort complaints to the correct part of the system.',
        '室内风机使房间空气经过可维护滤网和换热器，但实际送风还受到积尘、阻挡与使用空间布局影响。我们会把吸风和出风一起考虑，包括家具、窗帘，以及安装后留下的检修条件。面板上的风速指令与实际风量，并不是同一种证据。涉及新风通风需求时，也会另外核实配置，不能仅凭壁挂机在运行就认定它正在补充室外空气。这些区别有助于把舒适度问题对应到真正相关的系统环节。'
      ]),
      section(['Condensate follows its own collection and drain route','冷凝水有独立收集与排放路径'],[
        'When the indoor coil is cold enough during cooling, moisture from the air can collect on it and flow through the tray and drain to the intended outlet. Some installations need a condensate pump where gravity drainage is unsuitable. We assess that route separately from the sealed refrigerant circuit, even when both affect the same symptom. Water on a wall can involve a tray, connection, insulation or melting ice, so our inspection follows the evidence rather than treating every wet patch as refrigerant leakage or assuming a clear outlet proves the entire route is sound.',
        '制冷时室内盘管温度足够低，空气中的水分会在表面凝结，经接水盘与排水管流向指定位置；不能依靠重力排放的部分安装，可能配有冷凝水泵。我们会把这条水路与密闭冷媒回路分别评估，即使两者有时会共同影响同一种现象。墙面水迹可能涉及接水盘、接头、保温或融冰，因此检查会沿证据展开，不把所有湿痕都当成冷媒泄漏，也不以一个出口畅通代替整条路线核验。'
      ]),
      section(['We diagnose the relationships before naming a failed part','先核对运行关系，再确定故障部件'],[
        'For weak cooling, we compare room demand, sensing, airflow and outdoor response before extending the investigation into the refrigerant circuit. For a multi-split complaint, we also relate each indoor head to the shared equipment and permitted operating combination. The timing and spread of the symptom help us select the next checks, but do not establish a failed part by themselves. Our assessment remains specific to the installed model and the conditions available. The result identifies confirmed findings, plausible causes requiring more evidence and any access limitation affecting the next stage of work.',
        '制冷偏弱时，我们会先比较房间需求、温度感应、风量和室外机响应，再判断是否需要继续检查冷媒回路。多联分体还要把每台内机与共用设备、允许的运行组合联系起来。现象出现的时点和影响范围，有助于确定下一步检查，但不能单独证明某个部件损坏。实际判断会结合已装型号和可实现的工况，结果区分已确认发现、尚需证据的可能原因，以及影响后续作业的通道限制，让客户了解当前能够确定什么、后续为何需要进一步核验。'
      ]),
      section(['Installation and maintenance support the same system','安装与维护围绕同一系统持续衔接'],[
        'We plan a new installation around room demand, approved equipment matching, serviceable positions, drainage and the relevant work responsibilities. Commissioning establishes the agreed operating checks and a record of the installed arrangement. Later maintenance reviews the accessible filters, coils, fans, drainage and operation against that baseline; a confirmed fault leads to a separately defined repair. Keeping these stages connected gives the customer a clearer account of how the system is being cared for and helps future work consider retained connections and site conditions alongside any new component.',
        '新安装会结合房间需求、认可设备组合、便于检修的位置、排水及相关作业责任规划，调试则建立约定运行核验和安装记录。以后的保养可围绕这一起点，持续比较可达滤网、盘管、风机、排水与运行状态，已确认故障则另行确定维修范围。让安装、交付、保养和检修相互衔接，客户更容易了解设备如何受到持续照顾，后续换件或更新也能同时考虑沿用连接与现场条件。'
      ])
    ],sources:[drainInstallation,maintenanceGuide,faultResearch]
  }
];
