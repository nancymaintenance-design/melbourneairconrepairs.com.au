import type { Text } from './content.ts';
import type { EquipmentSymptom } from './equipment-data.ts';
import type { AdviceSource } from './advice-research-types.ts';
import { articleRevisionFor } from './advice-research.ts';

export type AdviceCluster = 'installation' | 'repairs' | 'maintenance' | 'commercial' | 'plant' | 'controls';
export type AdviceAudience = 'residential' | 'commercial' | 'industrial';

export interface AdviceArticle {
  slug: string;
  title: Text;
  excerpt: Text;
  cluster: AdviceCluster;
  audience: AdviceAudience;
  systems: Text[];
  symptoms: Text[];
  primaryIntent: Text;
  owner: string;
  image: string;
  alt: Text;
  areaIds: string[];
  sections: readonly { heading: Text; copy: Text }[];
  sources?: readonly AdviceSource[];
  updatedAt: string;
  featured?: boolean;
  systemId?: string;
  issue?: EquipmentSymptom;
}

export const adviceClusters: Record<AdviceCluster, Text> = {
  installation: ['Installation and replacement','安装与更换'],
  repairs: ['Faults and repairs','故障与维修'],
  maintenance: ['Maintenance and cleaning','保养与清洗'],
  commercial: ['Commercial systems','商业系统'],
  plant: ['Plant and water systems','机房与水系统'],
  controls: ['Controls and BMS','控制与楼控']
};

export const adviceAudiences: Record<AdviceAudience, Text> = {
  residential: ['Residential','住宅'],
  commercial: ['Commercial','商业'],
  industrial: ['Industrial and facilities','工业与设施']
};

export const articlePath = ({ slug }: Pick<AdviceArticle, 'slug'>) => '/advice/' + slug + '/';

export const adviceArticleAliases: Record<string, string> = {
  'wall-split-leaking-water':'dripping',
  'cassette-unit-leaking':'cassette-leak',
  'vrf-fault-diagnosis':'vrf-fault',
  'commercial-hvac-maintenance-agreement':'ppm',
  'chilled-water-pump-vibration':'pump-room',
  'bms-alarm-diagnosis':'bms'
};

export { imageDimensions as articleImageSizes } from './image-dimensions.ts';

type TextPair = readonly [Text, Text];
type ArticleInput = Omit<AdviceArticle, 'sections' | 'updatedAt'> & {
  sections: readonly TextPair[];
  updatedAt?: string;
};

function article({ sections, updatedAt = '2026-12-10', ...fields }: ArticleInput): AdviceArticle {
  return {
    ...fields, updatedAt,
    sections: sections.map(([heading, copy])=>({heading, copy}))
  };
}

const wallSplit: Text = ['Wall-mounted split system','壁挂式分体空调'];
const ducted: Text = ['Ducted air conditioning','风管式空调'];
const cassette: Text = ['Ceiling cassette air conditioner','天花吸顶式空调'];
const vrf: Text = ['Variable refrigerant flow (VRF)','VRF 多联机'];
const fcu: Text = ['Fan coil unit (FCU)','风机盘管（FCU）'];
const ahu: Text = ['Air handling unit (AHU)','空气处理机组（AHU）'];
const chiller: Text = ['Chiller plant','冷水机组'];
const chilledWater: Text = ['Chilled water system','冷冻水系统'];
const pumps: Text = ['Chilled water pumps','冷冻水泵'];
const vsd: Text = ['Variable speed drive (VSD)','变频驱动器（VSD）'];
const bms: Text = ['Building management system (BMS)','楼宇管理系统（BMS）'];

const homeAreas = ['inner','east','south'];
const officeAreas = ['inner','east','southeast'];
const plantAreas = ['west','southeast'];

