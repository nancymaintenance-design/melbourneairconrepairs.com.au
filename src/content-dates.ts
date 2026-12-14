import type { Page } from './pages.ts';
import { serviceAreas, serviceAreaPath } from './service-areas-data.ts';

// Recorded substantive publication of the six bilingual regional guides.
// Keep this editorial date fixed until those pages are revised again;
// filesystem mtimes and build times are not content-update evidence.
const regionRevisionDate = '2026-12-14';
const revisedRegions = new Set(serviceAreas.map(serviceAreaPath));

export function pageLastModified(page: Page): string | undefined {
  const declared = page.schema?.dateModified;
  if (typeof declared === 'string' && /^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(declared)) return declared;
  return revisedRegions.has(page.path) ? regionRevisionDate : undefined;
}
