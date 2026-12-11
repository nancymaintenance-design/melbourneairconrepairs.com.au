import { residentialServiceContent } from './service-content-residential.ts';
import { commercialServiceContent } from './service-content-commercial.ts';
import { industrialServiceContent } from './service-content-industrial.ts';
import { generalServiceContent } from './service-content-general.ts';
import type { ServiceContent } from './service-content-types.ts';

export const serviceContent: readonly ServiceContent[] = [
  residentialServiceContent,
  commercialServiceContent,
  industrialServiceContent,
  ...generalServiceContent
];

export function getServiceContent(slug: string): ServiceContent {
  const content = serviceContent.find(page=>page.slug===slug);
  if (!content) throw new Error('Missing service content: ' + slug);
  return content;
}
