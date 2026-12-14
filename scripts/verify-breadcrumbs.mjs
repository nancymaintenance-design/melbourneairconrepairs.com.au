import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { load } from 'cheerio';
import { buildPages } from '../src/pages.ts';
import { route, t, nav, owners, ownerPath } from '../src/content.ts';
import { adviceArticles, articlePath, adviceClusters } from '../src/advice-data.ts';
import { equipment } from '../src/equipment-data.ts';
import { equipmentDetailPath } from '../src/service-destinations.ts';
import { serviceAreas, serviceAreaPath } from '../src/service-areas-data.ts';
import { breadcrumbSteps } from '../src/breadcrumbs.ts';

const read = path => readFile(new URL('../dist/' + path,import.meta.url),'utf8');
const sm = load(await read('sitemap.xml'),{xmlMode:true});
const locations = sm('url>loc').map((_i,el)=>sm(el).text()).get();
const origin = new URL(locations[0]).origin;
let trails = 0;
let categorizedArticles = 0;
let expectedTrails = 0;
let visibleTrails = 0;
const examples = {};
for (const locale of ['en','zh']) {
  const pages = await buildPages(locale);
  expectedTrails += pages.filter(page=>page.path !== '/').length;
  const pagePaths = new Set(pages.map(page=>page.path));
  const labels = new Map();
  for (const page of pages) {
    const canonical = origin + route(page.path,locale);
    const $ = load(await read(route(page.path,locale).slice(1) + 'index.html'));
    const graph = JSON.parse($('script[type="application/ld+json"]').text())['@graph'];
    const lists = graph.filter(node=>node['@type'] === 'BreadcrumbList');
    if (page.path === '/') {
      assert.equal(lists.length,0);
      assert.equal($('main [data-site-breadcrumbs]').length,0);
      continue;
    }
    assert.equal(lists.length,1,page.path);
    const list = lists[0];
    assert.equal(list['@id'],canonical + '#breadcrumb');
    const steps = list.itemListElement;
    const breadcrumbNav = $('main nav[data-site-breadcrumbs]');
    assert.equal(breadcrumbNav.length,1,canonical + ' one visible breadcrumb navigation');
    assert.equal($('main nav.breadcrumbs, main nav.advice-detail-breadcrumb').length,1,canonical + ' no legacy duplicate breadcrumb');
    assert.equal(breadcrumbNav.attr('aria-label'),locale === 'en' ? 'Breadcrumbs' : '当前位置');
    assert.equal(breadcrumbNav.find('ol').length,1);
    const visibleSteps = breadcrumbNav.find('> ol > li');
    assert.equal(visibleSteps.length,steps.length,canonical + ' visible and machine step counts');
    for (const [index,element] of visibleSteps.toArray().entries()) {
      const step = $(element);
      assert.equal(step.text(),steps[index].name,canonical + ' visible and machine names');
      if (index < steps.length - 1) {
        assert.equal(step.children('a').length,1);
        assert.equal(new URL(step.children('a').attr('href'),origin).href,steps[index].item,canonical + ' visible and machine ancestor URL');
      } else {
        assert.equal(step.find('a').length,0,canonical + ' current page is plain text');
        assert.equal(step.children('span[aria-current="page"]').length,1);
      }
    }
    assert.equal(breadcrumbNav.find('[aria-current="page"]').length,1);
    assert.equal(breadcrumbNav.closest('[hidden],[aria-hidden="true"]').length,0);
    assert.equal($('link[rel="stylesheet"][href="/assets/breadcrumbs.css"]').length,1);
    assert.ok($('main *').index(breadcrumbNav[0]) < $('main *').index($('main h1')[0]),canonical + ' breadcrumb precedes title');
    visibleTrails++;
    assert.ok(steps.length >= 2,page.path);
    assert.equal(steps[0].item,origin + route('/',locale));
    assert.equal(steps.at(-1).item,canonical);
    assert.equal(new Set(steps.map(step=>step.item)).size,steps.length,page.path);
    for (const [index,step] of steps.entries()) {
      assert.equal(step['@type'],'ListItem');
      assert.equal(step.position,index + 1);
      assert.ok(step.name.trim(),page.path);
      const url = new URL(step.item);
      assert.equal(url.origin,origin);
      assert.equal(url.search,''); assert.equal(url.hash,'');
      assert.equal(url.pathname.startsWith('/zh/'),locale === 'zh');
      const base = locale === 'zh' ? url.pathname.slice(3) : url.pathname;
      assert.ok(pagePaths.has(base),page.path + ' has nonexistent ancestor ' + base);
      if (labels.has(step.item)) assert.equal(step.name,labels.get(step.item),step.item + ' inconsistent label');
      labels.set(step.item,step.name);
    }
    const article = adviceArticles.find(item=>articlePath(item) === page.path);
    if (article) {
      assert.deepEqual(steps.map(step=>new URL(step.item).pathname),[
        route('/',locale),route('/advice/',locale),route('/advice/topics/' + article.cluster + '/',locale),route(page.path,locale)
      ],page.path);
      assert.equal(steps[2].name,t(adviceClusters[article.cluster],locale));
      assert.equal(steps[3].name,t(article.title,locale));
      categorizedArticles++;
    }
    const system = equipment.find(item=>equipmentDetailPath(item.id) === page.path);
    if (system) {
      assert.deepEqual(steps.map(step=>new URL(step.item).pathname),[
        route('/',locale),route('/services/',locale),route(ownerPath(system.category + '-hvac'),locale),route(page.path,locale)
      ]);
      assert.equal(steps.at(-1).name,t(system.name,locale));
    }
    const area = serviceAreas.find(item=>serviceAreaPath(item) === page.path);
    if (area) {
      assert.equal(steps[1].item,origin + route('/service-areas/',locale));
      assert.equal(steps.at(-1).name,t(area.name,locale));
    }
    const topLevel = nav.find(item=>item.path === page.path);
    if (topLevel) assert.equal(steps.at(-1).name,t(topLevel.label,locale));
    if (page.path.startsWith('/advice/systems/')) {
      assert.equal(steps.length,3);
      assert.equal(steps.at(-1).name,page.schema.name);
    }
    if (page.path === '/about/' || page.path === '/advice/dripping/' || page.path === equipmentDetailPath('ahu')) examples[route(page.path,locale)] = steps.map(step=>step.name);
    trails++;
  }
  assert.equal(labels.get(origin + route('/advice/',locale)),t(nav.find(item=>item.path === '/advice/').label,locale));
  for (const owner of owners.filter(item=>item.slug.endsWith('-hvac'))) assert.equal(labels.get(origin + route(ownerPath(owner.slug),locale)),t(owner.name,locale));
}
assert.equal(trails,expectedTrails);
assert.equal(visibleTrails,expectedTrails);
assert.equal(categorizedArticles,adviceArticles.length * 2);

