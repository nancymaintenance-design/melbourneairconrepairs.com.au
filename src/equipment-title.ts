import type { Locale } from './content.ts';

export interface EquipmentTitleParts {
  lead: string;
  first: string;
  accent: string;
  tail: string;
}

type Segments = readonly [lead:string, first:string, accent:string, tail:string];

// Spaces belong to these exact source-text segments. Visual line breaks are CSS only.
// Short indivisible device names stay together instead of creating an artificial split.
const titleSegments: Readonly<Record<string,Readonly<Record<Locale,Segments>>>> = {
  'wall-split': {
    en:['Melbourne ','split system ','air conditioning',' services'],
    zh:['墨尔本','壁挂式','分体空调','服务']
  },
  'multi-split': {
    en:['Melbourne ','multi-split ','air conditioning',' services'],
    zh:['墨尔本','家用','多联分体空调','服务']
  },
  ducted: {
    en:['Melbourne ','ducted ','air conditioning',' services'],
    zh:['墨尔本','住宅风管式','中央空调','服务']
  },
  'floor-console': {
    en:['Melbourne ','floor console ','air conditioning',' services'],
    zh:['墨尔本','落地式','分体空调','服务']
  },
  bulkhead: {
    en:['Melbourne ','bulkhead ','air conditioning',' services'],
    zh:['墨尔本','暗藏式','局部风管空调','服务']
  },
  evaporative: {
    en:['Melbourne ','evaporative ','cooling',' services'],
    zh:['墨尔本','蒸发式','冷风系统','服务']
  },
  cassette: {
    en:['','Ceiling cassette ','air conditioning',' services in Melbourne'],
    zh:['墨尔本','天花','吸顶式空调','服务']
  },
  vrf: {
    en:['','VRF and VRV ','air conditioning',' services in Melbourne'],
    zh:['墨尔本 ','VRF／VRV ','多联机空调','服务']
  },
  'commercial-ducted': {
    en:['','Commercial ducted split ','air conditioning',' services in Melbourne'],
    zh:['墨尔本','商用风管','分体空调','服务']
  },
  rooftop: {
    en:['','Rooftop packaged ','air conditioning',' services in Melbourne'],
    zh:['墨尔本','屋顶','整体式空调','服务']
  },
  ahu: {
    en:['','','Air handling unit',' services in Melbourne'],
    zh:['墨尔本','空气处理机组 ','AHU',' 服务']
  },
  fcu: {
    en:['','','Fan coil unit',' services in Melbourne'],
    zh:['墨尔本','','风机盘管 FCU',' 服务']
  },
  bms: {
    en:['','HVAC controls ','and BMS',' services in Melbourne'],
    zh:['墨尔本','暖通控制与 ','BMS 楼宇管理','服务']
  },
  chiller: {
    en:['Melbourne ','','chiller',' services'],
    zh:['墨尔本','','冷水机组','服务']
  },
  pumps: {
    en:['Melbourne ','HVAC ','water pump',' services'],
    zh:['墨尔本','暖通空调','水泵','服务']
  },
  'plant-room': {
    en:['Melbourne ','plant room ','maintenance',''],
    zh:['墨尔本','中央机房','整体维保','']
  },
  cleanroom: {
    en:['Melbourne ','cleanroom ','HVAC',' services'],
    zh:['墨尔本','洁净车间','暖通','服务']
  },
  'air-distribution': {
    en:['Melbourne ','air handling ','and distribution',' services'],
    zh:['墨尔本','空气处理','与送风系统','服务']
  }
};

export function getEquipmentTitleParts(id:string, locale:Locale, title:string): EquipmentTitleParts {
  const segments = titleSegments[id]?.[locale];
  if (!segments) throw new Error(`Missing equipment title segments: ${id} (${locale})`);
  if (segments.join('') !== title) throw new Error(`Equipment title segments do not match source title: ${id} (${locale})`);
  const [lead,first,accent,tail] = segments;
  if (!accent.trim()) throw new Error(`Equipment title accent is empty: ${id} (${locale})`);
  return {lead,first,accent,tail};
}
