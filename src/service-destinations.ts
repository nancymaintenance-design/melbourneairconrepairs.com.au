import { ownerPath } from './content.ts';
import type { Equipment } from './equipment-data.ts';

export const equipmentServiceSlugs: Readonly<Record<string,string>> = {
  'wall-split':'split-system-air-conditioning',
  'multi-split':'multi-split-air-conditioning',
  ducted:'ducted-air-conditioning',
  'floor-console':'floor-standing-air-conditioning',
  bulkhead:'bulkhead-air-conditioning',
  evaporative:'evaporative-cooling',
  cassette:'ceiling-cassette-air-conditioning',
  vrf:'vrf-vrv-air-conditioning',
  'commercial-ducted':'commercial-ducted-air-conditioning',
  rooftop:'rooftop-packaged-air-conditioning',
  ahu:'air-handling-units',
  fcu:'fan-coil-units',
  bms:'hvac-controls-bms',
  chiller:'chiller-services',
  pumps:'hvac-water-pumps',
  'plant-room':'plant-room-maintenance',
  cleanroom:'cleanroom-hvac',
  'air-distribution':'air-handling-distribution'
};

export function equipmentDetailPath(id: string): string {
  const slug = equipmentServiceSlugs[id];
  if (!slug) throw new Error('Missing independent equipment service: ' + id);
  return ownerPath(slug);
}

// Content ownership is separate from the default enquiry service for a system.
export function equipmentServiceOwner(item: Equipment): string {
  return item.id === 'bms' ? 'optimisation' : item.category + '-hvac';
}

export function equipmentServicePath(item: Equipment): string {
  return equipmentDetailPath(item.id);
}

// Existing in-page equipment references now point to the independent service URL.
// Category pages keep short anchor summaries for previously saved bookmarks.
export function resolveEquipmentLinks(html: string): string {
  return html.replace(/href="(\/(?:zh\/)?services\/(?:residential-hvac|commercial-hvac|industrial-hvac|optimisation)\/)#([a-z-]+)"/g,
    (original: string, base: string, id: string) => equipmentServiceSlugs[id]
      ? 'href="' + (base.startsWith('/zh/') ? '/zh' : '') + equipmentDetailPath(id) + '"'
      : original);
}
