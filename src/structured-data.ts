import { load } from 'cheerio';
import type { CheerioAPI } from 'cheerio';
import type { AnyNode } from 'domhandler';
import { address, brand, email, img, nav, owners, ownerPath, phoneLink, route, t } from './content.ts';
import type { Locale } from './content.ts';
import type { Page } from './pages.ts';
import { serviceAreaPath, serviceAreas } from './service-areas-data.ts';

type Entity = Record<string,unknown>;
interface NamedLink { name:string; url:string }

const isRecord = (value:unknown):value is Entity => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
const text = (value:unknown) => typeof value === 'string' ? value.replace(/\s+/gu,' ').trim() : '';
const hasType = (entity:Entity | undefined, type:string) => entity?.['@type'] === type || Array.isArray(entity?.['@type']) && entity['@type'].includes(type);
const reference = (id:string) => ({'@id':id});

function visibleText($:CheerioAPI, element:AnyNode):string {
  const copy = $(element).clone();
  copy.find('script,style,[aria-hidden="true"],[hidden]').remove();
  copy.find('br').replaceWith(' ');
  return text(copy.text());
}

function isVisible($:CheerioAPI, element:AnyNode) {
  return $(element).closest('[hidden],[aria-hidden="true"],script,style').length === 0;
}

function languagePath(path:string, locale:Locale) {
  const base = path === '/zh' ? '/' : path.startsWith('/zh/') ? path.slice(3) : path;
  if (base.startsWith('/assets/')) return base;
  return route(base,locale);
}

function absoluteUrl(value:string, canonical:string, origin:string, locale:Locale):string | undefined {
  try {
    const url = new URL(value,canonical);
    if (!['https:','http:'].includes(url.protocol)) return undefined;
    if (url.origin === origin) url.pathname = languagePath(url.pathname,locale);
    return url.href;
  } catch {
    return undefined;
  }
}

function visibleLinks($:CheerioAPI, canonical:string, origin:string, locale:Locale, selector = 'a[href]'):NamedLink[] {
  return $(selector).toArray().filter(element=>isVisible($,element)).flatMap(element=>{
    const href = $(element).attr('href') ?? '';
    const name = visibleText($,element);
    const url = absoluteUrl(href,canonical,origin,locale);
    return name && url ? [{name,url}] : [];
  });
}

function breadcrumbLinks(page:Page, locale:Locale, pages:readonly Page[], $:CheerioAPI, canonical:string, origin:string, heading:string):NamedLink[] {
  const result:NamedLink[] = [];
  const breadcrumb = $('nav.breadcrumbs, nav.advice-detail-breadcrumb').first();
  if (breadcrumb.length) {
    breadcrumb.find('a[href]').each((_index,element)=>{
      const name = visibleText($,element);
      const url = absoluteUrl($(element).attr('href') ?? '',canonical,origin,locale);
      if (name && url && new URL(url).origin === origin) result.push({name,url});
    });
  }
  if (!result.length) {
    result.push({name:t(['Home','首页'],locale),url:new URL(languagePath('/',locale),origin).href});
    if (page.parent && page.parent !== '/') {
      if (page.parent.startsWith('/services/') && page.parent !== '/services/') {
        result.push({name:t(nav.find(item=>item.path === '/services/')!.label,locale),url:new URL(languagePath('/services/',locale),origin).href});
      }
      const parentLabel = nav.find(item=>item.path === page.parent)?.label ?? owners.find(item=>ownerPath(item.slug) === page.parent)?.name;
      const parentPage = pages.find(item=>item.path === page.parent);
      const name = parentLabel ? t(parentLabel,locale) : parentPage?.title;
      if (name) result.push({name,url:new URL(languagePath(page.parent,locale),origin).href});
    }
  }
  if (page.path !== '/' && !result.some(item=>item.url === canonical)) result.push({name:heading,url:canonical});
  const canonicalSteps = result.map(item=>{
    const url = new URL(item.url);
    url.search = '';
    url.hash = '';
    return {name:item.name,url:url.href};
  });
  return canonicalSteps.filter((item,index)=>canonicalSteps.findIndex(other=>other.url === item.url) === index);
}

function existingList(schema:Entity | undefined):Entity | undefined {
  if (!hasType(schema,'CollectionPage')) return undefined;
  const main = schema?.mainEntity;
  return isRecord(main) && hasType(main,'ItemList') ? main : undefined;
}

