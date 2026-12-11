export type Locale = 'en' | 'zh';
export type Text = readonly [string, string];
export const t = (value: Text, locale: Locale) => value[locale === 'en' ? 0 : 1];
export const route = (path: string, locale: Locale) => locale === 'en' ? path : '/zh' + path;
export const brand = 'Ellis Services Group';
export const phone = '0425 170 688';
export const phoneLink = 'tel:+61425170688';
export const email = 'handyman.lvric@gmail.com';
export const address = '459 Collins Street, Melbourne, VIC 3000';
export const img = (name: string) => '/assets/images/' + name + '.webp';
export const nav: {slug: string; path: string; label: Text; title: Text; description: Text; image: string}[] = [
  {slug:'index',path:'/',label:['Home','首页'],title:['Melbourne Air Conditioning Services','墨尔本空调服务'],description:['We install, repair, service and replace air conditioning for homes, businesses and industrial facilities across Melbourne.','我们为墨尔本住宅、商业楼宇及工业设施提供空调安装、故障维修、定期保养和设备更换。'],image:'home-hero-hvac'},
  {slug:'services',path:'/services/',label:['Services','服务'],title:['Melbourne HVAC Services by System Type','墨尔本空调设备与暖通服务'],description:['We install, repair, maintain, replace and optimise residential air conditioning, commercial HVAC and industrial plant across Melbourne.','我们为墨尔本住宅空调、商业暖通及工业机房设备提供安装、维修、保养、换新与系统优化。'],image:'hero-fusion'},
  {slug:'areas',path:'/service-areas/',label:['Areas','地区'],title:['Melbourne Air Conditioning Service Areas','墨尔本空调服务区域'],description:['We provide air conditioning and HVAC services across inner Melbourne and the eastern, southern, northern, western and south-eastern suburbs.','我们的空调及暖通服务覆盖墨尔本内城区和东区、南区、北区、西区及东南区。'],image:'home-areas-skyline'},
  {slug:'advice',path:'/advice/',label:['Insights','资讯'],title:['Melbourne HVAC Insights and Guides','墨尔本暖通空调资讯与专业指南'],description:['Professional guides to air conditioning faults, installation, maintenance, replacement and controls for Melbourne properties.','面向墨尔本住宅业主、物业及设施团队的空调资讯，涵盖安装、故障、维保、换新和设备控制。'],image:'residential-scene'},
  {slug:'faq',path:'/faq/',label:['FAQ','常见问题'],title:['Air Conditioning & HVAC Service FAQ','空调安装维修与暖通维保常见问题'],description:['We answer common questions about our Melbourne air conditioning repairs, equipment replacement and planned HVAC maintenance.','我们解答墨尔本空调维修、设备换新和暖通计划维保服务的常见问题。'],image:'residential-system'},
  {slug:'about',path:'/about/',label:['About Us','关于我们'],title:['Our Melbourne Air Conditioning & HVAC Specialists','墨尔本专业空调团队'],description:['We assess, install, repair and maintain air conditioning and HVAC systems for Melbourne homes, businesses and industrial facilities.','我们为墨尔本住宅、商业楼宇及工业设施提供空调与暖通系统评估、安装、维修和维护。'],image:'industrial-scene'},
  {slug:'contact',path:'/contact/',label:['Contact','联系我们'],title:['Melbourne Air Conditioning & HVAC Quotes','墨尔本空调与暖通服务报价'],description:['We provide quotes for air conditioning installation, breakdown repairs, planned maintenance and HVAC replacement across Melbourne.','我们在墨尔本提供空调安装、故障维修、计划维保和暖通设备更换报价。'],image:'commercial-scene'}
];

