import { brand, route, t } from './content.ts';
import type { Locale, Text } from './content.ts';
import type { Page } from './pages.ts';
import { equipmentServiceSlugs } from './service-destinations.ts';

type DiscoveryFile = { path: string; content: string };
type FeedArticle = {
  page: Page;
  url: string;
  title: string;
  description: string;
  published?: string;
  modified?: string;
};

const feedTitle: Text = ['Ellis HVAC Insights','Ellis 暖通空调资讯'];
const language = (locale: Locale) => locale === 'en' ? 'en-AU' : 'zh-Hans';
const articleTypes = new Set(['Article','BlogPosting','NewsArticle']);
const equipmentPaths = new Set(Object.values(equipmentServiceSlugs).map(slug=>'/services/' + slug + '/'));

function xml(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g,'')
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;').replace(/'/g,'&apos;');
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim().replace(/\s+/g,' ') : '';
}

function isArticle(page: Page): boolean {
  const type = page.schema?.['@type'];
  return (Array.isArray(type) ? type : [type]).some(value=>typeof value === 'string' && articleTypes.has(value));
}

function publicPath(path: string): boolean {
  return path.startsWith('/') && path.endsWith('/') && !/[?#\\]/.test(path)
    && !path.startsWith('//') && !/^\/(?:zh|en)\//.test(path) && path !== '/404/';
}

function canonicalPages(pages: readonly Page[]): Page[] {
  const seen = new Set<string>();
  return pages.filter(page=>{
    if (!publicPath(page.path) || seen.has(page.path)) return false;
    seen.add(page.path);
    return true;
  });
}

function validDay(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const days = [31,leap ? 29 : 28,31,30,31,30,31,31,30,31,30,31];
  return month >= 1 && month <= 12 && day >= 1 && day <= days[month - 1];
}

// Syndication dates require a recorded time and known UTC offset. A day-only
// date remains useful for ordering, but is never padded with an invented time.
function fullDateTime(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  if (!/^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.test(value)
    || value.endsWith('-00:00') || !validDay(value.slice(0,10)) || !Number.isFinite(Date.parse(value))) return undefined;
  return value;
}

function sourceDate(page: Page): string {
  for (const field of ['dateModified','datePublished']) {
    const value = text(page.schema?.[field]);
    if (fullDateTime(value) || validDay(value)) return value;
  }
  return '';
}

function comparePaths(a: Page, b: Page): number {
  return a.path < b.path ? -1 : a.path > b.path ? 1 : 0;
}

function sortArticles(a: Page, b: Page): number {
  const first = sourceDate(a);
  const second = sourceDate(b);
  // Midnight is an internal ordering key only, never a publication timestamp.
  const order = (value: string) => value ? Date.parse(value.length === 10 ? value + 'T00:00:00Z' : value) : -Infinity;
  const difference = order(second) - order(first);
  return Number.isNaN(difference) || difference === 0 ? comparePaths(a,b) : difference;
}

function siteOrigin(origin: string): string {
  const url = new URL(origin);
  if (!['https:','http:'].includes(url.protocol) || url.username || url.password
    || url.pathname !== '/' || url.search || url.hash) throw new Error('Discovery origin must be an HTTP(S) origin without a path, credentials, query or fragment.');
  return url.origin;
}

function feedArticles(pages: readonly Page[], locale: Locale, origin: string): FeedArticle[] {
  return pages.filter(isArticle).sort(sortArticles).map(page=>({
    page,
    // Existing RSS GUIDs initially use this language's canonical article URL.
    // A future path migration needs an explicit identity mapping, not a title ID.
    url:origin + route(page.path,locale),
    title:text(page.schema?.headline) || text(page.title),
    description:text(page.description) || text(page.schema?.description),
    published:fullDateTime(page.schema?.datePublished),
    modified:fullDateTime(page.schema?.dateModified)
  }));
}

function description(pages: readonly Page[], locale: Locale): string {
  return text(pages.find(page=>page.path === '/advice/')?.description)
    || t(['Air conditioning and HVAC articles from Ellis Services Group.','Ellis Services Group 的空调与暖通专业文章。'],locale);
}

function rss(articles: readonly FeedArticle[], pages: readonly Page[], locale: Locale, origin: string): string {
  const url = (path: string) => xml(origin + route(path,locale));
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${xml(t(feedTitle,locale))}</title>
<link>${url('/advice/')}</link>
<description>${xml(description(pages,locale))}</description>
<language>${language(locale)}</language>
<atom:link href="${url('/feed.xml')}" rel="self" type="application/rss+xml"/>
${articles.map(article=>`<item>
<title>${xml(article.title)}</title>
<link>${xml(article.url)}</link>
<guid isPermaLink="true">${xml(article.url)}</guid>
<description>${xml(article.description)}</description>
<dc:creator>${xml(brand)}</dc:creator>${text(article.page.schema?.articleSection) ? '\n<category>' + xml(text(article.page.schema?.articleSection)) + '</category>' : ''}${article.published ? '\n<pubDate>' + new Date(article.published).toUTCString() + '</pubDate>' : ''}
</item>`).join('\n')}
</channel>
</rss>
`;
}

function safeJson(value: unknown): string {
  const escapes: Record<string,string> = {'<':'\\u003c','>':'\\u003e','&':'\\u0026','\u2028':'\\u2028','\u2029':'\\u2029'};
  return JSON.stringify(value,null,2).replace(/[<>&\u2028\u2029]/g,character=>escapes[character]) + '\n';
}

function jsonFeed(articles: readonly FeedArticle[], pages: readonly Page[], locale: Locale, origin: string): string {
  return safeJson({
    version:'https://jsonfeed.org/version/1.1',
    title:t(feedTitle,locale),
    home_page_url:origin + route('/advice/',locale),
    feed_url:origin + route('/feed.json',locale),
    description:description(pages,locale),
    language:language(locale),
    authors:[{name:brand,url:origin + route('/about/',locale)}],
    items:articles.map(article=>({
      id:article.url,
      url:article.url,
      title:article.title,
      content_text:article.description,
      ...(article.published ? {date_published:article.published} : {}),
      ...(article.modified ? {date_modified:article.modified} : {}),
      ...(text(article.page.schema?.articleSection) ? {tags:[text(article.page.schema?.articleSection)]} : {})
    }))
  });
}

function markdown(value: string): string {
  return text(value).replace(/[\\[\]]/g,character=>'\\' + character);
}

function llms(pages: readonly Page[], locale: Locale, origin: string): string {
  const groups: readonly {title:Text; include:(page:Page)=>boolean}[] = [
    {title:['Brand overview','品牌概览'],include:page=>page.path === '/'},
    {title:['HVAC services','暖通空调服务'],include:page=>page.path.startsWith('/services/') && !equipmentPaths.has(page.path)},
    {title:['Equipment services','独立设备服务'],include:page=>equipmentPaths.has(page.path)},
    {title:['Melbourne service areas','墨尔本服务地区'],include:page=>page.path.startsWith('/service-areas/')},
    {title:['Professional articles and reading topics','专业文章与阅读专题'],include:page=>page.path.startsWith('/advice/')},
    {title:['FAQs, company and contact','常见问题、关于我们与联系'],include:page=>['/faq/','/about/','/contact/'].includes(page.path)}
  ];
  const home = pages.find(page=>page.path === '/');
  const other: Locale = locale === 'en' ? 'zh' : 'en';
  const url = (path: string, language: Locale = locale) => origin + route(path,language);
  return `# ${brand}

> ${markdown(text(home?.description) || description(pages,locale))}

${groups.map(group=>{
    const included = pages.filter(group.include).sort(comparePaths);
    if (!included.length) return '';
    return '## ' + t(group.title,locale) + '\n\n' + included.map(page=>'- [' + markdown(page.title) + '](' + url(page.path) + '): ' + markdown(page.description)).join('\n') + '\n';
  }).filter(Boolean).join('\n')}
## ${t(['Content discovery','内容发现'],locale)}

- [${t(['RSS feed','RSS 订阅摘要'],locale)}](${url('/feed.xml')}): ${t(['Article titles, canonical links and summaries.','文章标题、规范链接与摘要。'],locale)}
- [${t(['JSON Feed','JSON Feed 订阅摘要'],locale)}](${url('/feed.json')}): ${t(['The same article collection in JSON Feed 1.1 format.','相同文章集合的 JSON Feed 1.1 格式。'],locale)}
- [${t(['XML sitemap','XML 站点地图'],locale)}](${origin}/sitemap.xml): ${t(['Canonical page URLs across both languages.','中英文规范页面网址。'],locale)}
- [${t(['中文页面导航','English page navigation'],locale)}](${url('/llms.txt',other)}): ${t(['Simplified Chinese page directory.','英文页面目录。'],locale)}
`;
}

/** The returned paths are language-neutral; the build applies route(path, locale). */
export function buildDiscoveryFiles(pages: readonly Page[], locale: Locale, origin: string): readonly DiscoveryFile[] {
  const canonical = canonicalPages(pages);
  const base = siteOrigin(origin);
  const articles = feedArticles(canonical,locale,base);
  return [
    {path:'/feed.xml',content:rss(articles,canonical,locale,base)},
    {path:'/feed.json',content:jsonFeed(articles,canonical,locale,base)},
    {path:'/llms.txt',content:llms(canonical,locale,base)}
  ];
}

/** Head-only feed autodiscovery; it creates no visible subscription controls. */
export function discoveryHeadLinks(locale: Locale): string {
  return `<link rel="alternate" type="application/rss+xml" title="${xml(t(feedTitle,locale))} — RSS" href="${route('/feed.xml',locale)}">
<link rel="alternate" type="application/feed+json" title="${xml(t(feedTitle,locale))} — JSON Feed" href="${route('/feed.json',locale)}">`;
}