function collectionLinks(page:Page, locale:Locale, pages:readonly Page[], $:CheerioAPI, canonical:string, origin:string):NamedLink[] {
  if (page.path === '/service-areas/') {
    return serviceAreas.flatMap(area=>{
      const region = $('.area-region').filter((_index,element)=>$(element).attr('id') === area.id).first();
      const heading = region.find('h3').first().get(0);
      if (!heading || !isVisible($,heading)) return [];
      const name = visibleText($,heading);
      const url = new URL(languagePath(serviceAreaPath(area),locale),origin).href;
      return name ? [{name,url}] : [];
    });
  }
  const links = visibleLinks($,canonical,origin,locale);
  const headingLinks = visibleLinks($,canonical,origin,locale,'h2 a[href], h3 a[href]');
  const visibleCopy = text($.root().text());
  const sourceList = existingList(page.schema);
  const sourceItems = sourceList?.itemListElement;
  if (Array.isArray(sourceItems)) {
    const source = sourceItems.flatMap(item=>{
      if (!isRecord(item)) return [];
      const itemUrl = text(item.url) || (typeof item.item === 'string' ? item.item : isRecord(item.item) ? text(item.item.url) || text(item.item['@id']) : '');
      const url = itemUrl ? absoluteUrl(itemUrl,canonical,origin,locale) : undefined;
      const matchingHeading = url ? headingLinks.find(link=>link.url === url) : undefined;
      const matched = matchingHeading ?? (url ? links.find(link=>link.url === url) : undefined);
      if (!matched) return [];
      const name = text(item.name);
      return [{name:matchingHeading?.name ?? (name && visibleCopy.includes(name) ? name : matched.name),url:matched.url}];
    });
    if (source.length) return uniqueLinks(source);
  }
  const knownPages = new Set(pages.map(item=>new URL(languagePath(item.path,locale),origin).href));
  const selector = page.path === '/services/' ? '.equipment-card h3 a[href]'
    : page.path.startsWith('/services/') ? '.service-system-card h2 a[href]'
      : 'h2 a[href], h3 a[href]';
  const result = $(selector).toArray().filter(element=>isVisible($,element)).flatMap(element=>{
    const url = absoluteUrl($(element).attr('href') ?? '',canonical,origin,locale);
    const name = visibleText($,element);
    return url && knownPages.has(url) && url !== canonical && name ? [{name,url}] : [];
  });
  return uniqueLinks(result);
}

function uniqueLinks(items:readonly NamedLink[]) {
  return items.filter((item,index)=>items.findIndex(other=>other.url === item.url) === index);
}

function faqEntities(page:Page, $:CheerioAPI, canonical:string) {
  const source = Array.isArray(page.schema?.mainEntity) ? page.schema.mainEntity.filter(isRecord) : [];
  return $('.faq-question[id]').toArray().flatMap(element=>{
    const question = $(element);
    const summary = question.children('summary').first().get(0);
    const answer = question.find('.faq-answer > p').first().get(0);
    if (!summary || !answer) return [];
    const name = visibleText($,summary);
    const answerText = visibleText($,answer);
    const verified = source.find(item=>hasType(item,'Question') && text(item.name) === name
      && isRecord(item.acceptedAnswer) && text(item.acceptedAnswer.text) === answerText);
    if (!verified || !name || !answerText) return [];
    const fragment = question.attr('id')!;
    return [{
      '@type':'Question','@id':canonical + '#question-' + fragment,
      url:canonical + '#' + fragment,name,
      acceptedAnswer:{'@type':'Answer',text:answerText}
    }];
  });
}

function existingModifiedDate(schema:Entity | undefined) {
  const date = text(schema?.dateModified);
  return /^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(date) && Number.isFinite(Date.parse(date)) ? date : undefined;
}

