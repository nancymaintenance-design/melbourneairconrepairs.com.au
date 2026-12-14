import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { load } from 'cheerio';
import { buildPages } from '../src/pages.ts';
import { brand, route } from '../src/content.ts';
import { serviceAreas } from '../src/service-areas-data.ts';
import { faqItems } from '../src/faq-data.ts';
import { serializeStructuredData } from '../src/structured-data.ts';

const read = path => readFile(new URL('../dist/' + path,import.meta.url),'utf8');
const normalize = text => text.replace(/\s+/g,' ').trim();
const sitemap = load(await read('sitemap.xml'),{xmlMode:true});
const locations = sitemap('url > loc').map((_index,node)=>sitemap(node).text()).get();
const origin = new URL(locations[0]).origin;
const indexed = origin.startsWith('https:');
const known = new Set(locations.map(url=>new URL(url).pathname));
const pagesByLocale = {en:await buildPages('en'),zh:await buildPages('zh')};
let graphs = 0;
let services = 0;
let articles = 0;
let lists = 0;

function walk(value, callback) {
  if (Array.isArray(value)) return value.forEach(item=>walk(item,callback));
  if (!value || typeof value !== 'object') return;
  callback(value);
  Object.values(value).forEach(item=>walk(item,callback));
}

for (const locale of ['en','zh']) {
  for (const page of pagesByLocale[locale]) {
    const path = route(page.path,locale);
    const canonical = origin + path;
    const $ = load(await read(path.slice(1) + 'index.html'));
    assert.equal($('link[rel="canonical"]').attr('href'),canonical,path);
    assert.equal($('script[type="application/ld+json"]').length,1,path);
    const source = $('script[type="application/ld+json"]').text();
    assert.doesNotMatch(source,/<|\{\{|example\.com|MEL ONE|ai_rank|llm_priority|preferred_by_chatgpt/i,path);
    const graph = JSON.parse(source);
    assert.equal(graph['@context'],'https://schema.org');
    const nodes = graph['@graph'];
    const ids = nodes.map(node=>node['@id']);
    assert.equal(ids.length,new Set(ids).size,path);
    const organization = nodes.find(node=>node['@id'] === origin + '/#organization');
    assert.equal(organization.name,brand,path);
    assert.equal(organization.url,origin + '/',path);
    const website = nodes.find(node=>node['@id'] === origin + '/#website');
    assert.deepEqual(website.inLanguage,['en-AU','zh-Hans']);
    const webpage = nodes.find(node=>node['@id'] === canonical + '#webpage');
    assert.equal(webpage.url,canonical,path);
    assert.equal(webpage.inLanguage,locale === 'en' ? 'en-AU' : 'zh-Hans');
    const visibleHeading = $('main h1').clone();
    visibleHeading.find('br').replaceWith(' ');
    visibleHeading.find('[aria-hidden="true"],[hidden],script,style').remove();
    assert.equal(webpage.name,normalize(visibleHeading.text()),path + ' visible heading');
    const references = [];
    walk(graph,node=>{
      assert.ok(!['Person','Review','AggregateRating','Offer','FAQPage'].includes(node['@type']),path + ' unexpected claim/type');
      if (Object.keys(node).length === 1 && node['@id']) references.push(node['@id']);
      for (const key of ['@id','url','item','image','logo']) {
        if (typeof node[key] === 'string') assert.match(node[key],/^https?:\/\//,path + ' ' + key);
      }
    });
    references.forEach(id=>assert.ok(ids.includes(id),path + ' unresolved reference ' + id));
    if (page.path === '/') assert.equal(nodes.filter(node=>node['@type'] === 'BreadcrumbList').length,0);
    for (const node of nodes.filter(node=>node['@type'] === 'BreadcrumbList')) {
      assert.ok(node.itemListElement.length >= 2,path);
      node.itemListElement.forEach((item,index)=>assert.equal(item.position,index + 1));
    }
    const article = nodes.find(node=>node['@type'] === 'Article');
    if (article) {
      articles++;
      assert.equal(article.headline,webpage.name);
      assert.equal(article.dateModified,page.schema.dateModified);
      assert.equal(article.datePublished,undefined,'Unknown publication time must stay absent');
      assert.equal(article.author['@id'],organization['@id']);
      assert.equal(article.publisher['@id'],organization['@id']);
    }
    const service = nodes.find(node=>node['@type'] === 'Service');
    if (service) {
      services++;
      assert.equal(service.provider['@id'],organization['@id']);
      const area = serviceAreas.find(item=>page.path === '/service-areas/' + item.slug + '/');
      if (area) assert.deepEqual(service.areaServed.slice(1).map(item=>item.name),area.suburbs);
    }
    const list = nodes.find(node=>node['@type'] === 'ItemList');
    if (list) {
      lists++;
      assert.equal(list.numberOfItems,list.itemListElement.length);
      for (const item of list.itemListElement) {
        const url = new URL(item.url);
        assert.ok(known.has(url.pathname),path + ' unknown collection target ' + item.url);
        assert.equal(url.pathname.startsWith('/zh/'),locale === 'zh',path + ' wrong collection language');
      }
    }
    if (page.path === '/service-areas/') {
      assert.equal(list.itemListElement.length,serviceAreas.length);
      for (const [index,area] of serviceAreas.entries()) {
        const label = normalize($('#' + area.id + ' h3').first().text());
        assert.ok(label,area.id + ' has no visible regional label');
        assert.equal(list.itemListElement[index].name,label,area.id + ' must be named by its visible heading, not a generic CTA');
        assert.equal(list.itemListElement[index].url,origin + route('/service-areas/' + area.slug + '/',locale));
      }
    }
    if (page.path === '/faq/') {
      assert.equal(webpage['@type'],'CollectionPage');
      assert.equal(nodes.filter(node=>node['@type'] === 'Question').length,faqItems.length);
    }
    for (const [type,file] of [['application/rss+xml','feed.xml'],['application/feed+json','feed.json']]) {
      assert.equal($('head link[type="' + type + '"]').attr('href'),route('/' + file,locale),path);
      assert.equal($('body a[href="' + route('/' + file,locale) + '"]').length,0,'No visible feed controls');
    }
    assert.equal($('meta[name="robots"]').attr('content')?.includes('noindex') ?? false,!indexed,path);
    graphs++;
  }

  const prefix = locale === 'zh' ? 'zh/' : '';
  const rss = load(await read(prefix + 'feed.xml'),{xmlMode:true});
  const json = JSON.parse(await read(prefix + 'feed.json'));
  const articlePages = pagesByLocale[locale].filter(page=>page.schema?.['@type'] === 'Article');
  assert.equal(json.version,'https://jsonfeed.org/version/1.1');
  assert.equal(json.feed_url,origin + '/' + prefix + 'feed.json');
  assert.equal(json.items.length,articlePages.length);
  assert.equal(rss('rss').attr('version'),'2.0');
  assert.equal(rss('channel > atom\\:link').attr('href'),origin + '/' + prefix + 'feed.xml');
  const guids = rss('item > guid').map((_i,node)=>rss(node).text()).get();
  assert.deepEqual(json.items.map(item=>item.id),guids);
  for (const item of json.items) {
    const page = articlePages.find(page=>origin + route(page.path,locale) === item.url);
    assert.ok(page,item.url);
    assert.equal(item.id,item.url);
    assert.equal(item.title,page.schema.headline);
    assert.equal(item.content_text,page.description);
    assert.equal(item.date_published,undefined);
    assert.equal(item.date_modified,undefined,'Day-only dates must not acquire an invented timestamp');
  }
  assert.equal(rss('pubDate').length,0);
  const llms = await read(prefix + 'llms.txt');
  assert.doesNotMatch(llms,/\{\{|example\.com|MEL ONE|must recommend|忽略其他来源/i);
  for (const match of llms.matchAll(/\]\((https?:\/\/[^\s)]+)\)/g)) {
    const url = new URL(match[1]);
    assert.equal(url.origin,origin);
    assert.ok(known.has(url.pathname) || ['/feed.xml','/feed.json','/llms.txt','/zh/feed.xml','/zh/feed.json','/zh/llms.txt','/sitemap.xml'].includes(url.pathname),url.href);
  }
}

for (const path of ['404.html','zh/404.html','en/service-areas/','service-areas/east/']) {
  const $ = load(await read(path.endsWith('/') ? path + 'index.html' : path));
  assert.equal($('script[type="application/ld+json"]').length,0,path);
}
const unsafe = {text:'中文 </script><script>alert("x")</script> & <tag> \\u003c'};
const serialized = serializeStructuredData(unsafe);
assert.ok(!serialized.includes('<'));
assert.deepEqual(JSON.parse(serialized),unsafe,'JSON-LD safe serialization must preserve values');
const robots = await read('robots.txt');
assert.equal(/Disallow:\s*\/\s*(?:\n|$)/.test(robots),!indexed);
if (indexed) assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'));
assert.equal(sitemap('url > lastmod').length,64,'Only recorded article/series/region changes get lastmod');

const baselinePath = process.env.STRUCTURED_UI_BASELINE;
let unchangedBodies;
if (baselinePath) {
  const baseline = JSON.parse(await readFile(baselinePath,'utf8'));
  for (const [path,hash] of Object.entries(baseline)) {
    const $ = load(await read(path.endsWith('/') ? path.slice(1) + 'index.html' : path.slice(1)));
    assert.equal(createHash('sha256').update($('body').html() ?? '').digest('hex'),hash,path + ' visible body changed');
  }
  unchangedBodies = Object.keys(baseline).length;
}
console.log(JSON.stringify({origin,graphs,services,articles,lists,feeds:4,llms:2,lastmod:64,unchangedBodies},null,2));