type Section = readonly [Text, Text];
export interface Owner { slug: string; name: Text; heading: Text; intro: Text; image: string; sections: Section[]; next: string[]; }
export const owners: Owner[] = [
  {slug:'residential-hvac',name:['Residential HVAC','住宅空调'],heading:['Melbourne residential air conditioning','墨尔本住宅空调服务'],image:'residential-scene',
    intro:['We install, repair, service and replace air conditioning in Melbourne houses and apartments. We match the work to the equipment, rooms and available space.','我们为墨尔本独栋住宅与公寓提供空调安装、维修、保养和更换，并结合设备、房间布局和可用空间确定方案。'],
    sections:[
      [['Wall splits, floor consoles and multi-splits','壁挂分体机、落地式与多联分体机'],['We install wall-mounted split systems for single rooms and floor consoles where wall space is limited. We also fit multi-head systems that let several rooms share one outdoor unit. In apartments, we assess pipe routes, balcony clearance and condensate drainage before setting the scope.','我们为单个房间安装壁挂分体机，也为墙面空间有限的住宅配置落地式空调。多个房间可通过多联分体机共用一台室外机。公寓项目中，我们会核对配管走向、阳台空间和冷凝水排水条件。']],
      [['Ducted reverse-cycle and evaporative systems','风管冷暖空调与蒸发式冷却'],['We work on ducted reverse-cycle air conditioning, including whole-home zoning, return air and concealed bulkhead units. For evaporative coolers, our seasonal servicing covers the condition of the pads, water distribution and pumps as appropriate to the unit.','我们提供风管冷暖空调服务，涵盖全屋分区、回风系统与暗藏风管室内机。蒸发式冷却设备的季节保养则按机型检查湿帘、布水和水泵。']],
      [['Weak airflow, indoor dripping and breakdowns','风量不足、室内滴水与故障维修'],['We investigate cooling or heating faults, weak airflow and indoor water leaks. We check the affected zone or indoor unit, then assess the relevant controls, fans, filters and drainage. We also factor in balcony, roof or second-storey access when planning a repair or changeover.','我们排查制冷制热故障、风量不足和室内漏水。我们从受影响的分区或内机着手，按故障检查控制、风机、滤网与排水。安排维修或换新时，我们也会考虑阳台、屋面和二楼机位的进场条件。']]
    ],next:['installation','repairs','maintenance','replacement','optimisation']},
  {slug:'commercial-hvac',name:['Commercial HVAC','商业空调'],heading:['Melbourne commercial HVAC services','墨尔本商业暖通空调服务'],image:'commercial-scene',
    intro:['We install, repair and maintain commercial air conditioning for Melbourne offices, shops and occupied buildings. We plan our work around tenants, trading hours, access and reporting requirements.','我们为墨尔本办公室、商铺和在用楼宇提供商业空调安装、维修及维保。我们结合租户运营、营业时段、进场条件和报告要求安排作业。'],
    sections:[
      [['Ceiling cassette, VRF and rooftop packaged units','吸顶机、VRF 与屋顶整体式机组'],['We service ceiling cassettes and diagnose variable refrigerant flow (VRF) faults across indoor units and branches. For rooftop packaged units, we scope roof access, isolation and working windows as part of the job.','我们检修吸顶式空调，并诊断涉及室内机及共用支路的变冷媒流量（VRF）系统故障。检修屋顶整体式机组时，我们将屋面进场、设备隔离和施工时段纳入工作范围。']],
      [['Ducted systems, air handling units and fan coil units','风管系统、空气处理机与风机盘管'],['We service commercial ductwork, air handling units (AHUs) and fan coil units (FCUs). Our air-handling checks can cover the supply fan, filter differential pressure, dampers and coils. For an FCU fault or service, we work on the relevant fan, filter, valve actuator, coil or condensate drain.','我们维保商业风管系统、空气处理机组（AHU）和风机盘管（FCU）。空气处理机组可检查送风风机、滤网压差、风阀及盘管。风机盘管的维修保养可涉及风机、滤网、阀门执行器、盘管或冷凝水排水。']],
      [['Office fit-outs, breakdowns and maintenance contracts','装修配套、故障维修及维保协议'],['We coordinate equipment installation and commissioning for office fit-outs and retail tenancies. On occupied sites we assess the affected equipment and tenant areas, then arrange access around normal operations. We base planned maintenance and service reports on the building’s asset register.','我们负责办公室装修和商铺入驻项目的设备安装及调试。在用楼宇发生故障时，我们确认受影响设备与租户区域，再结合楼内运营安排检修。我们依据楼宇资产台账制定计划维保并记录服务结果。']]
    ],next:['installation','repairs','maintenance','optimisation']},
  {slug:'industrial-hvac',name:['Industrial HVAC','工业空调'],heading:['Industrial HVAC and central plant services','工业暖通空调与中央机房服务'],image:'industrial-scene',
    intro:['We maintain and repair industrial HVAC, central plant and cleanroom systems. We assess the operation from the chiller and pump circuits through to air handling and distribution.','我们为工业设施、中央机房和洁净室暖通系统提供检修与维保。我们结合冷水机、水泵回路、空气处理和送风末端评估运行状况。'],
    sections:[
      [['Chillers, heating water and heat rejection','冷水机、供暖热水与散热'],['We service air-cooled, water-cooled and heat-pump chillers. We trace chilled water (CHW) to cooling coils, heating hot water (HHW) to heating coils and condenser water to the heat rejection equipment. That gives us the operating context for a plant fault or maintenance visit.','我们检修风冷、水冷和热泵冷水机。我们分别检查通往冷却盘管的冷冻水（CHW）、通往供热盘管的供暖热水（HHW），以及连接散热设备的冷却水回路，据此判断主机故障和维保范围。']],
      [['Pump room maintenance and duty/standby changeover','水泵机房维保与主备切换'],['We investigate low differential pressure, vibration and leaks on HVAC pumps. Based on the symptoms, we check flow, seals, bearings, strainers and valves, and test the changeover between duty and standby pumps.','我们排查暖通水泵的低压差、振动和漏水。我们会按故障检查流量、密封、轴承、过滤器与阀门，并测试工作泵和备用泵的切换。']],
      [['Plant faults, controls and planned shutdowns','机房故障、楼宇控制与计划停机'],['We diagnose chiller alarms alongside pump status, plant load and the performance of affected terminals. We review building management system (BMS) trends, pressure sensors and variable speed drive (VSD) operation where relevant. For a staged upgrade we coordinate access, isolations and commissioning around the shutdown window.','我们结合泵组状态、主机负荷及受影响末端的表现诊断冷水机报警，并按需检查楼宇管理系统（BMS）趋势、压力传感器和变频器（VSD）运行。分阶段改造时，我们围绕停机窗口协调进场、隔离与调试。']]
    ],next:['repairs','maintenance','replacement','optimisation']},
  {slug:'installation',name:['Installation','安装'],heading:['Melbourne air conditioning installation','墨尔本空调安装服务'],image:'residential-scene',
    intro:['We supply and install air conditioning, and we also install customer-supplied equipment when it suits the site. We assess layout, capacity, equipment positions and access before setting the scope.','我们提供空调供货及安装，也承接符合现场条件的自购设备安装。我们先评估布局、容量、机位和进场条件，再确定施工范围。'],
    sections:[
      [['Split system and ducted air conditioning installation','分体机与风管空调安装'],['We install split systems for individual rooms and ducted reverse-cycle systems for homes with several zones. We scope both back-to-back installations and jobs with longer pipe runs, balconies or second-storey outdoor units. We allow for drainage, access and the final equipment position in our quote.','我们为单房间安装分体机，也为多个分区的住宅安装风管冷暖空调。我们承接背靠背安装，以及涉及长距离配管、阳台或二楼室外机位的项目。报价中会考虑排水、进场和最终机位。']],
      [['Commercial fit-outs and commissioning','商业装修配套与设备调试'],['We install commercial air conditioning for office fit-outs and retail tenancies. We account for equipment load, ceiling space, drainage, controls and building access before the fit-out. We check operation during commissioning and hand over the agreed installation scope.','我们承接办公室装修和商铺入驻的商业空调安装。装修配套前，我们核对设备负荷、吊顶空间、排水、控制方式和楼宇进场条件。安装后我们调试设备，检查运行情况并完成约定的交接。']]
    ],next:['residential-hvac','commercial-hvac','replacement']},
  {slug:'repairs',name:['Repairs','维修'],heading:['Melbourne air conditioning repairs','墨尔本空调维修与故障诊断'],image:'commercial-system',
    intro:['We carry out air conditioning fault diagnosis and repairs for homes, businesses and facilities. We base our repair recommendation on what we find at the equipment, including whether the fault calls for parts, drainage work or refrigerant leak repair.','我们为住宅、商业楼宇与工业设施提供空调故障诊断和维修。我们依据设备检查结果确定是否需要更换部件、疏通排水或修复冷媒泄漏。'],
    sections:[
      [['Air conditioning not cooling, heating or starting','空调不制冷、不制热或无法启动'],['We check the relevant airflow, indoor and outdoor fans, controller power, sensors and communication between units. Where the findings point to the refrigerant circuit, we test for leaks and scope the repair around the fault.','我们按故障检查风量、室内外风机、控制器供电、传感器以及机组间通信。检查结果指向冷媒回路时，我们进行检漏，并按故障位置确定维修范围。']],
      [['Water leaking inside and unusual noise','室内漏水与异常噪音'],['We trace indoor water leaks through the condensate drain, tray, pump and pipe fall. For unusual noise or vibration, we run the affected equipment and narrow the fault to the relevant fan, component or operating mode.','我们沿冷凝水管、接水盘、排水泵和管道坡度排查室内漏水。出现异响或振动时，我们检查设备运行情况，定位相关风机、部件或运行模式。']],
      [['Commercial air conditioning breakdowns','商业空调故障维修'],['We diagnose breakdowns in occupied buildings using alarm information and the operation of affected units, floors or zones. We trace VRF group faults and check pressure or flow for central plant issues as relevant. We plan the repair around equipment access and tenant operations.','我们结合报警及受影响机组、楼层或分区的运行情况，诊断在用商业楼宇的空调故障。我们排查 VRF 室内机分组故障，并视情况测量机房压力或流量。我们也会结合设备进场条件和租户运营安排维修。']]
    ],next:['residential-hvac','commercial-hvac','industrial-hvac','replacement']},
  {slug:'maintenance',name:['Maintenance','保养'],heading:['Air conditioning servicing and HVAC maintenance','空调保养与暖通系统维保'],image:'industrial-scene',
    intro:['We provide routine air conditioning service and planned preventative maintenance for commercial HVAC and central plant. We set the scope around the equipment, operating hours and conditions at each site.','我们提供空调例行保养，也为商业暖通系统和中央机房开展计划预防性维保。我们结合设备类型、运行时间和现场环境确定保养范围。'],
    sections:[
      [['Pre-summer split system and ducted air conditioning service','入夏前分体机与风管空调保养'],['We clean accessible filters and check indoor coil condition, airflow, drainage and unit operation as part of routine servicing. We also service evaporative cooling systems, including inspection of pads, water distribution and pumps.','我们在例行保养中清洁可接触的滤网，并检查室内盘管、风量、排水及机组运行。我们也保养蒸发式冷却设备，检查湿帘、布水和水泵。']],
      [['Commercial HVAC maintenance agreements','商业暖通空调维保协议'],['We plan building and plant room maintenance around the asset register, visit frequency and site operating requirements. We document completed work, findings and follow-up items in service reports, including across multiple facilities.','我们根据资产台账、保养频次和现场运行要求制定楼宇与机房维保计划。我们在服务报告中记录已完成项目、现场发现和后续事项，也可按多处物业统一记录。']]
    ],next:['residential-hvac','commercial-hvac','industrial-hvac','repairs']},
  {slug:'replacement',name:['Replacement','更换'],heading:['Air conditioner replacement and HVAC changeovers','空调换新与暖通系统更新'],image:'hero-fusion',
    intro:['We replace ageing air conditioners and plan staged HVAC upgrades for occupied buildings. We assess the existing equipment, condition, compatibility and access so the changeover scope reflects the site.','我们承接老旧空调换新，也为在用楼宇安排分阶段暖通改造。我们评估现有设备、运行状况、兼容性和进场条件，确定适合现场的更新范围。'],
    sections:[
      [['Split system changeovers and old unit removal','分体式空调更新与旧机拆除'],['We check whether the replacement unit suits the existing wiring, drainage, pipework and airflow. Our scope covers the agreed removal and disposal of old equipment, plus any work needed to relocate the indoor or outdoor unit.','我们核对新机与现有线路、排水、配管和气流条件是否适配。我们的工作范围包括约定的旧机拆除和处置，以及室内机或室外机移位所需的施工。']],
      [['Staged HVAC replacement and commissioning','暖通设备分阶段更换与调试'],['We coordinate replacement work around tenants, lifting and access constraints, isolation and temporary service requirements. We plan testing, commissioning and handover alongside the equipment changeover and the shutdown window.','我们结合租户运营、吊装、进场、隔离和临时服务要求协调更换作业。我们将运行测试、设备调试和交接与设备切换和停机窗口一起规划。']]
    ],next:['repairs','installation','industrial-hvac']},
  {slug:'optimisation',name:['Optimisation','系统优化'],heading:['HVAC controls and airflow optimisation','暖通楼控与送风优化'],image:'industrial-system',
    intro:['We investigate recurring comfort and performance issues by comparing how the HVAC system runs with its intended control sequence and site usage. We focus our adjustments on what we find in the affected areas.','我们将暖通系统实际运行与设计控制序列和场地使用情况对照，排查反复出现的温度和性能问题，并根据受影响区域的实际发现开展调试。'],
    sections:[
      [['Ducted air conditioning zoning and airflow','风管空调分区与风量调试'],['We measure airflow in affected and unaffected zones and compare damper commands with their actual positions. We also assess duct restrictions, return air and controller settings before adjusting zone operation.','我们测量受影响分区与正常分区的风量，并比对风阀指令与实际位置。调整分区运行前，我们也会评估风管阻力、回风和控制器设置。']],
      [['Building management systems and variable speed drives','楼宇管理系统与变频驱动优化'],['We review pump speeds, differential pressure, sensor values, alarms and duty/standby operation against the BMS sequence. We use trends at different loads to establish a baseline, then check system operation after any agreed adjustment.','我们依据楼控运行序列核对泵速、压差、传感器读数、报警和主备运行。我们利用不同负荷下的趋势建立基准，并在完成约定调整后复查运行表现。']]
    ],next:['commercial-hvac','industrial-hvac','maintenance']}
];
export const ownerPath = (slug: string) => '/services/' + slug + '/';