export function buildStructuredData(page:Page, locale:Locale, inputOrigin:string, pages:readonly Page[]):Record<string,unknown> | undefined {
  if (/^\/(?:404(?:\.html)?|not-found)\/?$/.test(page.path.replace(/^\/zh(?=\/)/,''))) return undefined;
  const origin = new URL(inputOrigin).origin;
  const canonical = new URL(languagePath(page.path,locale),origin).href;
  const $ = load(page.html);
  const firstHeading = $('h1').toArray().find(element=>isVisible($,element));
  const heading = firstHeading ? visibleText($,firstHeading) : page.title;
  const language = locale === 'en' ? 'en-AU' : 'zh-Hans';
  const organizationId = origin + '/#organization';
  const websiteId = origin + '/#website';
  const webpageId = canonical + '#webpage';
  const breadcrumbId = canonical + '#breadcrumb';
  const image = new URL(img(page.image),origin).href;
  const [streetAddress,addressLocality,regionAndPostcode] = address.split(',').map(part=>part.trim());
  const postal = /^([A-Za-z]+)\s+(\d+)$/.exec(regionAndPostcode ?? '');
  const organization:Entity = {
    '@type':'Organization','@id':organizationId,name:brand,url:origin + '/',
    telephone:phoneLink.replace(/^tel:/,''),email,logo:new URL(img('ellis-logo'),origin).href,
    address:{'@type':'PostalAddress',streetAddress,addressLocality,...(postal ? {addressRegion:postal[1],postalCode:postal[2]} : {}),addressCountry:'AU'}
  };
  const website:Entity = {'@type':'WebSite','@id':websiteId,url:origin + '/',name:brand,inLanguage:['en-AU','zh-Hans'],publisher:reference(organizationId)};
  const isArticle = hasType(page.schema,'Article');
  const isFaq = page.path === '/faq/';
  const isCollection = !isArticle && (isFaq || hasType(page.schema,'CollectionPage') || page.path === '/services/' || page.path === '/service-areas/');
  const area = serviceAreas.find(item=>serviceAreaPath(item) === page.path);
  const isService = !isCollection && (Boolean(area) || hasType(page.schema,'Service'));
  const webpage:Entity = {
    '@type':page.path === '/about/' ? 'AboutPage' : page.path === '/contact/' ? 'ContactPage' : isCollection ? 'CollectionPage' : 'WebPage',
    '@id':webpageId,url:canonical,name:heading,description:page.description,inLanguage:language,
    isPartOf:reference(websiteId),about:reference(organizationId),image
  };
  const breadcrumbs:Entity = {'@type':'BreadcrumbList','@id':breadcrumbId,itemListElement:breadcrumbLinks(page,locale,pages,$,canonical,origin,heading).map((item,index)=>({
    '@type':'ListItem',position:index + 1,name:item.name,item:item.url
  }))};
  const graph:Entity[] = [organization,website,webpage];
  if (page.path !== '/') {
    webpage.breadcrumb = reference(breadcrumbId);
    graph.push(breadcrumbs);
  }
  const modified = existingModifiedDate(page.schema);
  if (isArticle) {
    const articleId = canonical + '#article';
    const article:Entity = {
      '@type':'Article','@id':articleId,url:canonical,headline:heading,description:page.description,image,
      inLanguage:language,mainEntityOfPage:reference(webpageId),author:reference(organizationId),publisher:reference(organizationId)
    };
    if (modified) article.dateModified = modified;
    const section = text(page.schema?.articleSection);
    if (section) article.articleSection = section;
    webpage.mainEntity = reference(articleId);
    graph.push(article);
  } else if (isService) {
    const serviceId = canonical + '#service';
    const service:Entity = {
      '@type':'Service','@id':serviceId,url:canonical,name:heading,description:page.description,image,
      provider:reference(organizationId),mainEntityOfPage:reference(webpageId),
      areaServed:area ? [
        {'@type':'City',name:'Melbourne'},
        ...area.suburbs.map(suburb=>({'@type':'Place',name:suburb,containedInPlace:{'@type':'City',name:'Melbourne'}}))
      ] : {'@type':'City',name:'Melbourne'}
    };
    const serviceType = text(page.schema?.serviceType);
    if (serviceType) service.serviceType = serviceType;
    webpage.mainEntity = reference(serviceId);
    graph.push(service);
  } else if (isCollection) {
    const listId = canonical + '#list';
    const questions = isFaq ? faqEntities(page,$,canonical) : [];
    const items = isFaq ? questions.map((question,index)=>({
      '@type':'ListItem',position:index + 1,name:question.name,url:question.url,item:reference(question['@id'])
    })) : collectionLinks(page,locale,pages,$,canonical,origin).map((item,index)=>({
      '@type':'ListItem',position:index + 1,name:item.name,url:item.url
    }));
    const list:Entity = {'@type':'ItemList','@id':listId,name:heading,numberOfItems:items.length,itemListElement:items};
    webpage.mainEntity = reference(listId);
    if (modified) webpage.dateModified = modified;
    if (questions.length) webpage.hasPart = questions.map(question=>reference(question['@id']));
    graph.push(list,...questions);
  } else if (page.path === '/about/' || page.path === '/contact/') {
    webpage.mainEntity = reference(organizationId);
  }
  return {'@context':'https://schema.org','@graph':graph};
}

export function serializeStructuredData(data:unknown):string {
  return JSON.stringify(data).replace(/</g,'\\u003c');
}