const fixture = (path,parent,title) => ({path,parent,title,description:'',image:'',html:''});
const home = fixture('/',undefined,'Home');
const parent = fixture('/custom/', '/', 'Custom');
const nested = fixture('/custom/child/', '/custom/', 'Child');
assert.deepEqual(breadcrumbSteps(nested,'en',[home,parent,nested]).map(item=>item.path),['/','/custom/','/custom/child/']);
const orphan = fixture('/orphan/','/missing/','Orphan');
assert.throws(()=>breadcrumbSteps(orphan,'en',[home,orphan]),/Missing breadcrumb target page/);
const cycleA = fixture('/cycle-a/','/cycle-b/','A');
const cycleB = fixture('/cycle-b/','/cycle-a/','B');
assert.throws(()=>breadcrumbSteps(cycleA,'en',[home,cycleA,cycleB]),/Breadcrumb parent cycle/);
const mixedLanguage = fixture('/custom/','/zh/','Mixed');
assert.throws(()=>breadcrumbSteps(mixedLanguage,'en',[home,mixedLanguage]),/unprefixed canonical page path/);
assert.deepEqual(breadcrumbSteps(fixture('/404.html',undefined,'404'),'en',[home]),[]);
assert.deepEqual(breadcrumbSteps(home,'en',[home]),[]);

const baselineFile = process.env.BREADCRUMB_BASELINE;
let unchangedBodies;
if (baselineFile) {
  const baseline = JSON.parse(await readFile(baselineFile,'utf8'));
  for (const [path,hash] of Object.entries(baseline.body)) {
    const $ = load(await read(path.endsWith('/') ? path.slice(1) + 'index.html' : path.slice(1)));
    assert.equal(createHash('sha256').update($('body').html() ?? '').digest('hex'),hash,path + ' visible body changed');
  }
  for (const [path,hash] of Object.entries(baseline.discovery)) assert.equal(createHash('sha256').update(await read(path)).digest('hex'),hash,path + ' discovery content changed');
  unchangedBodies = Object.keys(baseline.body).length;
}

let unchangedOutsideBreadcrumbs;
if (process.env.BREADCRUMB_VISIBLE_BASELINE) {
  const baseline = JSON.parse(await readFile(process.env.BREADCRUMB_VISIBLE_BASELINE,'utf8'));
  for (const [path,hash] of Object.entries(baseline.outsideBreadcrumbs)) {
    const $ = load(await read(path.endsWith('/') ? path.slice(1) + 'index.html' : path.slice(1)));
    assert.equal($('script[type="application/ld+json"]').text(),baseline.graphs[path],path + ' existing graph changed');
    $('nav.breadcrumbs,nav.advice-detail-breadcrumb,[data-site-breadcrumbs]').remove();
    $('body *').contents().filter((_i,node)=>node.type === 'text' && !node.data.trim()).remove();
    const normalized = ($('body').html() ?? '').replace(/\s+/gu,' ').trim();
    assert.equal(createHash('sha256').update(normalized).digest('hex'),hash,path + ' changed outside breadcrumb navigation');
  }
  for (const [path,hash] of Object.entries(baseline.discovery)) assert.equal(createHash('sha256').update(await read(path)).digest('hex'),hash,path + ' discovery content changed');
  unchangedOutsideBreadcrumbs = Object.keys(baseline.outsideBreadcrumbs).length;
}
console.log(JSON.stringify({origin,trails,visibleTrails,categorizedArticles,unchangedBodies,unchangedOutsideBreadcrumbs,examples},null,2));
