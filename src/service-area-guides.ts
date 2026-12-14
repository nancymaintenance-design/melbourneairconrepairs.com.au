import type { ServiceArea } from './service-areas-data.ts';
import type { RegionGuide } from './service-area-guide-types.ts';
import { innerGuide } from './service-area-inner.ts';
import { eastGuide, northGuide } from './service-area-guide-east-north.ts';
import { southGuide } from './service-area-guide-south.ts';
import { westGuide, southeastGuide } from './service-area-guide-west-southeast.ts';

export const regionGuides: Readonly<Record<ServiceArea['id'],RegionGuide>> = {
  inner:innerGuide,
  east:eastGuide,
  south:southGuide,
  north:northGuide,
  west:westGuide,
  southeast:southeastGuide
};