const originalAdviceArticles: readonly AdviceArticle[] = [
  article({
    slug:'dripping', cluster:'repairs', audience:'residential', owner:'repairs', systemId:'wall-split', issue:'leak', featured:true,
    title:['Why is my wall-mounted air conditioner leaking water inside?','壁挂式空调往室内滴水，问题出在哪里？'],
    excerpt:['An indoor leak can start at the drain, the tray, pipe insulation or an iced coil. Where the water first appears and when it starts help us trace the source before deciding what to repair.','室内滴水可能来自排水管、接水盘、配管保温层或结冰的盘管。我们根据水迹最早出现的位置和时间追查原因，再确定维修范围。'],
    systems:[wallSplit], symptoms:[['Water running down the wall','空调沿墙漏水'],['Indoor dripping','室内机滴水'],['Frozen evaporator coil','蒸发器结冰']],
    primaryIntent:['Condensate drain repair','冷凝水排水维修'], image:'home-guide-dripping', alt:['Wall split indoor unit with water droplets below the casing','外壳下方滴水的壁挂式空调室内机'], areaIds:homeAreas,
    sections:[
      [['Trace the first wet spot','先确认墙面从哪里变湿'],['Start with the earliest water mark. Water from the louvre can point to tray overflow or melting ice. A wet patch behind the unit or near the pipe opening shifts attention to joints, insulation and outside water. Condensate reaching the outdoor drain outlet during cooling is part of normal operation.','先找最早出现水迹的位置。出风口滴水可能涉及接水盘溢流或化冰。机身背后或穿墙孔附近有水迹时，要核对排水接头、保温和外部水源。制冷时冷凝水流到指定的室外排水口，属于正常排水。']],
      [['Information to send before a visit','上门前可以提供什么'],['Record the operating mode, how long the unit ran before leaking, and whether airflow weakened or ice appeared. Tell us if it started after an installation, recent servicing or heavy rain. If water can reach electrics or damage finishes, stop using the unit and arrange an inspection.','记录运行模式、开机多久后漏水，以及风量是否变弱或室内机是否结冰。也请说明近期是否安装、保养或遇到大雨。如果水可能接触电气设备或损坏墙面，请暂停使用并安排检查。']],
      [['How we distinguish a drain fault from icing','我们如何区分排水故障与结冰'],['We follow the condensate path from the tray to the outlet, checking for a restriction, incorrect fall, a loose joint or a failing lift pump where fitted. A clogged filter can restrict airflow and contribute to icing. If water appears as ice melts, we assess airflow and coil condition alongside drainage.','我们从接水盘追查到排水出口，检查堵塞、坡度不当、接头松动或已装排水泵的故障。滤网堵塞会限制风量，有时会使盘管结冰。若水在化冰时出现，我们会同时核对风量、盘管和排水。']],
      [['When cleaning or component repair makes sense','何时清理，何时维修部件'],['If a restriction is the only fault, clearing the drain and confirming flow may resolve it. A cracked tray, unreachable low point or failed pump calls for a different scope. A replacement pump must suit the lift, available space and any overflow protection the unit uses.','若故障仅为排水受阻，恢复排水并确认水流顺畅即可。接水盘开裂、管线存在难以检修的低点或水泵失效时，需要另定维修方案。替换水泵要核对扬程、安装空间及溢流保护。']],
      [['What changes the quotation and visit','报价与上门如何安排'],['A drain that can be reached at the outlet differs from one concealed in a wall or ceiling. The quote depends on access to the failed section, the need to protect finishes and any parts needed. We agree any opening and reinstatement scope before concealed work.','外露排水管和埋在墙体、吊顶内的管线，检修范围不同。报价取决于故障点的可达性、饰面的保护和配件。涉及开口或恢复饰面时，我们会先确认责任和范围。']],
      [['What we check before handover','修好后如何确认'],['We verify water reaches the correct outlet and inspect likely leak points while the system runs in cooling. If the fault only occurs at a certain load or after extended operation, we record those conditions and explain what to monitor after the visit.','我们确认水流到指定出口，并在制冷运行时复查可能漏水的位置。如果故障仅在某种负荷或长时间运行后出现，我们会记录复现条件，说明交付后还需要留意什么。']]
    ]
  }),
  article({
    slug:'packaged-vs-ducted-split', cluster:'commercial', audience:'commercial', owner:'commercial-hvac', systemId:'rooftop',
    title:['Commercial packaged vs ducted split air conditioning','商用一体机与风管分体机选型指南'],
    excerpt:['Compare how each system fits the building, then check capacity at the expected load, available airflow and access for servicing. For a changeover, confirm what can be reused and how the work will affect trading.','先看设备怎样布置，再核对设计工况下的冷暖能力、风量和后续检修空间。更换旧机时，还要确认哪些设施可以保留，以及施工会怎样影响营业。'],
    systems:[['Rooftop packaged unit','屋顶整体式空调'],['Commercial ducted split system','商用风管分体空调']],
    symptoms:[['Limited roof or ceiling access','屋顶或吊顶空间受限'],['Uneven airflow after a fit-out','装修后送风不均'],['Ageing rooftop unit','屋顶机组老化']],
    primaryIntent:['Commercial HVAC equipment selection and replacement assessment','商用空调选型与换机评估'],
    image:'hvac-rooftop', alt:['Packaged rooftop air conditioner with rectangular supply and return ducts','连接矩形送风管和回风管的屋顶整体式空调'], areaIds:officeAreas,
    sections:[
      [
        ['Identify where the equipment sits','先看设备怎么布置'],
        [
          'Both systems can supply air through ductwork. A typical rooftop packaged unit contains the compressor, refrigerant coils and supply fan in one cabinet and connects to the building’s supply and return ducts. A ducted split has a separate outdoor unit and an indoor fan-and-coil unit. Refrigerant pipework connects the matched units, and the indoor unit connects to the ductwork. Identify the layout from the nameplates and drawings before comparing options.',
          '两种系统都可以通过风管送风。常见的屋顶一体机把压缩机、冷媒盘管和送风机装在同一个机柜内，再接入楼宇的送回风管。风管分体机由独立的室外机和带风机、盘管的室内机组成，两者通过冷媒管相连，室内机再接风管。比较方案前，先看铭牌和图纸，确认设备结构。'
        ]
      ],
      [
        ['Size the system for how the space operates','按实际使用工况核对容量'],
        [
          'Start with the hours and layout of the spaces served. A west-facing showroom with very different loads at opening and peak trade needs a different assessment from an office where only the meeting rooms run late. Account for glazing, people, lighting, equipment, outdoor air and door openings. Compare the manufacturer’s cooling and heating capacities in kW at the expected conditions. Rated capacity describes the heating or cooling delivered at a stated condition. Electrical input is a separate figure. Check how each option handles its lowest regular load as well as the peak.',
          '先明确各区域的布局和使用时段。西晒展厅在开门与客流高峰的冷热负荷可能不同，办公室也可能只有会议室需要延时运行。评估时要考虑玻璃面积、人员、照明、设备、新风量和门的开启频率。把各候选机型在预期工况下的制冷量和制热量按千瓦比较。额定制冷量或制热量指规定工况下能提供的冷量或热量，耗电功率需另外核对。除了高峰负荷，也要看低负荷时机组能否稳定运行。'
        ]
      ],
      [
        ['Check the roof and changeover route for a packaged unit','一体机先核对屋面与换机通道'],
        [
          'A rooftop package is worth assessing for a shop or showroom with compatible supply and return routes and practical roof access. Have the supporting structure and mounting frame checked for the proposed equipment. Confirm how the roof curb or adapter, weatherproofing and duct transitions will be handled. Allow for condensate drainage, clearances around the outdoor coil and access to service panels. Confirm the lifting route, the areas that must be closed off and who will take responsibility for roof works.',
          '已有合适送回风线路、屋面也便于进场的商铺或展厅，可评估屋顶一体机方案。应按拟选设备核对屋面结构和承重底座，确认屋面基座或转接底座、防水及风管接口怎么处理。还要给冷凝水排放、室外盘管散热和检修面板留出空间。涉及吊装时，要明确搬运路线、作业时需隔离的区域和屋面施工的责任方。'
        ]
      ],
      [
        ['Check ceiling space and pipework for a ducted split','风管分体机先核对吊顶与冷媒管路'],
        [
          'A ducted split is worth assessing when the indoor and outdoor sections need different locations, such as an office fit-out with a suitable ceiling void and an approved outdoor position. Check how the indoor unit can be brought in and later removed, and whether the filter, fan and drain can be reached after the ceiling is closed. Match the indoor and outdoor models. Verify the manufacturer’s pipe size, total route and vertical separation limits, plus insulation and condensate drainage. Include electrical supply and access for both units in the scope.',
          '当室内外机需要分开布置时，可评估风管分体方案，例如办公室有可用吊顶空间，室外机也有获准的安装位置。先确认室内机如何运入和拆出，封板后能否检修滤网、风机和排水。按厂商要求配对室内外机，核对冷媒管的管径、总长度和高差限制、保温与冷凝水排放，并把两台机组的供电和检修条件纳入方案。'
        ]
      ],
      [
        ['Check duct reuse, zoning and outdoor air together','一起核对风管复用、分区与新风'],
        [
          'At the design airflow, estimate the pressure loss through the ducts and fittings. Check the fan performance data to see whether the unit can supply enough external static pressure to overcome that resistance. Check the old ducts for size, leakage and damaged insulation, and review the return-air path after changes to partitions. For independently controlled rooms, check compatible dampers, sensors and controls. Confirm the system can maintain its required minimum airflow when only the smallest zone operates, and check how outdoor air will be provided in the intended modes.',
          '按设计风量估算风管和配件产生的压降，再查风机数据，确认设备能提供足够的机外静压来克服这些阻力。旧风管需查尺寸、漏风、保温，并核对改隔断后回风路线有无变化。如需各房间独立控制，应确认风阀、传感器和控制器配套。还要核对只开最小分区时，系统能否维持所需的最低风量，以及各种运行模式下的新风怎么送入。'
        ]
      ],
      [
        ['Compare quotes on the same scope','按同一施工范围比较报价'],
        [
          'Send the current model numbers, a floor plan with the areas served, trading hours and any known roof, ceiling or access limits. For a replacement, compare allowances for removal, lifting if required, supports, weatherproofing, duct alterations, electrical work and control integration. Confirm who approves the work and the shutdown window. If the tenancy must remain in use, record which areas can be closed and when, and identify any need for staged work or temporary cooling before committing to the programme.',
          '询价时提供现有机组型号、标有服务区域的平面图、营业时段，以及已知的屋面、吊顶或进场限制。换机报价要逐项比较旧机拆除、所需吊装、支撑、防水、风管改接、电气和控制接入。提前确定审批方与允许停机时间。若施工期间还要营业，应明确哪些区域、哪些时段可以关闭，并在确认工期前评估是否需要分段施工或临时供冷。'
        ]
      ],
      [
        ['Agree what commissioning will verify','提前约定调试和交付检查'],
        [
          'Ask for airflow measurements at representative outlets and a check of return air and outdoor air where applicable. Verify drainage, schedules, temperatures and zone response in the agreed modes, including part-load operation where practicable. Where the work connects to a building management system, check the relevant commands and alarms. Have the installer record the readings and explain filter access, routine servicing needs and how to report a fault after handover.',
          '交付时应在代表性风口测风量，并按项目要求核对回风和新风。检查冷凝水排放、运行时段、温度和分区响应，条件允许时也验证低负荷运行。接入楼宇管理系统时，核对相应的控制指令和报警。请调试人员记录测量结果，并交代滤网检修位置、例行保养事项和交付后的报修方式。'
        ]
      ]
    ],
    sources:[
      {label:['Daikin Australia rooftop packaged unit brochure','大金澳洲屋顶整体式机组资料'],url:'https://www.daikin.com.au/sites/default/files/PCANA1216_Rooftop_Package_Unit.pdf#page=2'},
      {label:['Temperzone Australia rooftop packaged units','Temperzone 澳洲屋顶整体式机组资料'],url:'https://www.temperzone.com/Products/Australia/Rooftop-Package-Units/Econex-Air-cooled-Package-Unit'},
      {label:['Temperzone Australia ducted split systems and zoning','Temperzone 澳洲风管分体机与分区资料'],url:'https://www.temperzone.com/products/australia/split-ducted-systems/large-isd'},
      {label:['Temperzone ducted split capacity, airflow and pipework data','Temperzone 风管分体机容量、风量和配管技术参数'],url:'https://www.temperzone.com/getmedia/960e8f4e-5778-46e5-aaa4-46619c6c50ae/AU_TEM0825-Air-Cooled-Ducted-Splits-Brochure-%28LR%29.pdf#page=14'},
      {label:['Australian Government guidance on commissioning and building tuning','澳洲政府暖通调试与楼宇运行优化指南'],url:'https://www.energy.gov.au/publications/hvac-factsheet-commissioning-and-building-tuning'}
    ]
  }),
  article({
    slug:'control-board-replacement-checks', cluster:'repairs', audience:'residential', owner:'repairs', systemId:'wall-split', issue:'alarm',
    title:['What to check before replacing an air conditioner control board','更换空调电控板前，需要确认哪些故障证据？'],
    excerpt:['A blank display, a failure to start or a communication code gives a technician a starting point. A sound diagnosis identifies the affected board or component, why the symptoms occurred and how the system will be checked after repair.','黑屏、无法启动或通讯报错是诊断起点。更换电控板前，应先确定故障板卡或相关部件、异常原因，以及维修后如何复核设备。'],
    systems:[wallSplit,ducted], symptoms:[['Air conditioner will not start','空调无法启动'],['Blank controller','控制器黑屏'],['Indoor and outdoor communication fault','室内外机通讯故障'],['PCB replacement','电控板更换']],
    primaryIntent:['Air conditioner control-board diagnosis and replacement','空调电控板诊断与更换'], image:'contact-support-workshop', alt:['Technician examining air conditioning components at a workbench','技术人员在工作台旁检查空调部件'], areaIds:homeAreas,
    sections:[
      [['Record what stopped working','先记录设备怎么停下来的'],['Record whether the normal display is blank, the unit acknowledges a command, or some connected units still run. Note the exact code, when it appeared and whether it followed a power outage, water ingress or other recent work. Take model label photos only where safely accessible and leave cabinet access and electrical work to qualified personnel.','记录日常使用的显示屏是否黑屏、空调能否接收开机指令，以及相连的其他室内机是否仍能运行。记下完整故障码、出现时间及近期是否停电、进水或动过设备。只在安全可达的位置拍摄铭牌，由具备相应资质的人员开盖检查及处理电气故障。']],
      [['Separate supply, communication and component faults','分别核对供电、通讯和部件状态'],['The fault tree depends on the indoor and outdoor models. A technician checks whether each unit has the expected supply, whether it receives the command and whether the communication wiring, connectors and sensor feedback are consistent with the manual. Where indicated, the technician verifies a connected fan or other load that could be causing the symptom.','不同室内外机组合有各自的诊断流程。技术人员按对应型号手册核对各机组供电、指令接收、通讯线路与接头，并确认传感器反馈是否合理。如故障线索指向风机或其他相连负载，也要检查这些部件。']],
      [['Identify the failed part and the cause','定位故障板卡及相关原因'],['Ask which board has failed and what observation or measurement isolated it. An indoor main board, outdoor control board and inverter module serve different functions. If a supply problem, water ingress or a damaged connected load contributed, address that cause before returning the repaired system to service.','请确认查出的是哪块板卡，以及哪些观察或测量支持该判断。室内机主板、室外机控制板和变频模块的作用不同。如果供电异常、进水或相连负载损坏也参与了故障，应一并处理后再复机。']],
      [['Compare part compatibility and quote scope','核对配件兼容性和报价范围'],['Use the outdoor and indoor model and serial details to match the approved part and revision. Some models require capacity settings or other configuration after a spare board is fitted. Compare the quote for diagnosis, the correct part, fitting and set-up, any additional visits and checks after the work. Confirm lead time and compare the repair cost with replacement if compatible parts are hard to source.','按室内外机的型号和序列号核对厂家认可的配件编号及版本。部分机型换板后需要重新配置容量参数或其他设置。比较报价时，核对诊断、匹配配件、安装设定、额外上门和完工复查。配件难找时，确认供货周期并对照整机换新方案。']],
      [['Verify the system under the original conditions','按故障出现时的条件复查'],['Check that the control responds, the paired units communicate and the system operates in the agreed modes. Where the original fault was intermittent, document the conditions that were reproduced and any follow-up needed. The service record should distinguish the confirmed fault from issues still under observation.','复核控制器响应、室内外机通讯及约定运行模式。若原故障时有时无，应记录当时复现了哪些工况，以及仍需跟踪的事项。维修记录应明确已确认的故障和待观察的现象。']]
    ],
    sources:[
      {label:['Daikin Australia operating manual and example fault codes','大金澳洲产品手册及故障码示例'],url:'https://www.daikin.com.au/sites/default/files/daikin-multi-split-system-Wall-Mounted-CTX%28K%29S20KVMA-FTX%28K%29S25-71K%28A%29VMA.pdf#page=40'},
      {label:['Daikin service manual and spare board configuration example','大金维修手册及备用板卡配置示例'],url:'https://my.daikin.eu/content/dam/DameaWebsite/mdm/concealed-ceiling/fdma-avmk/FDMA-AVMK%20Service%20Manual.pdf#page=196'},
      {label:['Energy Safe Victoria electrical safety guidance','Energy Safe Victoria 用电安全指南'],url:'https://www.energysafe.vic.gov.au/community-safety/energy-safety-guides/home-safety/using-electricity-safely'}
    ]
  }),
  article({
    slug:'heat-pump-chiller-not-heating', cluster:'plant', audience:'industrial', owner:'industrial-hvac', systemId:'chiller', issue:'cooling',
    title:['Commercial heat pump chiller not heating the building?','商业热泵主机不供暖，如何定位主机与水路故障？'],
    excerpt:['Trace the heating demand from the building controls to the plant, then compare heating water temperature and flow at the unit with what reaches the occupied areas. This helps locate a fault in the heat source, distribution circuit or terminal equipment.','从楼控到机组核对采暖请求，再对照主机和使用区域的采暖热水温度与流量，判断问题出在热源、输配回路还是末端。'],
    systems:[['Reversible heat pump chiller','可逆式热泵冷热水主机'],['Heating hot water circuit','采暖热水回路'],bms], symptoms:[['Heating hot water below target','采暖供水温度不足'],['Heating request without plant response','主机未响应采暖请求'],['Heat pump low flow alarm','热泵主机低流量报警']],
    primaryIntent:['Commercial heat pump chiller heating diagnosis','商业热泵冷热水主机供暖故障诊断'], image:'home-detail-industrial', alt:['Plant room circulation pumps, heat exchange coil and control panel','机房内的循环水泵、换热盘管和控制柜'], areaIds:plantAreas,
    sections:[
      [['Identify the affected circuit and zones','先确认受影响回路和区域'],['Record the plant asset ID, affected floors and when the heating loss began. Check site records for the heating hot water circuit serving the affected areas and whether the unit is meant to serve heating, cooling or both at that time. Building heating and domestic hot water may use different circuits.','记录主机编号、受影响楼层及供暖异常时间。查阅机房资料，确认这些区域所属的采暖热水回路，以及主机当时设计承担供暖、供冷还是两者。建筑采暖和生活热水可能由不同回路供应。']],
      [['Compare the heating command with plant status','把采暖指令与主机状态对照'],['Have the facilities team retain the first alarm, relevant BMS trends and the plant controller’s displayed mode, heating water target and actual leaving water temperature. We compare the demand, enable signal and controller status to see whether the plant accepted the request or was held off by a schedule, interlock or protective condition.','请设施团队保留首条报警、相关楼控趋势，以及主机控制器显示的运行模式、采暖水温目标和实际出水温度。我们对照采暖请求、启用信号及主机状态，判断主机是否接收请求，以及是否受时段、联锁或保护状态限制。']],
      [['Follow the heat from the plant to the occupied zone','沿水路核对热量是否送到使用区域'],['Compare plant supply and return temperatures, verified water flow and pump command and feedback at the same time. Where plant output recovers but an area remains cold, check whether heat reaches the relevant branch and whether the terminal valve and fan respond. A running pump signal provides one data point. We check actual flow with the site’s available measurements.','在同一时段对照主机供回水温度、确认的水流量和泵的指令与反馈。如果主机出水恢复但某些区域仍冷，要查热水是否到达对应支路，以及末端水阀和风机是否响应。泵的运行信号只是一个线索，还要用现场可用的测量确认实际流量。']],
      [['Review defrost and alarm timing on air-source units','风冷热泵要核对化霜时点'],['For air-source equipment, check whether short changes in output coincide with a recorded defrost cycle and whether the water temperature recovers afterwards. Expected behaviour depends on the model and how circuits are staged. Persistent loss of heating, a repeated lockout or failure to recover calls for a closer review of the plant and water system.','对风冷热泵，核对短时供热变化是否与化霜记录对应，以及化霜后水温是否恢复。正常表现随型号和回路投切方式而异。若供暖持续不足、反复锁定停机或无法恢复，要进一步检查主机和水系统。']],
      [['Agree the repair and confirm recovery under load','明确维修范围并带负荷验证'],['Once the fault is localised, define the equipment or circuit to work on, safe access, authorisation, the shutdown window and any standby capacity needed. After restart, verify the heating call, water temperature response and flow, and confirm that heating returns to the affected areas. Record trend data or agree a follow-up if the original weather or load could not be reproduced.','故障定位后，明确作业设备或回路、安全通道、审批、停机窗口及所需备用能力。复机后验证采暖请求、水温响应与流量，并确认受影响区域恢复供暖。如果未能复现原天气或负荷条件，应保留趋势记录或约定复核安排。']]
    ],
    sources:[
      {label:['Mitsubishi Electric Australia reversible heat pump and hydronic components','三菱电机澳洲可逆热泵及水路部件资料'],url:'https://www.mitsubishielectric.com.au/product/mehp-is-g07-heat-pump/'},
      {label:['Mitsubishi Electric Australia four-pipe plant and defrost example','三菱电机澳洲四管制机组及化霜案例'],url:'https://www.mitsubishielectric.com.au/industry-professional/case-study/sirius-sydney/'}
    ]
  }),
  article({
    slug:'split-system-not-cooling', cluster:'repairs', audience:'residential', owner:'repairs', systemId:'wall-split', issue:'cooling',
    title:['Diagnosing a split system that runs without cooling','分体空调不制冷的诊断顺序'],
    excerpt:['A running fan only tells you the fan has power. Cooling also depends on airflow, temperature sensing, outdoor unit operation and a functioning refrigerant circuit. We check those points before treating low refrigerant as the cause.','风扇运行只说明有送风。制冷还取决于风量、温度感应、室外机和冷媒回路。我们先把这些条件核对清楚，再判断是否冷媒不足。'],
    systems:[wallSplit], symptoms:[['Not cooling','不制冷'],['Warm air','吹热风'],['Regas or low refrigerant','加氟或冷媒不足'],['Coil icing','盘管结冰']],
    primaryIntent:['Breakdown repair and refrigerant leak diagnosis','故障维修与冷媒检漏'], image:'home-detail-residential', alt:['Open split system indoor unit showing the coil and fan','打开外壳后可见盘管和风轮的分体空调室内机'], areaIds:homeAreas,
    sections:[
      [['Record what changes after start-up','记录开机后的变化'],['Note the mode, room temperature, any displayed code and whether the air volume is normal. If it cools briefly then warms up, include the run time and outdoor conditions. An unobstructed outdoor-unit photo taken from a safe position can help identify the model.','记录模式、室温、故障代码和风量。如果开机短暂制冷后转暖，补充运行时长和室外条件。从安全位置拍摄室外机照片有助于确认型号。']],
      [['Separate airflow from loss of cooling capacity','区分风量不足与制冷量不足'],['We compare airflow and supply and return temperatures while the system calls for cooling. A dirty filter, coil or fan can restrict airflow. If airflow is normal but the supply air stays warm, we verify the set temperature, what the sensor reads and whether the outdoor unit responds to the cooling command before investigating the refrigerant circuit.','在有制冷需求时，我们对照风量和送回风温度。滤网、盘管或风轮积尘会限制风量。若风量正常但出风仍偏暖，我们先核对设定温度、传感器读数及室外机是否响应制冷请求，再判断是否需要检查冷媒回路。']],
      [['When refrigerant diagnosis is warranted','何时进入冷媒回路诊断'],['We look at operating data under suitable conditions and compare it with the model’s expected behaviour. If there are signs of a charge problem, the scope includes finding the leak source and confirming whether the damaged part can be repaired.','我们在适合判断的工况下读取设备数据，并与对应型号的运行特征对照。若怀疑冷媒量异常，下一步是查找泄漏点并判断损坏部件是否具备维修条件。']],
      [['Use the confirmed fault to define the work','用已确认的故障确定作业范围'],['A confirmed fan or sensor fault may call for work on one component. If the checks point to a coil or compressor, record which part failed and the condition of the paired unit. These findings give the owner a basis for comparing an itemised repair with a changeover quote.','确认风机或传感器故障后，可针对对应部件安排维修。如果检查指向盘管或压缩机，应记录故障部件以及配对机组的状况，供业主比较分项维修与换机报价。']],
      [['Quote and visit scope','报价与上门范围'],['The first visit is often diagnostic. Reaching a unit on a high bracket, tracing a concealed pipe leak or sourcing model-specific parts can change the labour and the number of visits. We explain where the diagnosis ends and proposed repair work begins.','首次到场通常先诊断。高位支架进场、隐藏管路检漏和专用配件采购都会影响工时及上门次数。我们会说明诊断服务的范围，以及后续维修具体包含什么。']],
      [['Verification under cooling load','制冷运行下复核'],['After the agreed work, we run the unit in cooling and check airflow, temperature response and whether the original fault recurs. Where refrigerant work is needed, we address the leak and confirm the circuit before returning it to service.','完成约定工作后，我们在制冷模式下核对风量、温度响应及原故障是否复现。涉及冷媒作业时，先处理泄漏并核验回路，再恢复设备运行。']]
    ]
  }),
  article({
    slug:'one-room', cluster:'repairs', audience:'residential', owner:'repairs', issue:'airflow',
    title:['Only one room won’t cool. What can the other rooms tell us?','只有一个房间不凉，其他房间的表现有什么线索？'],
    excerpt:['If the other rooms cool normally, compare the affected room’s airflow and temperature with a room on the same system. That comparison helps separate a single indoor unit or ducted zone fault from a fault shared by the whole system.','其他房间正常时，可对比同一系统中不同房间的风量和温度。这个对比有助于区分单台室内机或单个分区故障与系统共用部件故障。'],
    systems:[wallSplit,ducted,['Multi-split air conditioning','多联分体空调']], symptoms:[['One room not cooling','只有一间房不制冷'],['Weak airflow','风量弱'],['One room always hot','房间温差大']],
    primaryIntent:['Single-room airflow and cooling diagnosis','单个房间风量与制冷诊断'], image:'contact-editorial-resource', alt:['Wall-mounted indoor air conditioning unit in a living room','客厅墙面上的壁挂式空调室内机'], areaIds:homeAreas,
    sections:[
      [['Identify which equipment serves that room','确认这个房间由哪台设备服务'],['A wall unit, an indoor head on a multi-split and a ducted supply outlet can all look like one-room faults. Tell us whether this room has its own remote, shares an outdoor unit or is controlled as a zone on a wall panel.','独立壁挂机、多联分体的单台室内机和风管分区都可能出现单房间问题。请说明这个房间是单独遥控、与其他房间共用室外机，还是在墙面面板上作为一个分区控制。']],
      [['Compare airflow and comfort at the same time','同一时段对比风量与舒适度'],['Record which rooms and zones were on and whether doors were closed. Sunlight, more occupants or a restricted return-air path can make one room warm even with cool supply air. Record whether the outlet has weak airflow or normal airflow at a warmer temperature.','记录当时开启的房间、分区及房门状态。即使风口送出冷风，较强日晒、人数较多或回风受阻也可能让一个房间偏暖。同时记录风口是风量弱，还是风量正常但出风偏暖。']],
      [['How we isolate the affected point','我们怎样缩小故障范围'],['On a ducted system we compare zone calls, damper response and airflow at the affected outlet. On a multi-split we compare the indoor heads, check local controls and verify whether a shared operating mode or outdoor fault is involved.','风管系统中，我们核对分区请求、风阀响应及末端实际风量。多联分体系统中，我们对比室内机表现，检查局部控制及共用系统的运行模式和室外机状态。']],
      [['When balancing helps','哪些情况适合做风量平衡'],['If the equipment responds correctly but distribution is uneven, balancing or a return-air assessment may help. A stuck damper, detached duct or failed indoor fan needs its own repair. Any actuator or controller replacement is matched to the installed zoning system.','若设备响应正常但送风分布不均，可以评估风量平衡或回风路径。风阀卡滞、风管脱落或室内风机故障则应单独维修。更换执行器或控制器时还要核对现有分区系统的兼容性。']],
      [['What affects the quotation','哪些因素影响报价'],['An accessible room controller and a concealed duct above a second-storey ceiling require different access. We define the affected outlet, component and access point in the proposed work so the customer can compare the scope clearly.','可直接接触的房间控制器与二楼吊顶中的隐藏风管，所需进场条件不同。我们会在方案中标明受影响的风口、部件及检修入口，方便客户对照工作范围。']],
      [['Check the room with the rest of the system','复核该房间与其他分区'],['We check the room’s airflow and cooling response under normal zoning. We also verify an adjacent room so work on the affected branch does not leave the wider system out of balance.','我们在正常分区组合下复核该房间的风量和制冷响应，同时检查相邻房间，避免修复单个支路后破坏系统原有平衡。']]
    ]
  }),
  article({
    slug:'cassette-leak', cluster:'repairs', audience:'commercial', owner:'repairs', systemId:'cassette', issue:'leak',
    title:['Why is the ceiling cassette leaking in my shop?','商铺天花吸顶空调滴水，应先查什么？'],
    excerpt:['A cassette leak can come from the condensate tray, a lift pump or the drain route above the ceiling. The drip location, cooling run time and any nearby ceiling stains help separate a cassette leak from another water source.','天花机滴水可能涉及接水盘、提升泵或吊顶内排水管。滴水点、制冷运行时间和附近水迹有助于区分设备漏水与其他水源。'],
    systems:[cassette], symptoms:[['Ceiling cassette leaking','天花机滴水'],['Wet ceiling tile','吊顶水迹'],['Condensate pump fault','冷凝水泵故障']],
    primaryIntent:['Ceiling cassette drain repair','吸顶式空调排水维修'], image:'home-guide-cassette-leak', alt:['Four-way cassette air conditioner in an office ceiling','办公室天花板上的四向吸顶空调'], areaIds:officeAreas,
    sections:[
      [['Identify the unit and protect the affected area','确认设备位置并保护现场'],['Photograph the tile or grille where water first appeared and note which units were running. If water is near lighting, electrics, stock or a public walkway, keep people away from the affected area and notify the site manager.','拍下最先出现水迹的吊顶板或风口，并记录当时运行的机组。水靠近照明、电气设备、货品或公共通道时，应隔开受影响区域并告知现场负责人。']],
      [['Give us the operating timeline','提供故障出现的时间线'],['Record whether the leak began at opening, after several hours of cooling or after shutdown. Include any code and note leaks in nearby tenancies. Water can travel along ceiling framing, insulation or pipes. The first wet spot you can see from a safe position is more useful than where water eventually falls.','记录滴水开始于开门时、连续制冷数小时后，还是停机后。请补充报警代码及相邻租户是否也有漏水。水可能沿吊顶龙骨、保温层或管路流动。从安全位置记下最先出现的水迹，有助于追查来源。']],
      [['Check tray, pump, lift and line','检查接水盘、水泵、提升段与管线'],['We inspect the tray and pump arrangement, including the float where fitted. Then we trace the lift and drain fall, look for restrictions or failed check valves where present, and assess nearby insulation or plumbing if the water path does not start at the unit.','我们检查接水盘及水泵配置，包括有配置的浮球开关。随后追查排水提升段和坡度，检查堵塞及已装止回部件。若水源并非来自机组，再检查附近保温和其他水管。']],
      [['Decide between clearing and component repair','判断疏通或更换部件'],['A blockage has a different scope from a worn pump or damaged tray. A replacement pump assembly needs to match the cassette model and its control and overflow arrangements. Repeated blockages may justify reviewing the drain route and access points.','排水堵塞和水泵磨损或接水盘损坏的处理范围不同。更换水泵组件时应核对机型以及控制和溢流保护。反复堵塞时，还可评估排水走向与检修口。']],
      [['Arrange work around trading and ceiling access','结合营业与吊顶条件安排维修'],['The scope depends on ceiling height, access panels, insulation and whether a lift is necessary. We agree how to protect counters and stock, who can provide after-hours access if required, and what ceiling reinstatement is included.','维修范围取决于吊顶高度、检修口、保温条件及是否需要升降设备。我们会确认柜台和货品的保护、可能需要的非营业时段进场，以及吊顶复原范围。']],
      [['Verify drainage and overflow protection','确认排水与溢流保护'],['We check the drainage path and pump operation during an agreed run. Where accessible and appropriate, we verify the overflow response and confirm whether nearby building water sources remain outside the cassette repair scope.','我们在约定工况下核对排水路径和水泵运行。在条件允许且适用时验证溢流保护，并说明附近其他水源是否需要由楼宇相关方另行处理。']]
    ]
  }),
  article({
    slug:'vrf-fault', cluster:'commercial', audience:'commercial', owner:'repairs', systemId:'vrf', issue:'alarm',
    title:['VRF fault diagnosis. What does the first alarm tell us?','VRF 多联机报警，先看故障代码、内机编号还是通讯？'],
    excerpt:['Start with the first timestamped code and the indoor or outdoor unit that reported it. We compare that record with the affected zones and shared branches to locate the fault. A later alarm can be the result of the original event.','先保存最早的报警代码、发生时间及对应室内机或室外机编号。我们结合受影响分区和共用支路定位故障，因为后续报警可能是首个故障引发的结果。'],
    systems:[vrf], symptoms:[['VRF fault code','VRF 报警代码'],['Indoor unit offline','室内机离线'],['Communication fault','通讯故障'],['Daikin VRV alarm','大金 VRV 报警']],
    primaryIntent:['VRF breakdown and communication diagnostics','VRF 多联机故障与通讯诊断'], image:'advice-04', alt:['Three VRF outdoor units with insulated refrigerant pipes on a commercial roof','商业楼宇屋面上通过保温冷媒管连接的三台 VRF 室外机'], areaIds:officeAreas,
    sections:[
      [['Send the code and affected equipment list','提供代码与受影响设备清单'],['Record the exact code and time from the local or central controller before any reset approved by your facilities team. Include asset IDs, affected tenancies and whether adjacent zones kept working. A photo and a single timeline make it easier to trace the first alarm across connected equipment.','在设施团队批准复位前，从本地或集中控制器记录原始代码和时间，同时提供设备编号、受影响租户以及相邻分区是否还能运行。用照片和一条时间线记录相关设备的报警，便于找到最先发生的故障。']],
      [['Local alarm or shared branch problem','区分局部报警和共用支路问题'],['One offline head points us towards that unit, its power, addressing or local communication. When a group goes offline together, we also look for a shared trunk, branch controller, interface or outdoor unit. Neither pattern is a diagnosis by itself.','单台内机离线时，我们先查该机供电、地址或局部通讯。多台同时离线时，还要考虑共用通讯干线、分支控制器、接口或室外机。影响范围只是线索，需要结合现场确认。']],
      [['Check commands, network and reported state','核对指令、网络和实际状态'],['We compare the controller’s requested mode with equipment feedback, then review the affected portion of the communication network. Some group-wide symptoms come from operating mode restrictions or shared configuration rather than a failed board.','我们对照控制器的运行模式请求与设备实际反馈，再排查受影响网络。部分整组异常可能来自运行模式限制或共用配置，需要查清后再判断控制板。']],
      [['Decide what needs repair or configuration','确定维修还是调整配置'],['A wiring issue, a lost address and a faulty board each require different work. When replacement is justified, we verify the part number, the unit generation, the installed network configuration and any commissioning settings that must be retained.','线路问题、地址丢失和控制板损坏需要不同的处理。需要更换时，我们核对配件编号、设备代际、现有网络配置及需保留的调试设置。']],
      [['Coordinate access and business impact','协调设备进场和营业影响'],['The diagnostic scope depends on access to the affected units, controller history and shared plant. We confirm ceiling or roof access and agree how many tenancies can be taken offline, and for how long, before any isolation.','诊断需要结合室内外机进场、控制器历史及共用设备。隔离设备前，我们先确认吊顶或屋顶通道，并与管理方约定受影响租户及可停机时间。']],
      [['Verify the whole affected branch','对受影响的支路复核'],['We confirm the devices respond to commands and that normal operation has resumed in the affected zones. We also check adjacent units served by the same branch and review alarm history for a repeat of the original event.','我们确认设备能接收指令、受影响分区恢复运行，也会复查同一支路的相邻设备，并查看历史记录里是否再出现原始报警。']]
    ]
  }),
  article({
    slug:'zoning', cluster:'repairs', audience:'residential', owner:'optimisation', systemId:'ducted', issue:'airflow',
    title:['Why does my ducted air conditioning have weak airflow in one zone?','风管空调某个分区风量不足，问题出在哪里？'],
    excerpt:['Weak airflow in one ducted zone may come from its damper, duct or return air path. We compare what the controller requests, what the damper does and what airflow reaches the outlet.','风管空调某个分区风量不足，可能涉及分区风阀、风管或回风路径。我们对照控制指令、风阀实际动作和末端风量定位问题。'],
    systems:[ducted], symptoms:[['Weak airflow in one zone','单个分区风量不足'],['Damper motor not moving','分区风阀执行器不动作']],
    primaryIntent:['Ducted zoning and airflow diagnosis','风管分区与送风诊断'], image:'home-guide-zoning', alt:['Concealed ducted unit and zone dampers above a ceiling','吊顶内的暗藏风管空调室内机与分区风阀'], areaIds:homeAreas,
    sections:[
      [['Record which zones are open','记录当时打开了哪些分区'],['Note whether airflow changes when other rooms open or the affected room’s door closes. Record the controller’s zone names and recent changes, such as renovation, a new grille or adjusted settings. Use your normal zone combination for comparison. The zone design must maintain the unit’s minimum airflow.','记录其他分区打开或受影响房间关门时，风量是否变化。记下控制器显示的分区名称和近期装修、更换风口或调整设置的情况。用平时的分区组合对比。分区设计须满足机组的最小风量要求。']],
      [['Follow the command to the outlet','从分区指令追查到风口'],['We check whether the controller sends the call and the actuator moves its damper through the expected range. If it moves correctly, we look at the duct, grille and available return path. A pinched branch can have the same symptom as a damper that stays closed.','我们核对控制器是否发出请求、执行器能否让风阀走完正常行程。风阀动作正常时再看风管、风口和回风。支路被挤压也可能表现得像风阀未打开。']],
      [['Select the repair and confirm compatibility','确定维修范围与兼容性'],['A failed actuator or controller output needs a compatible part and correct setup. An otherwise sound duct system may only need a local branch repair or balancing. We check minimum airflow and the manufacturer’s zoning requirements before making changes.','执行器或控制器输出端故障，需要匹配现有部件及设置。其他风管正常时，有时只需修复局部支路或做风量平衡。调整前先核对机组最小风量及厂家分区要求。']],
      [['Quote for the actual access','按实际进场条件报价'],['The cost and duration depend on finding and reaching the damper, the extent of duct repairs and whether the controller also needs work. We agree access through the roof void or ceiling before quoting work that affects finishes.','工时和费用取决于风阀定位与可达性、风管修复规模，以及控制器是否也需处理。涉及屋顶夹层或吊顶开口时，我们会先确认进场及饰面处理范围。']],
      [['Verify airflow in practical zone combinations','复核常用分区组合'],['We compare supply airflow after the work with the affected zone alone and with neighbouring zones active as appropriate. We check the general return path and confirm the controller names still correspond to the correct rooms.','我们根据系统要求复核单分区与邻近分区同时开启时的送风，并检查回风通路，确认控制器显示的分区名称与实际房间对应。']]
    ]
  }),
  article({
    slug:'repair-replace', cluster:'installation', audience:'residential', owner:'replacement', issue:'upgrade',
    title:['Comparing repair and replacement costs for an ageing air conditioner','旧空调修换评估与报价比较'],
    excerpt:['Base the choice on the verified fault, the condition of both units and parts availability. For a changeover, check the full installation scope as carefully as the new equipment price.','先确认故障、室内外机状态和配件供应，再比较维修与更换。考虑换新时，除了新机价格，也要看完整安装范围。'],
    systems:[wallSplit,ducted], symptoms:[['Repeated breakdown','反复故障'],['Old air conditioner','老旧空调'],['Unavailable replacement parts','配件缺货']],
    primaryIntent:['Repair versus replacement assessment','空调维修与换新评估'], image:'home-cover-contact', alt:['Air conditioning outdoor units and repair tools in a workshop','维修工作间内的空调室外机与工具'], areaIds:homeAreas,
    sections:[
      [['Start with what failed','先确定具体坏在哪里'],['Give us the indoor and outdoor model details, repair history and the conditions under which the problem occurs. A recurring symptom might be caused by a drain or control issue that could carry over if new equipment is installed without addressing its source.','提供室内外机型号、维修记录及故障出现条件。反复问题可能源于排水或控制条件，如果只换设备而保留原来的问题，症状仍可能出现。']],
      [['Assess the existing equipment as a pair','同时评估室内机和室外机'],['We identify the failed component and check the equipment serving the same circuit. An available sensor or drain assembly can support a targeted repair. The unit’s age informs the decision alongside its condition, confirmed parts availability and the work required to fit replacement equipment.','我们会查明故障部件，并检查同一回路上的设备。有现成的匹配配件时，传感器或排水组件等故障可以单独处理。作决定时要结合机龄、设备状态、配件供应和换机所需工作。']],
      [['Check what can be retained','确认哪些原有设施能保留'],['Reusing brackets, pipework or cabling depends on the new manufacturer’s requirements and their condition. We also check the drain route, available installation clearance and whether the property or building manager needs to approve the new outdoor unit position.','是否能沿用支架、冷媒管和电缆，要按新机厂家要求及现有状态判断。我们还会检查排水走向、安装净空，并确认室外机新位置是否需物业审批。']],
      [['Compare the two quotes on the same scope','用同一范围比较两种报价'],['Check whether a repair quote includes further diagnosis, access and follow-up testing. For replacement, clarify removal, installation materials, access equipment, electrical scope, commissioning and how any holes or finishes will be dealt with.','核对维修报价是否包括进一步诊断、进场和复测。换新报价要明确旧机移除、安装材料、进场设备、用电相关作业、调试和孔洞或饰面处理。']],
      [['Agree what a successful handover looks like','约定交付时验证什么'],['For a repair, we return to the original symptom and verify the response. For a changeover, we commission the installed equipment, confirm drainage and controller operation, and identify any scope that another trade still needs to finish.','维修后我们会回到原故障检查修复效果。换新后进行调试，确认排水和控制器正常，并说明是否还有其他工种的收尾工作。']]
    ]
  }),
  article({
    slug:'pump-room', cluster:'plant', audience:'industrial', owner:'maintenance', systemId:'pumps', issue:'pump',
    title:['What does vibration or seal leakage tell us about a chilled water pump?','冷冻水泵振动、密封漏水和压差偏低，各说明什么？'],
    excerpt:['Vibration, seal leakage and low differential pressure are different clues. We compare them with pump speed, duty status and operating readings to see whether the problem belongs to the pump, its control or the wider water circuit.','振动、密封漏水和压差偏低是不同线索。我们结合泵速、主备状态和运行读数，区分泵体、控制和整个水系统的问题。'],
    systems:[pumps,chilledWater,vsd], symptoms:[['Pump vibration','水泵振动'],['Mechanical seal leaking','机械密封漏水'],['Low differential pressure','压差过低']],
    primaryIntent:['Pump-room inspection and planned repair','泵房检查与计划维修'], image:'home-guide-pumps', alt:['Pumps and connected pipes in an HVAC plant room','暖通机房内的水泵和连接管道'], areaIds:plantAreas,
    sections:[
      [['Record the circuit and pump duty','记录水路与泵的主备状态'],['Send the asset ID, the water circuit and whether the symptom occurs on duty, standby changeover or at a particular drive speed. Include when seal leakage appears and whether differential pressure was recorded at the pump or farther along the distribution system.','提供设备编号、所属水路，以及故障出现于主泵运行、主备切换还是某一变频转速。说明密封何时漏水，以及压差读数来自水泵处还是下游末端。']],
      [['Distinguish mechanical and hydraulic symptoms','区分机械与水力问题'],['Noise or vibration can justify checking bearings, coupling alignment, mounts and operation away from the intended duty point. Low pressure farther downstream may reflect valve position, a restriction or an inaccurate sensor. We compare readings under a known operating condition.','振动或异响需要考虑轴承、联轴器对中、底座和偏离设计工作点等因素。下游压差偏低还可能涉及阀门、阻力或传感器误差。我们在明确工况下对照读数。']],
      [['Check the seal and its operating conditions','核对密封及其工作条件'],['A leaking seal can be the damaged component while vibration or unsuitable operating conditions contribute to failure. We check the pump model, seal arrangement and operating fluid to identify compatible parts and decide whether associated work is needed.','密封漏水可以是部件损坏，同时振动或不良工况也可能促使其失效。我们会核对泵型、密封结构和工作介质，确定兼容件，并判断是否要同步处理其他问题。']],
      [['Plan isolation and the repair quotation','规划隔离与维修报价'],['A pump serving an occupied building may need a verified standby path, suitable isolation valves and agreement on drainage and reinstatement. Quote factors include the failed parts, lifting or coupling work, water handling and the available shutdown window.','服务在用楼宇的水泵可能需要先确认备用回路、隔离阀状况及排水补水安排。报价受配件、吊装或联轴器作业、水处理及可用停机时段影响。']],
      [['Prove operation when the pump returns to duty','复机后验证主备和运行表现'],['We check for leakage, compare vibration and pressure under similar conditions, and confirm the pump responds to its usual commands. Where included in the agreed scope, we verify duty and standby changeover and provide the recorded readings.','复机后检查漏水，并在相近工况下对比振动和压力，确认泵能响应正常指令。约定范围包含主备切换时，我们会复核切换并提供读数。']]
    ]
  }),
  article({
    slug:'chilled-water', cluster:'plant', audience:'industrial', owner:'industrial-hvac', systemId:'chiller', issue:'cooling',
    title:['Chilled water cooling is weak. Where could the system be losing capacity?','冷冻水系统供冷不足，该查主机、水路还是末端？'],
    excerpt:['Compare cooling demand with chilled water temperatures, distribution and terminal performance. If the chiller is producing cold water, the next question is whether enough of it reaches the coils and transfers heat.','先对照制冷需求、冷冻水温度、输配情况和末端表现。主机能供冷时，下一步是确认水量是否足以到达盘管，以及末端是否有效换热。'],
    systems:[chilledWater,chiller,pumps,fcu], symptoms:[['Chilled water low flow','冷冻水低流量'],['Warm chilled water supply','冷冻水供水温度偏高'],['Poor terminal cooling','末端供冷不足']],
    primaryIntent:['Chilled water flow and capacity diagnosis','冷冻水流量与制冷诊断'], image:'home-guide-chilled-water', alt:['Insulated pipework in a central chilled water plant','中央冷冻水机房内的保温管路'], areaIds:plantAreas,
    sections:[
      [['Find the scale of the cooling loss','判断供冷下降的范围'],['Record whether one tenancy, a riser or the whole building is affected. Note recent changes to load, operating hours or plant staging. The number of affected terminal units helps us decide which part of the circuit to inspect first.','记录受影响的是单一租户、某根立管供水范围还是整楼。说明近期负荷、运行时段和机组投切的变化。受影响末端数量有助于确定优先排查的水路。']],
      [['Compare plant, distribution and terminals','对照主机、水路和末端'],['We compare plant supply and return temperatures with available flow, pump state and relevant differential pressure. At the affected coil, we check whether the control valve, water temperatures and airflow respond to demand. The comparison locates where performance changes.','我们将机房供回水温与流量、泵状态和相关压差对照。在受影响盘管处再核对水阀、水温和风量是否响应需求，从而找出性能在哪个环节下降。']],
      [['Assess readings in context','结合工况解读读数'],['A small supply-to-return temperature difference can accompany light load, excess flow or poor heat transfer. We interpret it alongside valve positions, fan operation and recent trends. Repeated readings are more useful when taken under comparable loads.','供回水温差较小可能与低负荷、流量偏大或换热不良有关。需要结合阀位、风机状态及趋势解读。在相近负荷下复测更有参考意义。']],
      [['Agree a targeted scope and compatible components','明确有针对性的方案与部件'],['We scope the component or condition that limits capacity, such as an obstructed strainer, a misreading sensor or a valve that fails to follow its command. Replacement parts must match the circuit conditions and control requirements.','我们针对已发现的限冷因素确定方案，例如过滤器堵塞、传感器读数偏差或阀门未执行指令。替换部件须与水路工况及控制要求相符。']],
      [['Plan the visit and verify under load','安排上门并在有负荷时复核'],['Accessible data and test points affect the depth of the first visit. Any water shutdown needs a defined service impact and reinstatement plan. After the work, we compare plant and affected terminal readings under normal load where available.','可用数据与测点决定首次上门可确认的范围。涉及水系统停机时，需要说明影响和复机安排。完成后，在条件允许时以正常负荷复核主机和受影响末端的读数。']]
    ]
  }),
  article({
    slug:'bms', cluster:'controls', audience:'industrial', owner:'optimisation', systemId:'bms', issue:'alarm',
    title:['What causes a BMS alarm in an HVAC system?','楼控系统报警，怎样区分传感器、变频器和设备故障？'],
    excerpt:['A building management system alarm reports a condition or a missing signal. Comparing the earliest alarm, trend history and equipment feedback tells us whether the issue begins at a sensor, control command, drive or the equipment it serves.','楼控报警反映某种状态或信号缺失。我们将最早报警、趋势和现场设备反馈对照，判断问题来自传感器、控制指令、变频器还是受控设备。'],
    systems:[bms,vsd,chilledWater], symptoms:[['BMS alarm','楼控报警'],['Drive trips','变频器跳停'],['Sensor trend anomaly','传感器趋势异常'],['Equipment offline','设备离线']],
    primaryIntent:['BMS alarm and control sequence diagnosis','楼控报警与控制逻辑诊断'], image:'home-guide-bms', alt:['Open building management control cabinet with HVAC modules and terminals','打开柜门后可见暖通控制模块和接线端子的楼控柜'], areaIds:plantAreas,
    sections:[
      [['Retain the sequence of events','保留报警的先后顺序'],['Export alarm times and a trend window or take screenshots before clearing events. Include the asset ID and any change to operating schedules, setpoints, controls or plant status. A high-priority alarm may follow an earlier low-priority signal.','清除报警前导出报警时间和相关趋势，或保存截图。提供设备编号和近期排班、设定值、控制或机组状态变化。高优先级报警有时由更早的低优先级信号触发。']],
      [['Separate command, feedback and field condition','区分控制指令、设备反馈和现场工况'],['We compare what the BMS asks the device to do with the drive or equipment feedback. If a device is offline, we check whether it has power and whether other equipment on the same network segment is reporting. Unexplained pressure readings call for a check of the sensor and signal path. A drive trip can also reflect equipment load or a supply problem.','我们对照楼控下发的指令与变频器或设备反馈。设备离线时，先核对供电和同一网络分段的其他设备是否正常上报。压力读数与现场工况不符时，检查传感器和信号路径。变频器跳停也可能涉及设备负荷或供电问题。']],
      [['Determine the repair without clearing the symptom only','按故障原因确定处理范围'],['We determine whether the cause lies in instrumentation, wiring, drive equipment, permissions or the control sequence. Replacement hardware needs compatible signals and settings, and any sequence change must preserve the site’s safety interlocks and relevant plant constraints.','我们区分仪表、接线、驱动设备、权限和控制逻辑各类原因。更换硬件时需匹配信号与设置；修改逻辑时应保留安全联锁和机组运行约束。']],
      [['Confirm access, interfaces and the quotation','确认访问、系统接口和报价'],['The amount of existing trend data, available access and ownership of third-party interfaces all affect the scope. We agree how the facilities team will authorise access and who can isolate equipment before proposing adjustments or replacements.','趋势记录、可用权限和第三方接口的责任归属都会影响范围。作出调校或换件建议前，我们先确认设施团队如何授权访问和设备隔离。']],
      [['Verify alarms and equipment operation together','同时复核报警和设备实际运行'],['We observe the controlled equipment under its normal sequence and check that its status reads correctly at the BMS. We record any changes, the conditions used to verify them and whether an intermittent fault needs further monitoring.','我们在正常控制逻辑下观察实际设备，同时核对楼控显示的状态。记录变更、验证工况，以及间歇故障是否仍需后续监测。']]
    ]
  }),
  article({
    slug:'ppm', cluster:'maintenance', audience:'commercial', owner:'maintenance', issue:'maintenance',
    title:['What should a commercial HVAC maintenance agreement include?','商业暖通维保合同应包含哪些设备、频次和报告？'],
    excerpt:['A useful maintenance agreement names the assets, assigns tasks and frequencies, and specifies the records you will receive. Planned work, repairs and access allowances should be clear enough for a property manager to compare quotes.','维保合同应列明设备、各项工作及频次，并约定交付哪些记录。物业经理应能从报价中看清计划维保、故障维修和进场费用的范围。'],
    systems:[ahu,fcu,vrf,chiller], symptoms:[['Asset register','设备台账'],['Planned preventative maintenance','计划预防性维保'],['Multi-site servicing','多点物业维保']],
    primaryIntent:['Commercial HVAC maintenance contract','商业暖通维保合同'], image:'home-detail-commercial', alt:['Ceiling cassette and exposed building services in a commercial space','商业空间中的吸顶空调和外露管线'], areaIds:officeAreas,
    sections:[
      [['Agree the asset register before comparing quotes','比价前先统一设备台账'],['List sites, asset IDs, locations and equipment types. Confirm shared and tenancy-owned assets, equipment that cannot be reached during normal hours and any assets with outstanding defects. An unknown asset count makes two prices difficult to compare.','列明场所、设备编号、位置和机型。确认公用和租户自有设备、常规时段无法进场的设备及遗留故障。设备数量不清楚时，两个报价很难直接比较。']],
      [['Tie frequency to equipment and site use','按设备和现场用途确定频次'],['We develop inspection and servicing tasks around equipment type, manufacturer guidance, usage and the effect of failure. For example, a busy tenancy’s filters and a central plant’s shutdown work can sit on different schedules.','我们按机型、厂家建议、使用情况和故障影响安排检查与维保。高使用强度商铺的滤网检查与中央机房的停机保养，可以采用不同周期。']],
      [['Define what is included when defects are found','约定发现缺陷后的处理范围'],['Routine items, consumables, specialist testing and breakdown repairs can be priced differently. Ask which filters or materials are included, whether a permit or lift is allowed for, and how extra work is authorised. Where replacement filters are included, confirm their required grade and size.','例行工作、耗材、专项检查和故障维修可能分别计价。应明确哪些滤网或材料包含在内、是否计入许可和升降设备，以及额外作业如何授权。涉及更换滤网时，还应确认级别及尺寸。']],
      [['Keep the visit and reporting process usable','让进场流程和报告便于执行'],['Before the first service, agree operating windows, keys, building inductions and a contact for urgent findings. A useful service report identifies the assets visited, work completed, readings where relevant, unresolved defects and recommended priorities.','首次作业前约定运行窗口、钥匙、入场登记和紧急问题的联系人。报告应标明已处理设备、完成工作、适用的测量值、遗留缺陷及建议处理顺序。']],
      [['Track what changes after the first cycle','首轮完成后复核实际效果'],['Check report entries against the contract and follow up assets marked inaccessible. Review repeat faults and changes in occupancy or use before renewing the maintenance schedule. Base additions or frequency changes on those findings.','将报告与合同对照，并跟进标注为无法进场的设备。更新维保计划前，回顾反复故障及物业使用变化，再据此新增项目或调整频次。']]
    ]
  }),
  article({
    slug:'split-system-installation-only', cluster:'installation', audience:'residential', owner:'installation', systemId:'wall-split',
    title:['Preparing a customer-supplied split system for installation','自购分体空调安装前的设备匹配与现场评估'],
    excerpt:['An installation-only assessment starts with the proposed indoor and outdoor pairing. The site then determines the pipe route, drainage, electrical scope and access included in the quote.','单独安装自购分体空调时，先核对室内外机能否配对，再根据现场确认报价包含的走管、排水、电气和进场范围。'],
    systems:[wallSplit,['Multi-split air conditioning','多联分体空调']], symptoms:[['Customer-supplied split system','自购分体空调'],['Back-to-back installation','背靠背安装'],['Apartment outdoor unit','公寓室外机安装']],
    primaryIntent:['Customer-supplied air conditioning installation','自购空调安装报价'], image:'home-cover-residential', alt:['Wall-mounted air conditioner installed in a home','住宅内已安装的壁挂空调'], areaIds:homeAreas,
    sections:[
      [['Confirm the complete equipment set','确认设备齐全且匹配'],['Provide the indoor and outdoor model labels, controller details and purchase information. Tell us whether the equipment is new or previously installed and whether any accessories were supplied separately. On multi-split systems, confirm every indoor head and the proposed outdoor unit.','请提供室内外机铭牌、控制器资料及购买信息，说明设备是全新还是拆下重装，以及附件是否另购。多联分体应列出每台室内机及计划配套的室外机。']],
      [['Show the preferred locations and route','提供拟安装位置和走管路线'],['Photos should show the wall below and around the indoor position, the outdoor location and the distance or level change between them. We assess service clearances, neighbour exposure and whether condensate can drain by gravity or requires a pump.','照片应包括室内机位置周边墙面、室外机位置，以及两者间距离或高差。我们会评估检修净空、对邻里的影响，并确认可否靠重力排水或需要排水泵。']],
      [['Confirm compatibility before installation','安装前核对配置和材料'],['We check the manufacturer’s approved pairing, line length and height limits along with the required power and drainage route. For pipe reuse, we also check the existing diameter, condition and previous use against the new model’s requirements. Brackets and wiring need their own suitability checks.','我们核对厂家允许的机型配对、冷媒管长度和高差限制，以及供电和排水路径。若拟沿用冷媒管，还要根据新机要求核对原管径、状态和使用历史。支架和线路也须分别确认能否使用。']],
      [['Compare equipment supply and installation scope','对照设备供货与安装范围'],['Ask the supplier to itemise the indoor and outdoor units, controller and accessories in a supply-and-install quote. For installation only, put the equipment and accessories you already own on the same list. Check whether each quote includes mounting, the specified pipe and drain routes, electrical work, removal of old equipment and commissioning. A quote can then identify what needs a site assessment or a separate allowance.','比较供货安装报价时，请列明室内机、室外机、控制器及附件。只做安装时，请列出现有设备及附件。逐项核对报价是否包含固定支架、指定配管及排水路线、电气工作、拆旧和调试，再确认哪些项目需现场勘察或另行报价。']],
      [['Know what changes the installation price','哪些条件会改变安装报价'],['An indoor unit and outdoor unit on opposite sides of one accessible wall usually need a different scope from a second-storey installation or a concealed route. Clarify allowances for access equipment, wiring, pipe covers, removal of an existing unit and building approvals.','设备位于同一面易进场墙体两侧，与二楼安装或隐藏走管的作业范围通常不同。报价格时应确认升降设备、线路、管槽、拆旧及物业审批各由谁负责。']],
      [['Review commissioning and handover','确认调试和交付内容'],['The handover should cover operating modes, drainage, controller use and any agreed checks of the new installation. Keep the model and serial information, and confirm how any product defect on customer-supplied equipment will be referred to the supplier.','交付应涵盖运行模式、排水、控制器使用及约定的安装核验。保留型号和序列号资料，并提前确认自购设备若有产品缺陷，应如何联系供货方。']]
    ]
  }),
  article({
    slug:'ducted-air-conditioning-design', cluster:'installation', audience:'residential', owner:'installation', systemId:'ducted',
    title:['Planning ducted air conditioning for a two-storey home','两层住宅装风管式空调，如何规划分区、回风和屋顶空间？'],
    excerpt:['Start with the rooms and times you want to condition, then confirm duct routes, return air and service access across both floors. Unit selection follows the layout and heat load rather than floor area alone.','先确认哪些房间需要在哪些时段供冷供暖，再核对两层的风管走向、回风和检修空间。机组选型应结合房间布局及热负荷，单看面积不够。'],
    systems:[ducted], symptoms:[['Two-storey house','两层住宅'],['Zoned ducted system design','风管式空调分区设计'],['Return air','回风规划'],['Limited roof space','屋顶空间有限']],
    primaryIntent:['Whole-home ducted air conditioning installation','全屋风管空调安装'], image:'advice-10', alt:['Ducted air conditioning supply slot and return grille in a living room ceiling','客厅天花板上的风管空调条形送风口与回风格栅'], areaIds:homeAreas,
    sections:[
      [['Map how each floor is used','分清两层房间的使用方式'],['Mark bedrooms, living areas, floor levels and occupied periods on a plan. Note which doors are usually closed, windows with strong sun and existing comfort problems. We use the likely load, available duct routes and each floor’s operating hours to compare a shared system with separate systems.','把卧室、起居区、楼层及使用时段标在平面图上，并说明通常关门的房间、日晒强的窗户和已有的舒适度问题。我们结合预计负荷、可用风管路线和两层的使用时段，比较共用一套与分开配置的方案。']],
      [['Find a route for supply and return air','同时确定送风和回风路径'],['We check the route from the proposed indoor unit to both floors, including risers, bulkheads and structural obstructions. Each supplied room needs a return air path. Closed doors and restrictive grilles can affect airflow even when the outlet and duct are correctly sized.','我们核对室内机到上下两层的走管路线，包括竖向通道、局部吊顶及结构障碍。每个送风房间都需要回风路径，即便风口和风管尺寸合适，关门或回风格栅受限也会影响气流。']],
      [['Design zones around the unit’s operating range','按机组运行范围设计分区'],['Grouping rooms with similar use can make the controls easier to use. The selected indoor unit still needs to move sufficient air when only smaller zones call. We check the zoning controller and damper arrangement against the equipment’s minimum airflow and compatible options.','使用时段相近的房间划成同一区，控制会更简单。仅小分区请求运行时，机组也需要足够风量。我们按机型的最小风量及兼容配置核对分区控制器和风阀方案。']],
      [['Budget for access and building coordination','考虑检修空间及建筑配合'],['Quotes can differ because of a floor-to-floor riser, new bulkheads, ceiling access, electrical work and finish reinstatement. We also need space to remove filters, work on controls and reach the drain after installation. Resolve these details before ceiling works close the cavity.','跨层竖向管线、局部吊顶、检修口、电气及饰面复原会使不同报价产生差异。安装后也必须能拆滤网、检修控制和接触排水。应在封闭吊顶前协调这些条件。']],
      [['Verify representative zones at handover','交付时复核有代表性的分区'],['We confirm the correct rooms respond to each zone setting, check airflow with representative doors and zones in their usual positions, and review the controller and filter access with the customer.','交付时确认每个分区控制正确对应房间，并在典型房门状态与分区组合下复核风量，再向客户说明控制方法和滤网检修位置。']]
    ]
  }),
  article({
    slug:'fcu-leaking-water', cluster:'commercial', audience:'commercial', owner:'commercial-hvac', systemId:'fcu', issue:'leak',
    title:['Fan coil unit dripping or losing temperature control. Which side do we check?','办公室风机盘管滴水或温度失控，如何区分水路、送风和排水？'],
    excerpt:['Identify whether water is coming from condensate, an insulated pipe surface or a pressurised connection. For poor temperature control, check whether air is moving and whether the water valve and coil are responding to the zone demand.','先分辨滴水来自冷凝水、管道保温表面还是带压接头。遇到温控异常，则要核对送风量，以及水阀和盘管是否响应分区需求。'],
    systems:[fcu,chilledWater], symptoms:[['Fan coil leaking water','风机盘管漏水'],['Zone temperature swings','分区温度不稳'],['Valve actuator fault','水阀执行器故障']],
    primaryIntent:['Commercial fan coil unit diagnosis and repair','商业风机盘管诊断与维修'], image:'hvac-fcu', alt:['Horizontal fan coil unit with insulated water pipes and a condensate drain above an office ceiling','办公室吊顶内连接保温水管和冷凝水排水管的卧式风机盘管'], areaIds:officeAreas,
    sections:[
      [['Send the asset ID and affected zone','提供设备编号与受影响区域'],['Record when the water or comfort complaint occurs, including whether cooling was active and whether other fan coils are affected. Give the asset number from the plan or asset register if the unit is behind a locked or high ceiling panel.','记录滴水或舒适度投诉出现的时间、制冷是否运行，以及其他风机盘管是否受影响。若设备在高处或锁闭吊顶内，可从图纸或台账提供编号。']],
      [['Distinguish condensate from a water circuit leak','分辨冷凝水与水路泄漏'],['We trace the visible water back to the tray, drain, pump or pipework. Condensation can form on a cold surface with damaged insulation. A leaking valve or union belongs to the pressurised water circuit and can call for isolation of the affected branch.','我们沿水迹追查接水盘、排水管、水泵和连接管路。低温表面保温损坏时可能结露。若带压水路的阀门或接头漏水，可能需要隔离对应支路。']],
      [['Check airflow, valve stroke and coil response','检查送风、水阀行程与盘管响应'],['We compare controller demand with fan operation and the valve’s actual movement. A fan problem can reduce airflow, while a valve or actuator fault can prevent the coil receiving the right water flow. Trend readings or supply air measurements help separate the pathways.','我们对照控制需求、风机运行与水阀实际动作。风机问题可造成低风量；水阀或执行器故障可能使盘管得不到所需水量。趋势或送风测量有助于分辨这两类路径。']],
      [['Confirm the repair parts and work window','确认配件和可施工时段'],['A drain clear, insulation repair and water-valve replacement need different materials and access. For a new actuator, match the valve connection and supply and control signals. For water work, agree who can isolate and reinstate the affected section.','疏通排水、修补保温和更换水阀所需材料及进场方式不同。执行器需核对阀体连接、供电和控制信号。水路作业前应确认由谁隔离、恢复受影响区域。']],
      [['Verify the terminal under normal demand','在正常需求下复核末端'],['We run the unit through the relevant operating modes and check air output, valve response and evidence of leakage. Where the drain or tray was involved, we verify water exits to the intended point and inspect nearby finishes.','我们复核相关运行模式的出风和阀门响应，并查看有无重新漏水。若维修涉及排水或接水盘，还需验证水到达指定出口，并检查附近饰面。']]
    ]
  }),
  article({
    slug:'split-system-service-checklist', cluster:'maintenance', audience:'residential', owner:'maintenance', systemId:'wall-split', issue:'maintenance',
    title:['What should routine split system maintenance cover beyond the filter?','分体空调保养除了滤网，还应检查哪些位置？'],
    excerpt:['A routine service can check the indoor coil, fan, condensate path and outdoor unit condition as well as the filters. Which items need cleaning, repair or further testing depends on the model and what the inspection finds.','例行保养可检查滤网、室内盘管、风轮、冷凝水路径和室外机状态。具体需要清洁、维修还是进一步检测，要按机型和现场结果确定。'],
    systems:[wallSplit], symptoms:[['Dirty filter','滤网脏堵'],['Reduced airflow','风量下降'],['Musty smell','空调有异味']],
    primaryIntent:['Routine split system service and cleaning','分体空调例保与清洗'], image:'residential-system', alt:['Wall-mounted split air conditioner opened to expose the filter and coil','打开前盖后可见滤网与盘管的壁挂式分体空调'], areaIds:homeAreas,
    sections:[
      [['Describe the use and symptoms','说明设备用途和目前症状'],['Tell us how heavily the unit is used, whether it serves a dusty or high-use room and whether there is an odour, visible dripping or low airflow. An existing fault may need a diagnostic visit alongside the maintenance scope.','说明空调使用强度、房间是否多尘，以及有无异味、滴水或低风量。已有故障时，例保之外还可能需要安排故障诊断。']],
      [['Check the indoor air and drainage paths','沿室内送风与排水路径检查'],['We inspect the filter, indoor coil face, fan condition and air outlet. We assess the condensate tray and drainage as needed, protecting furnishings and finishes during cleaning. We also check that the indoor unit responds consistently to its controller.','我们检查滤网、室内盘管表面、风轮和风口，按现场需要检查接水盘和排水。清洁时保护家具和墙面饰面，并确认室内机能稳定响应控制器。']],
      [['Assess the outdoor unit and cleaning scope','评估室外机与清洁范围'],['We look for obstructions around the coil and any signs of damaged fixings or exposed insulation. A routine service differs from a deeper strip-down or refrigerant fault diagnosis. Cleaning materials and access must suit the particular equipment and finish.','我们检查室外盘管周边是否受阻，以及固定件和保温有无损坏。例保、深度拆洗和冷媒故障诊断的范围不同，清洁材料和进场方式须与设备及饰面相适应。']],
      [['Quote around access and observed condition','按进场和设备状态确认价格'],['The number of indoor heads, outdoor access, drain arrangement and level of contamination affect the work. We explain when a defect needs a separate repair, and what filters or replacement parts would be involved.','室内机数量、室外机进场、排水配置和污垢程度都会影响工作量。发现需要另外维修的缺陷时，我们会说明涉及哪些滤网或配件。']],
      [['Check operation and agree the next interval','复核运行并确定下次保养安排'],['We confirm the agreed operating modes, airflow and drainage checks after servicing. Discuss the next interval using the manufacturer’s guidance, operating hours and actual contamination found during the visit.','保养完成后复核约定的运行模式、风量和排水。再依据厂家指引、使用时长和本次检查的污垢程度确定下次保养安排。']]
    ]
  }),
  article({
    slug:'office-fitout-hvac-planning', cluster:'installation', audience:'commercial', owner:'installation', systemId:'vrf',
    title:['When should HVAC design enter an office fit-out?','办公室装修，VRF、风管和控制系统应何时介入？'],
    excerpt:['Coordinate HVAC before the ceiling plan and partitions are finalised. Review ventilation, equipment capacity, access and controls before relocating terminals or connecting a new tenancy to shared plant.','在吊顶和平面隔断定稿前就应协调空调与通风。移动送风末端或接入共用系统前，先核对通风、容量、检修和控制条件。'],
    systems:[vrf,ducted,ahu,bms], symptoms:[['Office fit-out','办公室装修'],['Tenant HVAC','商铺或租户进场装修'],['New meeting rooms','新增会议室'],['Commercial commissioning','商业空调调试']],
    primaryIntent:['Commercial fit-out HVAC installation and commissioning','商业装修空调安装与调试'], image:'home-scene-commercial', alt:['Ceiling cassette above a glass-fronted commercial interior','玻璃幕墙商业空间上方的天花吸顶式空调'], areaIds:officeAreas,
    sections:[
      [['Collect the plans and base-building requirements','收集装修图及原楼条件'],['Supply the tenant layout, expected occupancy, room uses and building manager’s requirements. A new meeting room, enclosed office or server room can change cooling, ventilation and controls even when the existing equipment is retained.','提供租户平面图、预计人数、房间用途和楼宇管理要求。即使保留现有设备，新会议室、封闭办公室或机房也可能改变冷量、通风和控制需求。']],
      [['Review ceiling services before installation','施工前协调吊顶内的各类设施'],['We review the equipment, duct routes, grilles, sensors and maintenance access against lighting, sprinklers and other trades. Check how fresh air reaches occupied rooms and that the proposed work maintains a viable return air path.','我们把机组、风管、风口、传感器和检修空间与灯具、喷淋及其他工种协调，确认新隔断后的房间仍有新风和可用回风路径。']],
      [['Determine what can connect to the existing system','确认哪些设备能接入原有系统'],['If using existing VRF or shared plant, confirm available capacity and approved indoor units, branch connections and controller integration. A standalone unit or revised duct layout may serve a different requirement. Agree the interface scope with the base-building team.','沿用现有 VRF 或共用机房时，需确认可用容量、室内机配对、支路连接及控制接入。独立机组和调整风管则可能解决不同需求。接口范围要与原楼设施团队确认。']],
      [['Quote and programme around access and occupation','按进场和使用安排报价与工序'],['A fit-out scope may include isolation, concealed work, staged access, out-of-hours coordination and building approvals. Confirm who provides ceiling openings, specialist controls work and final reinstatement, and allow for commissioning before occupation.','装修范围可能涉及隔离、隐蔽工程、分批进场、非营业时段协调和楼宇审批。应明确开吊顶、专项楼控作业和复原的责任，并给入驻前调试预留时间。']],
      [['Commission rooms under their intended use','按房间设计用途逐项调试'],['We verify zone response, airflow and controller operation under the agreed operating conditions. Where relevant, we check integration with the base building, record settings and explain how the tenancy team can report a comfort or controls fault.','我们在约定工况下验证分区响应、风量和控制。适用时还会检查与原楼系统的联动、记录设置，并说明租户团队如何报送舒适度或控制故障。']]
    ]
  }),
  article({
    slug:'ahu-airflow-troubleshooting', cluster:'commercial', audience:'commercial', owner:'commercial-hvac', systemId:'ahu', issue:'airflow',
    title:['Several zones have low airflow. Where should an AHU diagnosis start?','多个区域送风不足，应先查 AHU 滤网压差还是风机？'],
    excerpt:['Find out whether the affected zones share the same AHU, then compare its actual airflow, filter pressure drop and fan response. A filter reading alone cannot distinguish a blocked filter from low fan output or a problem elsewhere in the air path.','先确认受影响区是否共用空气处理机组，再对照风量、过滤器压差和风机响应。单看滤网压差无法区分滤网堵塞、风机出力低和其他风路问题。'],
    systems:[ahu,bms,vsd], symptoms:[['Low supply airflow','送风量不足'],['Filter differential pressure alarm','滤网压差报警'],['Supply fan underperforming','送风机出力不足']],
    primaryIntent:['AHU airflow diagnostics and repair','空气处理机组送风诊断与维修'], image:'hvac-ahu', alt:['Modular air handling unit with service doors and large rectangular ducts','带检修门和大型矩形风管的多段式空气处理机组'], areaIds:officeAreas,
    sections:[
      [['Map the complaints to one system','把投诉范围对应到实际系统'],['Identify affected floors, the start time and whether airflow varies with occupancy. Share the AHU asset ID and recent filter, fan or controls work. A fan or damper may switch to a reduced setting outside occupied hours. Matching the schedule with commanded and actual airflow helps isolate the change.','说明受影响楼层、问题开始时间及风量是否随使用时段变化，并提供机组编号和近期滤网、风机或控制作业记录。非使用时段的风机或风阀可能会按计划降低输出。把时段计划与指令和实际风量对照，有助于定位变化。']],
      [['Read the pressure drop at a known airflow','在明确风量下解读过滤压差'],['Pressure drop varies with airflow and filter condition. We compare the filter reading, fan speed or delivery, and previous measurements where available. We also check for failed pressure sensing or dampers that remain out of position.','过滤器压差随风量及滤网状态变化。我们结合压差、风机转速或风量及既往记录判断，也会核对压差测量是否正确、风阀是否停在异常位置。']],
      [['Trace the air path beyond the filter','继续追查过滤器以外的风路'],['We check fan demand and feedback, supply and return restrictions, and damper response. If the central airflow is available, we compare affected branches and terminal controls. This helps decide whether the main unit or distribution limits delivery.','我们检查风机请求与反馈、送回风阻力和风阀响应。如主机送风正常，再对比受影响支路和末端控制，以区分主机和分配问题。']],
      [['Match components and coordinate the shutdown','核对配件并协调停机'],['Filter replacements need the specified grade, dimensions and sealing arrangement. Fan or drive work requires matching the installed equipment and operating requirements. The quote accounts for safe access, replacement scope, controls coordination and an agreed window for interruption.','更换过滤器需匹配级别、尺寸和密封方式。维修风机或变频器需核对已装设备和运行要求。报价要计入进场、更换范围、控制配合及约定停机窗口。']],
      [['Verify central output and occupied zones','复核主机输出与实际使用区域'],['After the work, we compare pressures and airflow when the relevant zones call for air. We confirm the complaints have improved and record the operating conditions so later service readings can be compared on a similar basis.','作业后在相关分区请求送风时对比压力与风量，确认实际使用区域的异常是否改善，并记录工况，方便后续维保用相近条件比较。']]
    ]
  }),
  article({
    slug:'chiller-planned-maintenance', cluster:'plant', audience:'industrial', owner:'maintenance', systemId:'chiller', issue:'maintenance',
    title:['How to plan chiller maintenance without unnecessary tenant disruption','冷水机组年度维保和计划停机，如何降低对租户的影响？'],
    excerpt:['Separate work that can be done while monitoring the plant from work that needs isolation. Agree the real cooling impact, standby capacity and restart checks before choosing a shutdown window.','先分清可在运行中观察记录的项目与必须停机隔离的项目。选停机窗口前，应确认实际供冷影响、备用能力及复机检查。'],
    systems:[chiller,chilledWater,bms], symptoms:[['Annual chiller maintenance','冷水机组年度维保'],['Planned shutdown window','计划停机时段'],['Standby capacity','备用供冷能力']],
    primaryIntent:['Planned chiller maintenance and shutdown','冷水机组计划维保与停机安排'], image:'home-guide-maintenance', alt:['Chiller plant with connected pumps and water distribution pipework','带有水泵和输配管路的冷水机房'], areaIds:plantAreas,
    sections:[
      [['Gather asset and load information early','提前收集机组与负荷信息'],['Obtain the chiller models, service history, outstanding alarms, water treatment information and occupancy patterns. Ask which loads are critical and whether the standby plant can meet those loads during the intended window.','整理机组型号、维保记录、遗留报警、水处理信息及使用规律。确认哪些区域属于关键负荷，以及预计停机期间备用系统是否承担得起。']],
      [['Split pre-shutdown checks from isolated tasks','区分停机前检查与隔离作业'],['Record relevant plant temperatures, flow, alarms and staging behaviour while the plant is available. Agree which work needs isolated water, electrical or refrigerant circuits. The task list should reflect the manufacturer’s requirements and the plant configuration.','在机组可运行时记录相关水温、流量、报警和投切逻辑。明确哪些工作需要隔离水路、电路或冷媒回路。作业清单应以厂家要求和实际系统配置为准。']],
      [['Confirm materials and any resulting repairs','核对耗材及缺陷处理方式'],['Identify compatible consumables and service parts before the planned date. If earlier readings suggest a defect, list it separately for diagnosis or approval. Maintenance, defect rectification and equipment replacement may require separate work scopes.','计划日期前确认适配的耗材和备件。前期读数提示可能有故障时，单列为诊断或待批准项目。维保、缺陷修复和设备更换可分别确定范围。']],
      [['Define who can remove and reinstate plant','约定停复机责任及成本边界'],['Confirm the facility team’s approvals, access, equipment isolation arrangements and the occupants to notify. Quotation factors include the type and number of chillers, shared water systems, site access, after-hours requirements and any specialist work.','确认设施团队审批、进场、设备隔离安排及需通知的使用方。报价取决于主机类型和数量、共用水路、进场时段、非营业时段需求及专项作业。']],
      [['Verify restart and log any follow-up','复机后核验并记录待办事项'],['Agree who releases the equipment back to normal operation. Check the chiller and connected pumps, expected temperature response, alarms and plant controls at the agreed operating point. Report deferred items and the readings used to confirm reinstatement.','明确谁准许设备恢复运行。在约定工况下核对主机及配套水泵、温度响应、报警和控制。报告应记录待处理事项以及用于确认复机的读数。']]
    ]
  }),
  article({
    slug:'commercial-chiller-replacement', cluster:'plant', audience:'industrial', owner:'replacement', systemId:'chiller', issue:'upgrade',
    title:['Replacing a chiller in an occupied building. How do we stage the work?','在用楼宇更换冷水机组，如何分阶段施工与调试？'],
    excerpt:['A staged replacement starts with a load and continuity plan. Check the capacity of the remaining plant, how the new chiller connects to water, power and controls, and which handover checks confirm cooling before any further shutdown.','分阶段换机先要明确负荷和供冷连续性。需核对剩余机组能力、新机的水路供电和楼控接口，以及下一次停机前必须完成的复核。'],
    systems:[chiller,chilledWater,pumps,bms], symptoms:[['Chiller changeover','冷水机组换新'],['Staged shutdown','分阶段停机'],['Cooling continuity','供冷连续性'],['Plant commissioning','机房调试']],
    primaryIntent:['Staged commercial chiller replacement','商业冷水机组分阶段换新'], image:'home-cover-industrial', alt:['Air-cooled chiller with water pipes on a commercial roof','商业楼宇屋面上连接水管的风冷冷水机组'], areaIds:plantAreas,
    sections:[
      [['Define critical loads and available redundancy','确认关键负荷和备用能力'],['Start with operating logs, current plant drawings and the tenant or process loads that must remain in operation. Assess whether the remaining plant can handle those loads and agree whether temporary cooling is needed before a chiller is isolated.','先查看运行记录、现有机房图纸及必须持续供冷的租户或工艺负荷。隔离旧机前，评估余下主机的能力，并约定是否需要临时冷源。']],
      [['Check connection and installation compatibility','确认系统接口与安装条件'],['Review design flow, temperatures, pressure drops, electrical supply and BMS points for the proposed chiller. Include transport and lifting clearances, the equipment footprint, service access and how the unit is supported. Existing connections may need alteration for the new duty.','核对新机设计流量、水温、压降、电源和楼控点位，同时检查搬运吊装净空、底座尺寸和检修空间。若新机工况与原有主机不同，现有连接可能需要改造。']],
      [['Build the sequence around confirmed capacity','按已确认的实际能力排施工顺序'],['Agree the sequence for isolating, removing, installing and connecting each chiller. Identify when the plant can operate at reduced capacity, and set a go/no-go point before the next stage. Confirm the contingency if commissioning cannot complete in the planned window.','明确逐台隔离、拆除、安装和接入顺序。确认可降容运行的时段，并设定是否进入下一阶段的判断点。还要约定调试无法在预定时段完成时的备用安排。']],
      [['Compare quotes across the whole changeover','按完整换新范围比较报价'],['Compare allowances for lifting, water circuit work, switchboard or cable changes, control integration, commissioning and removal of existing equipment. Clarify responsibility for specialist trades, water treatment and final documentation.','对照报价是否包含吊装、水路作业、配电柜或电缆改动、控制整合、调试及旧机移除。还应明确专项工种、水处理和竣工记录的责任。']],
      [['Confirm the new plant under agreed operating conditions','按约定工况复核新机表现'],['Verify water flow, temperature response, pump and valve control, staging, alarm reporting and handover documentation. Where full design load is unavailable at first run, record the evidence gathered and agree how remaining performance checks will be completed.','复核水流量、温度响应、泵阀控制、机组投切、报警和交付文件。首次运行若达不到设计负荷，应记录当时验证结果，并约定如何补做其余性能检查。']]
    ]
  }),
  article({
    slug:'evaporative-cooling-pre-summer-service', cluster:'maintenance', audience:'residential', owner:'maintenance', systemId:'evaporative', issue:'maintenance',
    title:['What is checked in a pre-summer evaporative cooler service?','蒸发式冷风机入夏前怎么保养湿帘、水泵和配水系统？'],
    excerpt:['Seasonal evaporative cooler maintenance checks whether the pads wet evenly, the pump and water supply work, and the tank drains as designed. Pad condition, airflow and water leaks often explain why cooling has declined.','季节保养会核对湿帘是否均匀湿润、水泵和进水是否正常，以及水箱能否按设计排水。湿帘状态、风量与漏水常是制冷下降的重要线索。'],
    systems:[['Ducted evaporative cooling','风管式蒸发冷却']], symptoms:[['Pads wet unevenly','湿帘湿润不均'],['No pump operation','水泵不运行'],['Musty smell or weak cooling','有异味或降温不足']],
    primaryIntent:['Pre-summer evaporative cooler maintenance','蒸发式冷风机入夏保养'], image:'hvac-evaporative', alt:['Evaporative cooler on a tiled residential roof','安装在住宅瓦屋顶上的蒸发式冷风机'], areaIds:['east','north','west'],
    sections:[
      [['Identify the cooler and what changed','确认冷风机型号和异常表现'],['Share the model, recent maintenance and whether you notice weak air, an odour, water overflow or little cooling despite strong air. Conditions such as high outdoor humidity also affect how much a direct evaporative cooler can reduce air temperature.','提供机型、最近保养情况，以及是否出现低风量、异味、溢水，或风量大却不够凉。室外湿度高等天气条件也会影响蒸发式冷却的降温幅度。']],
      [['Check pads, wetting and the water path','检查湿帘、湿润程度和水路'],['We check pad condition and how evenly water reaches the surfaces. We inspect the reservoir, water level, pump, strainers and distribution components as specified for the model. We then consider fan operation and whether air can leave the occupied areas as intended.','我们检查湿帘状态和布水是否均匀，按机型检查水箱、水位、泵、过滤部件和布水组件，再核对风机运行及使用区域是否有合适的排风通道。']],
      [['Decide when cleaning or replacement is needed','判断何时清洁、何时换件'],['Mineral or debris build-up in a sound assembly may be addressed by cleaning. Deteriorated pads, a failed pump or a faulty valve may need replacement. Pad media, dimensions and water components need to suit the cooler model.','没有损坏的部件有矿物沉积或杂物时可以评估清洁。湿帘老化、水泵或阀门故障则可能需要换件。湿帘材质、尺寸和水路部件应与冷风机型号匹配。']],
      [['Include roof access and consumables in the scope','报价需核对屋顶进场及耗材'],['Roof height and pitch, access to the water point, pad availability and the extent of cleaning affect the work. We check those conditions with the customer and identify repairs that are outside the agreed seasonal maintenance scope.','屋顶高度和坡度、水源可达性、湿帘供应及清洁范围会影响作业。我们会先核对这些条件，并说明哪些维修超出约定的季节保养范围。']],
      [['Run the cooler and confirm the full cycle','运行冷风机并验证供水与排水'],['We verify even pad wetting, stable water level and that the unit drains or bleeds as its model intends. We also check airflow, controller operation and visible water leakage during the agreed operating check.','我们确认湿帘均匀湿润、水位稳定，以及排水或溢排系统按机型要求运行。在约定工况下还会检查风量、控制器和可见漏水。']]
    ]
  }),
];

// Keep established URLs, titles and service relationships; replace the editorial content as a complete revision.
export const adviceArticles:readonly AdviceArticle[]=originalAdviceArticles.map(article=>{
  const revision=articleRevisionFor(article.slug);
  return {...article,excerpt:revision.excerpt,sections:revision.sections,sources:revision.sources,updatedAt:'2026-12-11'};
});
