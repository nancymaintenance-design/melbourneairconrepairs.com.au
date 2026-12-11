import type { Text } from './content.ts';

export interface ServiceArea {
  id: 'inner' | 'east' | 'south' | 'north' | 'west' | 'southeast';
  slug: `${string}-melbourne`;
  name: Text;
  shortName: Text;
  heading: Text;
  suburbs: readonly string[];
  intro: Text;
  properties: readonly Text[];
  systems: readonly Text[];
  image: string;
  imageSize: readonly [number,number];
  alt: Text;
  ownerSlugs: readonly string[];
  equipmentIds: readonly string[];
  matchSystem?: 'chiller-pumps' | 'cleanroom-bms';
  practicalNote: Text;
}

export const serviceAreas: readonly ServiceArea[] = [
  {
    id:'inner',
    slug:'inner-melbourne',
    name:['Inner Melbourne','墨尔本内城区'],
    shortName:['Inner','内城区'],
    heading:['Air conditioning and HVAC services in inner Melbourne','墨尔本内城区空调与暖通服务'],
    suburbs:['CBD','Southbank','Docklands','Carlton','Richmond','Fitzroy'],
    intro:[
      'We service air conditioning in high-rise apartments, offices, shops and hotels. We plan work around shared equipment, building access and trading hours.',
      '我们为高层公寓、办公楼、商铺和酒店提供空调服务，并协调公共设备、楼宇准入和营业时段。'
    ],
    properties:[['High-rise apartments','高层公寓'],['Offices and multi-tenant retail','办公楼及多租户商铺'],['Hotels and hospitality','酒店及餐饮场所']],
    systems:[['Ceiling cassette and ducted systems','吸顶式和风管式空调'],['VRF / VRV and fan coil units','VRF／VRV 多联机及风机盘管'],['Building management systems and controls','楼宇管理系统及控制设备']],
    image:'commercial-scene',
    imageSize:[1672,941],
    alt:['Ceiling cassette air conditioning in a glazed office overlooking Melbourne','墨尔本城市景观旁玻璃办公空间内的吸顶式空调'],
    ownerSlugs:['commercial-hvac','residential-hvac','repairs'],
    equipmentIds:['cassette','ducted','vrf','fcu','bms'],
    practicalNote:[
      'For occupied buildings, we confirm loading docks, goods lifts and ceiling access with the site contact. If equipment serves several tenancies, we agree the affected zones and when the system can be isolated.',
      '在用楼宇项目中，我们先与现场联系人核对卸货区、货梯和吊顶检修空间。若同一设备服务多个租户，我们会确认受影响分区，并协调设备隔离的时间。'
    ]
  },
  {
    id:'east',
    slug:'east-melbourne',
    name:['East Melbourne','墨尔本东区'],
    shortName:['East','东区'],
    heading:['Air conditioning and HVAC services in Melbourne’s east','墨尔本东区空调与暖通服务'],
    suburbs:['Box Hill','Surrey Hills','Balwyn','Camberwell','Hawthorn','Kew'],
    intro:[
      'We work on whole-home ducted and multi-split air conditioning as well as VRF, air handlers and fan coil units in education, healthcare and mixed-use properties.',
      '我们承接住宅全屋风管空调与多联分体空调，也检修学校、医疗和综合用途楼宇的 VRF 多联机、空气处理机组及风机盘管。'
    ],
    properties:[['Established homes','成熟住宅区'],['Schools and medical premises','学校及医疗场所'],['Retail and mixed-use buildings','零售及综合用途楼宇']],
    systems:[['Ducted air conditioning and multi-split systems','风管式空调及多联分体空调'],['VRF / VRV','VRF／VRV 多联机'],['Air handling and fan coil units','空气处理机组及风机盘管']],
    image:'residential-scene',
    imageSize:[1672,941],
    alt:['Wall-mounted split air conditioner in a residential living room','住宅客厅内的壁挂式分体空调'],
    ownerSlugs:['residential-hvac','commercial-hvac','installation','repairs'],
    equipmentIds:['ducted','multi-split','vrf','ahu','fcu'],
    practicalNote:[
      'In homes, we check the available roof space, return air and existing zones before quoting repairs or a changeover. For schools and medical premises, we coordinate the work around operating hours and site access requirements.',
      '评估住宅维修或换新时，我们会检查屋顶空间、回风条件和现有分区。学校及医疗场所的作业则按开放时段和进场要求安排。'
    ]
  },
  {
    id:'south',
    slug:'south-melbourne',
    name:['South Melbourne','墨尔本南区'],
    shortName:['South','南区'],
    heading:['Air conditioning and HVAC services in Melbourne’s south','墨尔本南区空调与暖通服务'],
    suburbs:['St Kilda','Brighton','Elsternwick','South Yarra','Prahran','Port Melbourne'],
    intro:[
      'We install and replace split and ducted systems in homes and apartments, and service ceiling cassette units in hotels, restaurants and independent shops.',
      '我们为住宅和公寓安装及更换分体式和风管式空调，也为酒店、餐厅和零售商铺保养吸顶式空调。'
    ],
    properties:[['Houses and apartments','独栋住宅及公寓'],['Hotels and hospitality','酒店及餐饮场所'],['Independent retail premises','独立零售商铺']],
    systems:[['Wall split and ducted air conditioning','壁挂分体式及风管式空调'],['Ceiling cassette units','天花吸顶机'],['Cleaning and planned maintenance','清洁及计划维保']],
    image:'areas-design-south',
    imageSize:[1448,1086],
    alt:['Bayside townhouses with a wall-mounted split system’s outdoor unit','湾畔联排住宅及外墙旁的分体空调室外机'],
    ownerSlugs:['residential-hvac','commercial-hvac','replacement','maintenance'],
    equipmentIds:['wall-split','ducted','cassette'],
    practicalNote:[
      'We check outdoor-unit clearances, drainage and access through balconies or shared areas before a changeover. For occupied shops and restaurants, we agree a service window around opening hours.',
      '更换设备前，我们会核对室外机间距、排水条件以及阳台或共用区域的搬运通道。针对营业中的商铺和餐厅，我们会配合营业时间确认服务时段。'
    ]
  },
  {
    id:'north',
    slug:'north-melbourne',
    name:['North Melbourne','墨尔本北区'],
    shortName:['North','北区'],
    heading:['Air conditioning and HVAC services in Melbourne’s north','墨尔本北区空调与暖通服务'],
    suburbs:['Coburg','Preston','Brunswick','Thornbury','Northcote','Heidelberg'],
    intro:[
      'We service home split and ducted air conditioning, rooftop packaged units and air handling systems across residential, education and light-industrial properties.',
      '我们为北区住宅、教育场所和轻工业物业提供空调服务，涵盖分体式空调、风管空调、屋顶整体式机组及空气处理系统。'
    ],
    properties:[['Homes and mixed-use properties','住宅及混合用途物业'],['Education facilities','教育场所'],['Light-industrial premises','轻工业场所']],
    systems:[['Split and ducted air conditioning','分体式及风管式空调'],['Rooftop packaged units','屋顶整体式机组'],['Air handling units and controls','空气处理机组及控制系统']],
    image:'home-cover-industrial',
    imageSize:[1672,941],
    alt:['Rooftop chillers and outdoor units on a light-industrial building','轻工业楼宇屋顶的冷水机组和室外设备'],
    ownerSlugs:['residential-hvac','commercial-hvac','maintenance','optimisation'],
    equipmentIds:['wall-split','ducted','rooftop','ahu','bms'],
    practicalNote:[
      'In mixed-use buildings, we identify the equipment serving each zone before scoping a fault. For rooftop units, we agree safe roof access, isolation and the service window before work starts.',
      '在混合用途楼宇中，我们先核对每个分区对应的设备，再确定故障排查范围。涉及屋顶机组时，我们会提前协调安全进场、设备隔离和作业时段。'
    ]
  },
  {
    id:'west',
    slug:'west-melbourne',
    name:['West Melbourne','墨尔本西区'],
    shortName:['West','西区'],
    heading:['Air conditioning and HVAC services in Melbourne’s west','墨尔本西区空调与暖通服务'],
    suburbs:['Sunshine','Footscray','Altona','Williamstown','Laverton','Truganina','Werribee'],
    intro:[
      'We service rooftop air conditioning and central HVAC plant for warehouses, logistics facilities and commercial properties, including chillers, pumps and building controls.',
      '我们为仓库、物流设施和商业物业维保屋顶空调及中央暖通机房设备，涵盖冷水机组、水泵和楼宇控制系统。'
    ],
    properties:[['Warehouses and logistics facilities','仓储与物流设施'],['Commercial and industrial premises','商业及工业物业'],['Central plant rooms','中央机房']],
    systems:[['Rooftop packaged and air handling units','屋顶整体式机组及空气处理机组'],['Chillers and chilled- or heating-water pumps','冷水机组、冷冻水泵及供暖热水泵'],['BMS, variable speed drives and controls','楼控系统、变频驱动及控制设备']],
    image:'home-scene-industrial',
    imageSize:[1672,941],
    alt:['Industrial HVAC plant room with pumps, chillers and insulated pipework','设有水泵、冷水机组和保温管路的工业暖通机房'],
    ownerSlugs:['industrial-hvac','commercial-hvac','repairs','maintenance'],
    equipmentIds:['rooftop','ahu','chiller','pumps','bms','plant-room'],
    matchSystem:'chiller-pumps',
    practicalNote:[
      'We plan equipment access around loading zones, operating shifts and isolation points. When a chiller or pump needs work, we confirm which occupied or production areas depend on that loop before proposing a shutdown.',
      '我们根据装卸区域、运营班次和隔离位置安排进场。检修冷水机组或水泵前，我们先核对该回路服务的营业区或生产区，再拟定停机安排。'
    ]
  },
  {
    id:'southeast',
    slug:'south-east-melbourne',
    name:['South-East Melbourne','墨尔本东南区'],
    shortName:['South-East','东南区'],
    heading:['Air conditioning and HVAC services in Melbourne’s south-east','墨尔本东南区空调与暖通服务'],
    suburbs:['Clayton','Glen Waverley','Oakleigh','Mulgrave','Springvale','Dandenong'],
    intro:[
      'We maintain air conditioning and ventilation for education, healthcare, research, retail and industrial properties, including chilled-water systems, cleanroom HVAC and building automation.',
      '我们为学校、医疗与科研楼宇、零售和工业物业提供空调及通风维保，涵盖冷冻水系统、洁净室暖通和楼宇自动控制。'
    ],
    properties:[['Education and healthcare premises','教育及医疗场所'],['Research and clean environments','科研及洁净环境'],['Retail and industrial facilities','零售及工业设施']],
    systems:[['VRF, air handling units and fan coil units','VRF 多联机、空气处理机组和风机盘管'],['Chilled-water systems','冷冻水系统'],['Cleanroom HVAC and BMS controls','洁净室暖通及楼宇自动控制系统']],
    image:'home-guide-bms',
    imageSize:[1672,941],
    alt:['Building control panel next to industrial pipework','工业管路旁的楼宇控制面板'],
    ownerSlugs:['commercial-hvac','industrial-hvac','maintenance','optimisation'],
    equipmentIds:['vrf','ahu','fcu','chiller','cleanroom','bms'],
    matchSystem:'cleanroom-bms',
    practicalNote:[
      'We agree access, reporting and planned shutdown windows with site teams. On controlled sites, we confirm the air handling, monitoring and system isolation requirements with the facility team before changing settings or equipment.',
      '我们会与现场团队确认进场、报告和停机时段。涉及受控环境时，在调整系统设定或更换设备前，我们会先和设施团队核对空气处理、监测和设备隔离要求。'
    ]
  }
];

export function serviceAreaPath(area: ServiceArea) {
  return '/service-areas/' + area.slug + '/';
}

export function suburbId(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
}

export function serviceAreaMatchPath(area: ServiceArea) {
  const query = new URLSearchParams({area:area.slug});
  if (area.matchSystem) query.set('system',area.matchSystem);
  return '/services/?' + query.toString();
}

export function serviceAreaEnquiryPath(area: ServiceArea, suburb?: string) {
  const query = new URLSearchParams({area:area.slug});
  if (suburb) query.set('suburb',suburb);
  if (area.matchSystem) query.set('system',area.matchSystem);
  return '/contact/?' + query.toString() + '#enquiryForm';
}