export interface Point { name: Text; description: Text; link: string; }
export const points: Record<string, Point[]> = {
  residential:[
    {name:['Air filter','回风滤网'],description:['We check the return filter, indoor coil condition and airflow when we service a unit with poor air delivery.','遇到送风不足，我们在保养时检查回风滤网、室内盘管和实际风量。'],link:'maintenance'},
    {name:['Refrigerant circuit','冷媒回路'],description:['We investigate weak cooling by checking airflow, controls and compressor operation. We test for a leak when the findings indicate a refrigerant fault.','我们在排查制冷不足时检查风量、控制和压缩机运行。故障判断指向冷媒回路时，我们进行检漏。'],link:'repairs'},
    {name:['Condensate drain','冷凝水排水'],description:['We trace indoor dripping to the relevant drain line, tray, pump or pipe fall and scope the repair from what we find.','我们沿排水管、接水盘、排水泵和管道坡度排查室内滴水，并依据检查结果确定维修范围。'],link:'repairs'}
  ],
  commercial:[
    {name:['Air delivery','送风系统'],description:['We compare airflow between zones and check the related cassette, dampers, ducts and controls when delivery is uneven.','遇到分区送风不均，我们对比各区风量，并检查涉及的吸顶机、风阀、风管及控制设置。'],link:'optimisation'},
    {name:['VRF branch','冷媒支路'],description:['We identify which indoor units and branches are affected, then trace the fault through the alarm history and operating modes.','我们确认受影响的室内机和共用支路，再结合报警记录与运行模式排查故障。'],link:'repairs'},
    {name:['Controls & BMS','控制与楼控'],description:['We review alarms, sensor readings and controller communication against the operating sequence before we recommend a controls adjustment or part replacement.','我们将报警、传感器读数和控制器通信与设计序列对照，再提出楼控调整或部件更换方案。'],link:'optimisation'}
  ],
  industrial:[
    {name:['Pump set','水泵机组'],description:['We check pump condition, valves, differential pressure and duty/standby changeover when a system has low flow, vibration or seal leaks.','出现流量偏低、振动或密封漏水时，我们检查水泵状态、阀门、压差和主备切换。'],link:'maintenance'},
    {name:['Coil & heat exchange','盘管换热'],description:['We investigate poor heat transfer by checking flow, coil fouling and valve operation under the current load.','我们在当前负荷下检查水流量、盘管污堵和阀门动作，定位换热不足的原因。'],link:'repairs'},
    {name:['Plant controls','机房控制'],description:['We check VSD speed, pressure sensors and BMS logic against the plant operating sequence before tuning the controls.','我们依据机房运行序列核对变频器转速、压力传感器和楼控逻辑，再安排控制调试。'],link:'optimisation'}
  ]
};

