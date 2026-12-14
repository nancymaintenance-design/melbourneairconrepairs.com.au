import type { Text } from './content.ts';

export type EquipmentCategory = 'residential' | 'commercial' | 'industrial';
export type ServiceIntent = 'installation' | 'repairs' | 'maintenance' | 'replacement' | 'optimisation';
export type EquipmentSymptom = 'cooling' | 'leak' | 'alarm' | 'airflow' | 'pump' | 'upgrade' | 'maintenance';

export interface Equipment {
  id: string;
  category: EquipmentCategory;
  name: Text;
  property: Text;
  image: string;
  alt: Text;
  services: ServiceIntent[];
  scope: readonly [Text, Text, Text];
  overview: Text;
  owner: string;
}

export const equipment: Equipment[] = [
  {
    id: 'wall-split',
    category: 'residential',
    name: ['Wall-mounted split system', '壁挂式分体空调'],
    property: ['Houses and apartments', '独立屋、公寓'],
    image: 'hvac-wall-split',
    alt: ['Wall-mounted split-system indoor unit in a living room', '住宅客厅高墙上的分体空调室内机'],
    services: ['installation', 'repairs', 'maintenance', 'replacement', 'optimisation'],
    scope: [
      ['We supply and install units or fit customer-supplied equipment, including back-to-back installations, longer pipe runs and second-storey positions.', '我们提供新机供货安装，也承接自购设备安装，包括背靠背、长距离走管及二层机位。'],
      ['We diagnose loss of heating or cooling, start-up faults, controller errors, communication faults, PCBs and sensors.', '我们诊断不制冷、不制热、不启动及控制器、通讯、电控板和传感器故障。'],
      ['We service filters and coils, trace refrigerant leaks and repair dripping indoor units, drain trays and pipes.', '我们保养滤网和盘管，处理冷媒泄漏以及接水盘、排水管造成的室内滴水。']
    ],
    overview: ['We assess airflow, operating pressures, controls and drainage before recommending a repair. For a changeover, we review the existing pipe route, mounting, electrical connection and outdoor clearances before fitting the replacement.', '我们先检查风量、运行压力、控制及排水，再确定维修方案。拆旧换新时，我们检查原有管路、安装固定、电源连接和室外机空间，再安排新机安装。'],
    owner: 'residential-hvac'
  },
  {
    id: 'multi-split',
    category: 'residential',
    name: ['Multi-split air conditioning', '多联分体／多头空调'],
    property: ['Multi-room homes and apartments', '多房间住宅、公寓'],
    image: 'hvac-multi-split',
    alt: ['Two indoor heads in adjacent rooms and one outdoor multi-split unit in the courtyard', '相邻房间各一台壁挂室内机，庭院内设一台多联分体室外机'],
    services: ['installation', 'repairs', 'maintenance', 'replacement', 'optimisation'],
    scope: [
      ['We plan and install multiple indoor heads with one outdoor unit, including pipe routes and condensate drainage for each room.', '我们规划和安装一台室外机连接多台室内机的系统，并安排各房间的管路及冷凝水排水。'],
      ['We isolate faults affecting one head or several rooms, including branch, sensor and communication issues.', '我们区分单台室内机和多个房间的故障，诊断支路、传感器及通讯问题。'],
      ['We service indoor filters, coils and drain lines and assess head-to-outdoor-unit compatibility before replacement.', '我们保养室内机滤网、盘管和排水管，并在换新前确认室内外设备的兼容性。']
    ],
    overview: ['We compare the affected head with the healthy heads under the same operating conditions. That helps us distinguish local airflow or drainage problems from shared refrigerant and control faults, and compare replacing one unit with replacing the whole system.', '我们在相同工况下对比故障室内机与正常室内机，区分局部风量或排水问题与共用冷媒、控制故障，再比较更换单台设备或整套系统的做法。'],
    owner: 'residential-hvac'
  },
  {
    id: 'ducted',
    category: 'residential',
    name: ['Ducted reverse-cycle air conditioning', '住宅风管式中央空调'],
    property: ['Whole-home and zoned systems', '住宅全屋与分区系统'],
    image: 'hvac-ducted',
    alt: ['Linear supply outlet and separate return-air grille in a home ceiling', '住宅吊顶上的线形送风口与独立回风格栅'],
    services: ['installation', 'repairs', 'maintenance', 'replacement', 'optimisation'],
    scope: [
      ['We design or replace ducted reverse-cycle systems around the building layout, available roof space and required zones.', '我们按房屋格局、吊顶空间及分区需求设计、安装或更换风管冷暖空调。'],
      ['We diagnose weak airflow, uneven temperatures, controller faults and zones that fail to open or close.', '我们诊断风量弱、温度不均、控制器故障及分区风阀无法启闭。'],
      ['We service filters, return-air grilles, coils and drains, and adjust airflow after checking duct condition and damper response.', '我们保养滤网、回风口、盘管及排水，并在检查风管和风阀响应后调校风量。']
    ],
    overview: ['We inspect supply outlets, return paths, zone commands and damper movement together. For a replacement we assess which ducts and controls can be retained, and account for access and equipment size in the proposal.', '我们联合检查送风口、回风路径、分区指令和风阀动作。设备换新时，我们评估可继续使用的风管及控制装置，并把施工通道和机组尺寸纳入方案。'],
    owner: 'optimisation'
  },
  {
    id: 'floor-console',
    category: 'residential',
    name: ['Floor console / floor-standing air conditioning', '落地式／柜式空调'],
    property: ['Homes with limited wall space', '墙面空间有限的住宅'],
    image: 'hvac-floor-console',
    alt: ['Fixed low-wall floor-console indoor unit in a living room', '客厅近地面安装的落地式分体空调室内机'],
    services: ['installation', 'repairs', 'maintenance', 'replacement'],
    scope: [
      ['We assess the actual console or floor-standing unit, its clearances and the existing pipe and drain routes before installation.', '我们先确认落地式或柜式机型、安装空间及原有配管和排水，再安排安装。'],
      ['We diagnose poor heating or cooling, fan noise, control faults and indoor leaks from the pan or drain.', '我们诊断冷暖不足、风机异响、控制故障及接水盘或排水引起的室内漏水。'],
      ['We clean serviceable filters and coils and plan changeovers around the space used by the old unit.', '我们清洁可维护的滤网和盘管，并结合旧机位置安排拆旧换新。']
    ],
    overview: ['We distinguish low-level floor consoles from taller floor-standing units before matching a replacement. We include access, fixing points, drain levels and the suitability of existing connections in the quoted scope.', '我们在匹配新机前区分低位落地机和高柜式机组，并在报价范围内考虑检修通道、固定位置、排水标高及原有连接是否适用。'],
    owner: 'replacement'
  },
  {
    id: 'bulkhead',
    category: 'residential',
    name: ['Bulkhead / concealed ducted air conditioning', '暗藏式／局部风管空调'],
    property: ['Apartments and compact ceiling spaces', '公寓、局部吊顶空间'],
    image: 'hvac-bulkhead',
    alt: ['Linear supply grille and underside return-air grille on a dropped ceiling bulkhead', '局部吊顶侧面的线形送风格栅和底部回风格栅'],
    services: ['installation', 'repairs', 'maintenance', 'replacement', 'optimisation'],
    scope: [
      ['We fit concealed indoor units, short duct runs and return-air grilles, with space for filter and drain access.', '我们布置暗藏室内机、短风管及回风口，并留出滤网和排水检修空间。'],
      ['We investigate ceiling leaks, condensate pump alarms, poor delivery and fan noise in concealed units.', '我们诊断暗藏机组的吊顶漏水、冷凝水泵报警、送风不足和风机异响。'],
      ['We service indoor fans, coils and drains and assess removal access before replacing units inside a bulkhead.', '我们保养室内风机、盘管和排水，并在更换吊顶内机前评估拆装通道。']
    ],
    overview: ['We work within the existing bulkhead or ceiling cavity where practical. We review the return path, grille size, drain falls and service opening before proposing an installation, repair or changeover.', '我们在现场条件允许时利用现有局部吊顶空间。安装、维修或换新前，我们评估回风路径、风口尺寸、排水坡度及检修口。'],
    owner: 'residential-hvac'
  },
  {
    id: 'evaporative',
    category: 'residential',
    name: ['Evaporative cooling', '蒸发式冷风系统'],
    property: ['Homes with rooftop evaporative units', '使用屋顶蒸发式机组的住宅'],
    image: 'hvac-evaporative',
    alt: ['Evaporative cooler with louvred sides on a tiled house roof', '住宅瓦屋顶上带侧面百叶的蒸发式冷风机'],
    services: ['installation', 'repairs', 'maintenance', 'replacement', 'optimisation'],
    scope: [
      ['We service cooling pads, water distribution, pumps and filters, including seasonal start-up and shutdown checks.', '我们保养湿帘、布水、水泵和滤网，包括季节性启停检查。'],
      ['We diagnose poor airflow, insufficient cooling, water overflow, fan issues and faults in the water circuit.', '我们诊断风量不足、制冷弱、溢水、风机及水路故障。'],
      ['We install or replace evaporative equipment after reviewing roof access, mounting and duct connection.', '我们核对屋顶通道、机座和风管接口后安装或更换蒸发冷风设备。']
    ],
    overview: ['We inspect pad condition, water delivery and airflow together so we can identify which parts of the system need attention. On replacements we review the roof opening, water supply, drainage and existing duct network.', '我们综合检查湿帘、供水与送风，定位需要维护的部位。更换设备前，我们评估屋顶开口、供排水和原有风管网络。'],
    owner: 'maintenance'
  },
  {
    id: 'cassette',
    category: 'commercial',
    name: ['Ceiling cassette air conditioning', '天花吸顶式空调'],
    property: ['Offices, shops and hospitality', '办公室、零售及餐饮物业'],
    image: 'hvac-cassette',
    alt: ['Ceiling cassette air conditioner above a meeting table', '会议桌上方的天花吸顶式空调'],
    services: ['installation', 'repairs', 'maintenance', 'replacement', 'optimisation'],
    scope: [
      ['We install and commission cassette units, accounting for ceiling voids, lifting access and trade sequencing.', '我们安装及调试天花吸顶机，并协调吊顶空间、搬运和工种衔接。'],
      ['We trace ceiling drips to drain pumps, trays and pipework, and investigate controller and cooling faults.', '我们排查冷凝水泵、接水盘和配管引起的天花滴水，并诊断控制器及制冷故障。'],
      ['We service filters, coils and fans and arrange equipment changeovers around trading hours where possible.', '我们保养滤网、盘管和风机，并在可行时配合营业时段安排换机。']
    ],
    overview: ['We confirm where condensation is collecting and whether pumps, tray levels, insulation or pipe falls are contributing. Our work can include checking controls and airflow, replacing components and recording how the unit operates after the work.', '我们确认积水位置，并检查水泵、接水盘标高、保温及排水坡度。我们可检查控制系统和风量、更换部件，并在完工后检查及记录设备运行情况。'],
    owner: 'commercial-hvac'
  },
  {
    id: 'vrf',
    category: 'commercial',
    name: ['VRF / VRV air conditioning', 'VRF／VRV 商业多联机'],
    property: ['Offices, hotels and multitenant sites', '办公、酒店及多租户物业'],
    image: 'hvac-vrf',
    alt: ['Three rooftop VRF outdoor units with connected refrigerant pipework', '屋顶上三台连接冷媒管路的 VRF 室外机'],
    services: ['installation', 'repairs', 'maintenance', 'replacement', 'optimisation'],
    scope: [
      ['We install or commission VRF systems, including branch components, indoor-unit addressing and controller integration.', '我们安装或调试 VRF 系统，涵盖支路组件、室内机地址设置及控制器联调。'],
      ['We diagnose errors across affected indoor heads, branch selectors, outdoor units and communications.', '我们排查受影响的内机、支路选择器、室外机和通讯故障。'],
      ['We service the equipment by asset, plan shutdowns and confirm compatibility before staged replacement.', '我们按资产保养机组，制定停机安排，并在分阶段更换前确认设备兼容。']
    ],
    overview: ['We check error history, indoor-unit addressing and affected branches to establish whether the fault sits at one head or on common equipment. We assess system controls, operating data and parts compatibility before recommending the work.', '我们通过报警记录、内机地址和受影响支路判断故障位于单台内机还是公共设备。确定作业范围前，我们评估运行数据、系统控制和配件兼容性。'],
    owner: 'commercial-hvac'
  },
  {
    id: 'commercial-ducted',
    category: 'commercial',
    name: ['Commercial ducted split air conditioning', '商用风管分体空调'],
    property: ['Offices, shops and tenancies', '办公室、商铺与租赁区域'],
    image: 'hvac-ducted',
    alt: ['Ducted air conditioning supply outlet and return-air grille', '风管空调的送风口与回风格栅'],
    services: ['installation', 'repairs', 'maintenance', 'replacement', 'optimisation'],
    scope: [
      ['We match the concealed indoor unit and outdoor equipment to the space, ductwork and available service access.', '我们结合空间、风管及检修通道匹配暗藏室内机和室外设备。'],
      ['We investigate weak delivery, cooling faults, condensate drainage and controls across the indoor and outdoor units.', '我们联合检查室内外机，定位送风弱、制冷故障、冷凝水排放及控制问题。'],
      ['We plan servicing and changeovers around tenancy access, ceiling openings and business operating hours.', '我们结合租户进场、吊顶开口及营业时段安排保养和设备换新。']
    ],
    overview: ['We assess the concealed indoor unit, matched outdoor unit, duct resistance, drainage and service access as one system. Installation and replacement are planned around the tenancy layout and operating hours.', '我们结合暗藏室内机、配套室外机、风管阻力、排水及检修通道评估系统，并按租赁区域布局和营业时段安排安装或换新。'],
    owner: 'commercial-hvac'
  },
  {
    id: 'rooftop',
    category: 'commercial',
    name: ['Rooftop packaged air conditioning', '屋顶整体式空调机组'],
    property: ['Retail, hospitality and education sites', '零售、餐饮及教育场所'],
    image: 'hvac-rooftop',
    alt: ['Packaged rooftop HVAC unit with two external duct connections', '连接两条室外风管的屋顶整体式空调机组'],
    services: ['installation', 'repairs', 'maintenance', 'replacement', 'optimisation'],
    scope: [
      ['We plan rooftop access, lifts, curb fittings, duct connections and commissioning for installations and changeovers.', '我们为安装及换机安排屋面通道、吊装、底座、风管接口和调试。'],
      ['We diagnose fan, coil, damper, drain and control faults, including weak supply air and loss of cooling.', '我们诊断风机、盘管、风阀、排水及控制故障，包括送风弱和失冷。'],
      ['We arrange planned servicing and record operating readings around the site schedule.', '我们结合现场运营时段安排计划保养，并记录运行数据。']
    ],
    overview: ['We assess lifting access, weatherproofing, existing ductwork and outlet performance before proposing changes. We can stage changeovers within an agreed shutdown and check air delivery after commissioning.', '我们在提出更换方案前评估吊装条件、防水、现有风管及风口运行。我们可在约定停机窗口内分阶段换机，调试后检查送风。'],
    owner: 'commercial-hvac'
  },
  {
    id: 'fcu',
    category: 'commercial',
    name: ['Fan coil unit (FCU)', '风机盘管（FCU）'],
    property: ['Hotels, offices and occupied buildings', '酒店、办公及在用楼宇'],
    image: 'hvac-fcu',
    alt: ['Fan coil unit and water connections visible through an open ceiling access panel', '从打开的吊顶检修口可见的风机盘管及水管接口'],
    services: ['installation', 'repairs', 'maintenance', 'replacement', 'optimisation'],
    scope: [
      ['We diagnose weak cooling, fan or motor noise, control valve faults and non-responsive valve actuators.', '我们诊断制冷不足、风机或电机异响、控制阀故障及执行器不动作。'],
      ['We service filters, coils, fans, drain trays and condensate lines and check for local leaks.', '我们保养滤网、盘管、风机、接水盘和冷凝水管，并排查末端漏水。'],
      ['We install or replace fan coil units with attention to water isolation, ceiling access and occupant schedules.', '我们在安装或更换风机盘管时考虑水路隔离、吊顶检修和使用方时段。']
    ],
    overview: ['We check both the air-side and water-side conditions of the unit. We compare fan response, valve travel and coil water flow to distinguish an FCU fault from a problem elsewhere in the plant.', '我们同时检查设备的空气侧与水侧。我们对比风机响应、阀门动作和盘管水流量，区分末端机组故障与机房其他问题。'],
    owner: 'commercial-hvac'
  },
  {
    id: 'bms',
    category: 'commercial',
    name: ['HVAC controls and building management systems', '暖通控制系统与楼宇管理系统（BMS）'],
    property: ['Managed buildings and central plant', '楼宇设施与中央机房'],
    image: 'hvac-bms',
    alt: ['Open HVAC controls cabinet with a door-mounted display and control modules', '打开的暖通控制柜，可见门板显示屏和控制模块'],
    services: ['installation', 'repairs', 'maintenance', 'replacement', 'optimisation'],
    scope: [
      ['We investigate alarms, sensor readings, pressure signals and control commands alongside actual equipment operation.', '我们结合设备实际运行情况排查报警、传感器读数、压力信号与控制指令。'],
      ['We integrate or replace HVAC controllers, sensors and variable speed drives within the agreed controls scope.', '我们按约定的控制范围联接或更换暖通控制器、传感器和变频器。'],
      ['We review operating trends, setpoints and control sequences before adjustments and verify the agreed changes.', '我们在调校前审核运行趋势、设定值和控制顺序，并复核约定变更。']
    ],
    overview: ['We use BMS trends with site measurements to distinguish controls faults from equipment faults. For mixed-brand sites or upgrades we agree how the controls will connect and what commissioning is needed before work begins.', '我们把楼宇系统趋势与现场测量结合，区分控制故障和设备故障。涉及多品牌设备或改造时，我们在施工前确定接口和联调范围。'],
    owner: 'optimisation'
  },
  {
    id: 'chiller',
    category: 'industrial',
    name: ['Chiller / heat-pump chiller', '冷水机组／热泵冷热水主机'],
    property: ['Central plants and industrial facilities', '中央机房及工业设施'],
    image: 'hvac-chiller',
    alt: ['Water-cooled chiller with insulated pipework in a mechanical plant room', '机房内连接保温管路的水冷式冷水机组'],
    services: ['installation', 'repairs', 'maintenance', 'replacement', 'optimisation'],
    scope: [
      ['We service air-cooled, water-cooled and heat-pump chillers and record their operating readings under load.', '我们保养风冷、水冷和热泵冷水机组，并记录带负荷运行数据。'],
      ['We diagnose alarms, capacity loss, low flow and abnormal temperatures or pressures across the relevant circuits.', '我们诊断报警、能力下降、低流量以及相关回路温度或压力异常。'],
      ['We plan the installation or staged replacement of plant equipment, covering shutdowns and commissioning arrangements.', '我们规划主机安装或分阶段更换，并安排停机及调试。']
    ],
    overview: ['We separate chiller faults from water-side and control issues by reviewing operating trends, temperatures, pressures, flow and run conditions. Our proposed scope reflects the equipment type, service history and plant access.', '我们结合趋势、温度、压力、流量和运行工况，区分主机、水路和控制故障。我们参考设备型号、维保历史以及机房通道确定作业范围。'],
    owner: 'industrial-hvac'
  },
  {
    id: 'pumps',
    category: 'industrial',
    name: ['CHW, HHW and condenser water pumps', '冷冻水、采暖热水与冷却水泵'],
    property: ['Building plants and mechanical rooms', '楼宇机房及设备间'],
    image: 'hvac-pumps',
    alt: ['Two centrifugal pumps and connected pipework in a mechanical plant room', '暖通机房内的两台离心水泵及连接管道'],
    services: ['installation', 'repairs', 'maintenance', 'replacement', 'optimisation'],
    scope: [
      ['We diagnose leaks, vibration and low differential pressure, checking mechanical seals, bearings and pump operating conditions.', '我们排查漏水、振动和低压差，检查机械密封、轴承和水泵工况。'],
      ['We assess duty/standby changeover, primary and secondary pump operation, and variable speed drive response.', '我们检查主备泵切换、一次泵和二次泵运行，以及变频驱动响应。'],
      ['We install, service or replace pumps on the plant circuit and verify flow and pressure after the work.', '我们在机房回路上安装、维保或更换水泵，并在完工后验证流量和压力。']
    ],
    overview: ['We service chilled-water pumps for cooling, heating hot water pumps for space heating and condenser water pumps for heat rejection. We define the work around the actual circuit, equipment duty and isolation window.', '我们维保用于制冷的冷冻水泵、用于空间采暖的采暖热水泵，以及用于排热的冷却水泵。我们按实际回路、设备工况和隔离窗口确定作业范围。'],
    owner: 'industrial-hvac'
  },
  {
    id: 'plant-room',
    category: 'industrial',
    name: ['Mechanical plant room maintenance', '机房整体维保'],
    property: ['Commercial and industrial central plants', '商业及工业中央机房'],
    image: 'hvac-plant-room',
    alt: ['Central HVAC plant room with mechanical equipment and pipework', '布置暖通设备和管路的中央机房'],
    services: ['repairs', 'maintenance', 'replacement', 'optimisation'],
    scope: [
      ['We build planned maintenance around equipment registers, operating conditions and required service reports.', '我们结合设备台账、运行工况和报告要求制定计划维保。'],
      ['We check chillers, pumps, valves, controls and related plant equipment across the site.', '我们检查现场冷水机、水泵、阀门、控制系统及相关机房设备。'],
      ['We coordinate fault repairs and staged replacements within agreed isolation and shutdown windows.', '我们在约定的隔离和停机窗口内协调故障维修及分阶段更换。']
    ],
    overview: ['We group work by system and asset so checks, observations and follow-up work stay traceable. Our maintenance scope can cover plant operating data, pumping trends, alarm review and planned outage arrangements across one or multiple sites.', '我们按系统和设备组织作业，便于追踪检查结果、异常和后续工作。维保范围可包括单个或多个项目的机房运行数据、泵组趋势、报警审查及计划停机安排。'],
    owner: 'maintenance'
  },
  {
    id: 'ahu',
    category: 'industrial',
    name: ['Air handling unit (AHU)', '空气处理机组（AHU）'],
    property: ['Central HVAC plant and large buildings', '中央空调机房及大型建筑'],
    image: 'hvac-ahu',
    alt: ['Air handling unit connected to overhead metal ductwork', '连接上方金属风管的空气处理机组'],
    services: ['installation', 'repairs', 'maintenance', 'replacement', 'optimisation'],
    scope: [
      ['We inspect AHU fans, filters and filter differential pressure and address restricted or inconsistent airflow.', '我们检查空气处理机组风机、过滤器及滤网压差，处理风量不足或不稳。'],
      ['We trace damper, actuator and coil faults, including controls that do not match the commanded operation.', '我们定位风阀、执行器及盘管故障，包括控制指令与实际动作不一致。'],
      ['We coordinate AHU installation, component replacement and operating checks within agreed access and shutdown windows.', '我们在约定进场与停机窗口内协调空气处理机组安装、部件更换及运行检查。']
    ],
    overview: ['We compare unit performance with the operating sequence and site requirements. Our maintenance scope can include fan and belt checks, filter pressure drop, coil condition, damper travel and service reporting for each asset.', '我们对照运行顺序和现场要求检查机组表现。计划维保可包括风机与皮带、滤网压降、盘管状况、风阀行程，以及各设备的服务记录。'],
    owner: 'industrial-hvac'
  },
  {
    id: 'cleanroom',
    category: 'industrial',
    name: ['Cleanroom HVAC', '洁净车间暖通系统'],
    property: ['Controlled production areas', '受控生产区'],
    image: 'hvac-cleanroom',
    alt: ['Ceiling air diffusers in a cleanroom production area', '洁净生产区吊顶上的送风散流器'],
    services: ['installation', 'repairs', 'maintenance', 'replacement', 'optimisation'],
    scope: [
      ['We assess the HVAC equipment serving controlled areas, including temperature, humidity, filtration and room differential pressure.', '我们评估受控区域的暖通设备，包括温湿度、过滤和房间压差。'],
      ['We diagnose airflow, fan, sensor and controls faults and review the effect on the surrounding ventilation system.', '我们排查风量、风机、传感器和控制故障，并评估对相关通风系统的影响。'],
      ['We coordinate equipment work and planned maintenance with the site team around production and access requirements.', '我们与现场团队协调设备施工及计划维保，并考虑生产与进场要求。']
    ],
    overview: ['We scope HVAC work against the site’s operating requirements and coordinate isolation, equipment changes and system checks with the site team. Our focus is the mechanical equipment and its controls in the affected areas.', '我们按现场运行要求确定暖通作业范围，并与现场团队协调隔离、设备更新和系统检查。我们的工作聚焦受影响区域的机械设备及其控制系统。'],
    owner: 'industrial-hvac'
  },
  {
    id: 'air-distribution',
    category: 'industrial',
    name: ['Air handling and distribution', '空气处理与输送分配'],
    property: ['Factories and large mechanical systems', '工业厂房及大型暖通系统'],
    image: 'hvac-air-distribution',
    alt: ['Overhead industrial air distribution ducts and supply outlets', '工业厂房上方的通风管道和送风口'],
    services: ['installation', 'repairs', 'maintenance', 'replacement', 'optimisation'],
    scope: [
      ['We inspect air handling units, ductwork, supply and exhaust fans, dampers and heat exchange coils.', '我们检查空气处理机组、风管、送排风机、风阀及换热盘管。'],
      ['We diagnose restricted or uneven delivery through airflow and pressure measurements and controls checks.', '我们通过风量和压力测量及控制检查定位送风堵塞或不均。'],
      ['We install, repair and replace air-side components and balance airflow around the system requirements.', '我们安装、维修或更换空气侧部件，并按系统要求调校送排风平衡。']
    ],
    overview: ['We assess air delivery from the plant through the ducts and terminals, taking account of fan duty, filter loading and damper positions. After agreed adjustments, we check the affected areas and record the operating results.', '我们沿机组、风管及末端评估空气输送，并考虑风机工况、滤网负荷和风阀位置。完成约定调校后，我们复查相关区域并记录运行结果。'],
    owner: 'industrial-hvac'
  }
];
