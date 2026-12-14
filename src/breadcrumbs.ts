import { nav, owners, ownerPath, t } from './content.ts';
import type { Locale } from './content.ts';
import { equipment } from './equipment-data.ts';
import { equipmentDetailPath } from './service-destinations.ts';
import { adviceArticles, adviceClusters, articlePath } from './advice-data.ts';
import { serviceAreas, serviceAreaPath } from './service-areas-data.ts';
import type { Page } from './pages.ts';

export interface BreadcrumbStep {
  name:string;
  path:string;
}

const equipmentByPath = new Map(equipment.map(item=>[equipmentDetailPath(item.id),item]));
const articlesByPath = new Map(adviceArticles.map(article=>[articlePath(article),article]));
const areasByPath = new Map(serviceAreas.map(area=>[serviceAreaPath(area),area]));
const ownersByPath = new Map(owners.map(owner=>[ownerPath(owner.slug),owner]));
const topicLabels = new Map(Object.entries(adviceClusters).map(([cluster,label])=>['/advice/topics/' + cluster + '/',label]));

function isExcluded(page:Page) {
  if (page.path === '/' || /^\/(?:en\/|zh\/)?(?:404(?:\.html)?|not-found)\/?$/.test(page.path)) return true;
  // Redirect documents are generated separately from content Pages. If one is
  // supplied by a caller, do not describe its temporary address as a content trail.
  return /<meta\b[^>]*\bhttp-equiv\s*=\s*(["']?)refresh\1(?:\s|\/?>)/i.test(page.html)
    || /<script\b[^>]*>[\s\S]*?\b(?:(?:window|document)\.)?location\.replace\s*\(/i.test(page.html);
}

function assertCanonicalPath(path:string) {
  if (!path.startsWith('/') || path.startsWith('//') || /[?#\\\s]/u.test(path)
    || path.includes('//') || /^\/(?:zh|en)(?:\/|$)/.test(path)
    || /\/(?:\.|\.\.)(?:\/|$)/.test(path) || path !== '/' && !path.endsWith('/')) {
    throw new Error('Breadcrumb path must be an unprefixed canonical page path: ' + path);
  }
}

function isCollection(page:Page) {
  const type = page.schema?.['@type'];
  return type === 'CollectionPage' || Array.isArray(type) && type.includes('CollectionPage');
}

export function breadcrumbSteps(page:Page, locale:Locale, pages:readonly Page[]):readonly BreadcrumbStep[] {
  if (isExcluded(page)) return [];
  assertCanonicalPath(page.path);
  const catalog = new Map<string,Page>();
  for (const item of pages) {
    if (item.path !== '/' && isExcluded(item)) continue;
    assertCanonicalPath(item.path);
    if (catalog.has(item.path)) throw new Error('Duplicate breadcrumb page path: ' + item.path);
    catalog.set(item.path,item);
  }
  if (!catalog.has(page.path)) throw new Error('Breadcrumb current page is missing from the page catalog: ' + page.path);

  const requirePage = (path:string):Page => {
    assertCanonicalPath(path);
    const found = path === page.path ? page : catalog.get(path);
    if (!found || !catalog.has(path)) throw new Error('Missing breadcrumb target page: ' + path);
    if (path !== '/' && isExcluded(found)) throw new Error('Breadcrumb target is not a content page: ' + path);
    return found;
  };

  const labelFor = (path:string):string => {
    const target = requirePage(path);
    const topLevel = nav.find(item=>item.path === path);
    const owner = ownersByPath.get(path);
    const system = equipmentByPath.get(path);
    const area = areasByPath.get(path);
    const topic = topicLabels.get(path);
    const article = articlesByPath.get(path);
    let name:string;
    if (topLevel) name = t(topLevel.label,locale);
    else if (owner) name = t(owner.name,locale);
    else if (system) name = t(system.name,locale);
    else if (area) name = t(area.name,locale);
    else if (topic) name = t(topic,locale);
    else if (article) name = t(article.title,locale);
    else if (target.parent === '/advice/' && isCollection(target) && typeof target.schema?.name === 'string') name = target.schema.name;
    else name = target.title;
    name = name.replace(/\s+/gu,' ').trim();
    if (!name) throw new Error('Missing breadcrumb label for page: ' + path);
    return name;
  };

  const visiting = new Set<string>();
  const trailFor = (path:string):string[] => {
    if (visiting.has(path)) throw new Error('Breadcrumb parent cycle at: ' + path);
    const target = requirePage(path);
    visiting.add(path);
    let trail:string[];
    if (path === '/') trail = ['/'];
    else if (nav.some(item=>item.path === path)) trail = ['/',path];
    else if (ownersByPath.has(path)) trail = ['/','/services/',path];
    else if (equipmentByPath.has(path)) {
      const system = equipmentByPath.get(path)!;
      trail = ['/','/services/',ownerPath(system.category + '-hvac'),path];
    } else if (areasByPath.has(path)) trail = ['/','/service-areas/',path];
    else if (topicLabels.has(path)) trail = ['/','/advice/',path];
    else if (articlesByPath.has(path)) {
      const article = articlesByPath.get(path)!;
      trail = ['/','/advice/','/advice/topics/' + article.cluster + '/',path];
    } else {
      if (!target.parent) throw new Error('Missing breadcrumb parent for page: ' + path);
      trail = [...trailFor(target.parent),path];
    }
    visiting.delete(path);
    return trail;
  };

  const paths = trailFor(page.path);
  if (new Set(paths).size !== paths.length) throw new Error('Repeated page in breadcrumb trail: ' + page.path);
  return paths.map(path=>({name:labelFor(path),path}));
}