export const guideLinks: Record<string,string> = {
  'one-room':'repairs',dripping:'repairs','cassette-leak':'repairs','vrf-fault':'repairs',zoning:'optimisation',
  'repair-replace':'replacement','pump-room':'maintenance','chilled-water':'industrial-hvac',bms:'optimisation',ppm:'maintenance'
};
export const regionIds = ['inner','east','south','north','west','south-east'];
export const regionNotes: Text[] = [
  ['We work on air conditioning in CBD and inner Melbourne apartments, offices and tenancies. We factor building induction, loading docks, lifts and outdoor-unit access into our work on high-rise and occupied sites.','我们服务墨尔本 CBD 和内城区的公寓、办公楼及租户空间。在高层和在用楼宇作业时，我们会考虑入场流程、卸货区、货梯及室外机进场条件。'],
  ['We work on ducted air conditioning in eastern-suburb homes and ceiling cassette units in local shops. When we scope repairs or a changeover, we assess zone controls, return air and access above the ceiling as relevant to the equipment.','我们维修及保养墨尔本东区住宅的风管空调和商铺的吸顶机。评估维修或换新时，我们按机型检查分区控制、回风和吊顶检修空间。'],
  ['We replace split systems in southern-suburb apartments and service air conditioning in occupied retail and hospitality spaces. We plan access and drainage work around balconies, existing fittings and the hours those premises are in use.','我们承接墨尔本南区公寓的分体空调换新，也为在营业的零售与餐饮住宿场所提供空调保养。我们结合阳台、现有设施和营业时段安排进场及排水施工。'],
  ['We support residential and light-industrial air conditioning in Melbourne’s northern suburbs. We assess the units serving each area of a mixed-use property, including rooftop packaged units where roof access and isolation form part of the job.','我们为墨尔本北区住宅及轻工业物业提供空调服务。对混合用途场地，我们分区域检查对应设备，并将屋顶整体式机组的进场与隔离安排纳入施工。'],
  ['We service HVAC for western-suburb warehouses and facilities, including equipment on roofs and in central plant rooms. We plan breakdown visits and equipment work around operating hours and the effect of any downtime on adjoining areas.','我们为墨尔本西区仓库和设施提供暖通维保，包括屋顶设备及中央机房。我们结合运行时间和停机对相邻区域的影响安排故障到场和设备检修。'],
  ['We provide commercial HVAC maintenance and equipment repairs for larger and multi-site properties in Melbourne’s south-east. We coordinate induction, reporting and planned shutdowns around building use and tenant operations.','我们为墨尔本东南区的大型及多站点物业提供商业暖通维保和设备维修。我们按建筑使用与租户运营情况协调进场、报告和计划停机。']
];
