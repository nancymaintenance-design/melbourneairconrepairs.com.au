import { cp, mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { build } from 'esbuild';
import { address, brand, email, img, nav, owners, ownerPath, route, t } from './content.ts';
import type { Locale } from './content.ts';
import { buildPages } from './pages.ts';
import type { Page } from './pages.ts';
import { escape, footer, header, hero, link } from './layout.ts';
import { serviceAreaPath, serviceAreas } from './service-areas-data.ts';
import { adviceArticleAliases, articlePath } from './advice-data.ts';

const origin = new URL(process.env.SITE_URL || 'http://127.0.0.1:' + (process.env.PORT || '4179')).origin;
const indexing = Boolean(process.env.SITE_URL) && new URL(origin).protocol === 'https:';
const dist = resolve('dist');
const locales: Locale[] = ['en','zh'];

async function write(file:string, content:string) {
  const target = resolve(dist,file);
  await mkdir(dirname(target),{recursive:true});
  await writeFile(target,content,'utf-8');
}

function document(page: Page, locale: Locale, notFound = false) {
  const { path, title, description, image, html, parent } = page;
  const isAreaPage = path.startsWith('/service-areas/');
  const isFaq = path === '/faq/';
  const isContact = path === '/contact/';
  const isAbout = path === '/about/';
  const isEquipmentDetail = html.includes('class="service-editorial equipment-service-detail"');
  const isAdvice = path.startsWith('/advice/');
  const isAdviceList = path === '/advice/' || path.startsWith('/advice/topics/');
  const lang = locale === 'en' ? 'en-AU' : 'zh-Hans';
  const url = origin + route(path,locale);
  const imageUrl = origin + img(image);
  const schema: Record<string,unknown>[] = [];
  if (path === '/') {
    schema.push({'@type':'LocalBusiness',name:brand,url,telephone:'+61425170688',email,image:imageUrl,
      address:{'@type':'PostalAddress',streetAddress:address.split(',')[0],addressLocality:'Melbourne',addressRegion:'VIC',postalCode:'3000',addressCountry:'AU'},
      areaServed:{'@type':'City',name:'Melbourne'}});
  }
  if (page.schema) schema.push({...page.schema,url,inLanguage:lang,image:imageUrl});
  if (parent) {
    const steps = [{'name':locale === 'en' ? 'Home' : '首页',path:'/'}];
    if (parent !== '/') {
      if (parent.startsWith('/services/') && parent!=='/services/') steps.push({name:t(nav.find(item=>item.path==='/services/')!.label,locale),path:'/services/'});
      const parentLabel = nav.find(item=>item.path===parent)?.label ?? owners.find(item=>ownerPath(item.slug)===parent)?.name;
      if (!parentLabel) throw new Error('Missing breadcrumb parent: '+parent);
      steps.push({name:t(parentLabel,locale),path:parent});
    }
    steps.push({name:title,path});
    schema.push({'@type':'BreadcrumbList',itemListElement:steps.map((step,index)=>({
      '@type':'ListItem',position:index + 1,name:step.name,item:origin + route(step.path,locale)
    }))});
  }
  const fullTitle = escape(title + ' | ' + brand);
  return `<!doctype html><html lang="${lang}"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${fullTitle}</title><meta name="description" content="${escape(description)}">
  ${!indexing || notFound ? '<meta name="robots" content="noindex, nofollow">' : ''}
  ${notFound ? '' : `<link rel="canonical" href="${escape(url)}">
  <link rel="alternate" hreflang="en-AU" href="${origin + path}">
  <link rel="alternate" hreflang="zh-Hans" href="${origin + route(path,'zh')}">
  <link rel="alternate" hreflang="x-default" href="${origin + path}">`}
  <meta property="og:title" content="${fullTitle}"><meta property="og:description" content="${escape(description)}">
  <meta property="og:site_name" content="${brand}"><meta property="og:locale" content="${locale === 'en' ? 'en_AU' : 'zh_CN'}">
  <meta property="og:type" content="${page.schema?.['@type'] === 'Article' ? 'article' : 'website'}">
  <meta property="og:url" content="${escape(url)}"><meta property="og:image" content="${imageUrl}">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${fullTitle}"><meta name="twitter:description" content="${escape(description)}"><meta name="twitter:image" content="${imageUrl}">
  <link rel="alternate" type="application/rss+xml" title="${valueFeedTitle(locale)}" href="${route('/feed.xml',locale)}">
  <link rel="icon" href="${img('ellis-logo')}">${path === '/' || path.startsWith('/advice/topics/') ? '' : `<link rel="preload" as="image" href="${img(image)}" fetchpriority="high">`}
  <link rel="stylesheet" href="/assets/styles.css">${html.includes('data-contact-editorial-form') ? '<link rel="stylesheet" href="/assets/enquiry-form.css">' : ''}${path === '/' ? '<link rel="stylesheet" href="/assets/home-location.css"><link rel="stylesheet" href="/assets/home-brands.css">' : ''}${path === '/services/' ? '<link rel="stylesheet" href="/assets/equipment-services.css">' : ''}${path.startsWith('/services/') && path !== '/services/' ? '<link rel="stylesheet" href="/assets/service-detail.css">' : ''}${isAreaPage ? '<link rel="stylesheet" href="/assets/service-areas.css">' : ''}${isAdvice ? `<link rel="stylesheet" href="/assets/${isAdviceList ? 'advice-hub' : 'advice-detail'}.css">` : ''}${isFaq ? '<link rel="stylesheet" href="/assets/faq-hub.css">' : ''}${isContact ? '<link rel="stylesheet" href="/assets/contact-editorial.css">' : ''}${isAbout ? '<link rel="stylesheet" href="/assets/about-editorial.css">' : ''}${isEquipmentDetail ? '<link rel="stylesheet" href="/assets/equipment-service-detail.css">' : ''}<script type="module" src="/assets/site.js"></script>
  ${schema.length ? `<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':schema}).replace(/</g,'\\u003c')}</script>` : ''}
  </head><body${path === '/' ? ' class="home-page"' : path === '/services/' ? ' class="services-page"' : isAreaPage ? ' class="service-areas-page"' : path === '/advice/' ? ' class="insights-page insights-hub"' : isAdviceList ? ' class="insights-page"' : isFaq ? ' class="faq-page"' : ''}><div class="site-shell">${header(locale,path)}<main id="main" tabindex="-1">${html}</main>${footer(locale)}</div></body></html>`;
}

async function redirect(from: string, to: string, locale: Locale, name = t(['Melbourne service areas','墨尔本服务地区'],locale)) {
  await write(from.slice(1) + 'index.html',`<!doctype html><html lang="${locale === 'en' ? 'en-AU' : 'zh-Hans'}"><head>
    <meta charset="utf-8"><title>${escape(name)}</title><meta name="robots" content="noindex, follow">
    <link rel="canonical" href="${escape(origin + to)}"><script>location.replace(${JSON.stringify(to)} + location.search + location.hash)</script>
    <noscript><meta http-equiv="refresh" content="0;url=${escape(to)}"></noscript>
    </head><body><a href="${escape(to)}">${escape(name)}</a></body></html>`);
}

const valueFeedTitle = (locale: Locale) => t(['Ellis HVAC Insights','Ellis 暖通空调资讯'],locale);

function feed(pages:Page[],locale:Locale) {
  const url = (page:string) => origin + route(page,locale);
  const articles = pages.filter(page=>page.schema?.['@type']==='Article');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${valueFeedTitle(locale)}</title><link>${url('/advice/')}</link>
<description>${t(['Professional guides to air conditioning faults, installation, maintenance and replacement in Melbourne.','面向墨尔本客户的空调故障、安装、保养和换新专业指南。'],locale)}</description>
<language>${locale === 'en' ? 'en-AU' : 'zh-Hans'}</language><atom:link href="${url('/feed.xml')}" rel="self" type="application/rss+xml"/>
${articles.map(page=>`<item><title>${escape(page.title)}</title><link>${url(page.path)}</link><guid>${url(page.path)}</guid><description>${escape(page.description)}</description></item>`).join('\n')}
</channel></rss>`;
}

await mkdir(dist,{recursive:true});
await cp('public',dist,{recursive:true});
await cp('src/styles.css',resolve(dist,'assets/styles.css'));
await cp('src/home-brands.css',resolve(dist,'assets/home-brands.css'));
await cp('src/home-location.css',resolve(dist,'assets/home-location.css'));
await cp('src/equipment-services.css',resolve(dist,'assets/equipment-services.css'));
await cp('src/service-detail.css',resolve(dist,'assets/service-detail.css'));
await cp('src/equipment-service-detail.css',resolve(dist,'assets/equipment-service-detail.css')); 
await cp('src/service-areas.css',resolve(dist,'assets/service-areas.css'));
await cp('src/advice-hub.css',resolve(dist,'assets/advice-hub.css'));
await cp('src/advice-detail.css',resolve(dist,'assets/advice-detail.css'));
await cp('src/faq-hub.css',resolve(dist,'assets/faq-hub.css'));
await cp('src/contact-editorial.css',resolve(dist,'assets/contact-editorial.css'));
await cp('src/enquiry-form.css',resolve(dist,'assets/enquiry-form.css'));
await cp('src/about-editorial.css',resolve(dist,'assets/about-editorial.css'));
await build({entryPoints:['src/client.ts'],bundle:true,minify:true,format:'esm',target:'es2020',outfile:'dist/assets/site.js',legalComments:'linked'});

const all = await Promise.all(locales.map(async locale => {
  const pages = await buildPages(locale);
  for (const page of pages) await write(route(page.path,locale).slice(1) + 'index.html',document(page,locale));
  const missing = ['We couldn’t find that HVAC page','我们未找到该暖通空调页面'] as const;
  const description = ['Our air conditioning and HVAC services are available from the homepage.','我们在首页汇总了空调与暖通服务。'] as const;
  const errorPage:Page = {path:'/404.html',title:t(missing,locale),description:t(description,locale),image:'hero-fusion',
    html:hero(missing,description,'hero-fusion',locale) + '<div class="wrap error-return">' + link(['Back to home','返回首页'],'/',locale,'btn-primary') + '</div>'};
  await write(route('/404.html',locale).slice(1),document(errorPage,locale,true));
  await write(route('/feed.xml',locale).slice(1),feed(pages,locale));
  return pages;
}));
const [english,chinese] = all;
for (const page of english) if (!chinese.some(item=>item.path===page.path)) throw new Error('Missing alternate: ' + page.path);
await redirect('/en/service-areas/','/service-areas/','en');
await redirect('/en/faq/','/faq/','en','Melbourne Air Conditioning & HVAC FAQs');
await redirect('/en/contact/','/contact/','en','Contact Ellis Services Group');
await redirect('/en/about/','/about/','en','About Ellis Services Group');
await Promise.all(serviceAreas.flatMap(area=>{
  const path = serviceAreaPath(area);
  const formerPath = '/service-areas/' + (area.id === 'southeast' ? 'south-east' : area.id) + '/';
  return [redirect('/en' + path,path,'en'),...locales.map(locale=>redirect(route(formerPath,locale),route(path,locale),locale))];
}));
const advicePages = english.filter(page=>page.path.startsWith('/advice/'));
await Promise.all(advicePages.map(page=>redirect('/en' + page.path,page.path,'en',page.title)));
await Promise.all(Object.entries(adviceArticleAliases).flatMap(([alias,slug])=>locales.map(locale=>
  redirect(route(articlePath({slug:alias}),locale),route(articlePath({slug}),locale),locale,valueFeedTitle(locale))
)));
await write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${english.flatMap(page=>locales.map(locale=>`<url><loc>${origin + route(page.path,locale)}</loc><xhtml:link rel="alternate" hreflang="en-AU" href="${origin + page.path}"/><xhtml:link rel="alternate" hreflang="zh-Hans" href="${origin + route(page.path,'zh')}"/><xhtml:link rel="alternate" hreflang="x-default" href="${origin + page.path}"/></url>`)).join('\n')}
</urlset>`);
await write('robots.txt',indexing ? 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n');
await write('llms.txt',`# Ellis Services Group
> Residential, commercial and industrial HVAC services across Melbourne, Victoria.
Phone: 0425 170 688
Email: ${email}
Office: ${address}

## HVAC pages
${english.map(page=>'- [' + page.title + '](' + origin + page.path + '): ' + page.description).join('\n')}

## 中文页面
${chinese.map(page=>'- [' + page.title + '](' + origin + route(page.path,'zh') + ')').join('\n')}
`);
process.stdout.write('Built ' + (english.length + chinese.length) + ' content pages and two 404 pages.\n');

