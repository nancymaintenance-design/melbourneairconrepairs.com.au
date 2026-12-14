import { load } from 'cheerio';
import { route } from './content.ts';
import type { Locale } from './content.ts';
import { escape } from './html.ts';
import { breadcrumbSteps } from './breadcrumbs.ts';
import type { Page } from './pages.ts';

interface SourceLocation {
  startOffset:number;
  endOffset:number;
  startTag?:{ endOffset:number };
}

const insertionTargets:Readonly<Record<string,string>> = {
  '/services/':'.equipment-hero-copy',
  '/service-areas/':'.area-hero-copy',
  '/advice/':'.insights-hero-copy',
  '/faq/':'.faq-hero-copy',
  '/about/':'.credentials-head',
  '/contact/':'.contact-stage .brief-panel'
};

function locationFor(node:unknown, html:string, path:string):SourceLocation {
  const location = (node as {sourceCodeLocation?:SourceLocation}).sourceCodeLocation;
  if (!location || !Number.isInteger(location.startOffset) || !Number.isInteger(location.endOffset)
    || location.startOffset < 0 || location.endOffset > html.length || location.endOffset <= location.startOffset) {
    throw new Error('Cannot locate breadcrumb markup in source HTML: ' + path);
  }
  return location;
}

export function withVisibleBreadcrumbs(page:Page, locale:Locale, pages:readonly Page[]):string {
  const steps = breadcrumbSteps(page,locale,pages);
  if (!steps.length) return page.html;
  if (steps.length < 2) throw new Error('Visible breadcrumb trail must include an ancestor and current page: ' + page.path);

  const $ = load(page.html,{sourceCodeLocationInfo:true},false);
  const existing = $('nav.breadcrumbs, nav.advice-detail-breadcrumb');
  if (existing.length > 1) throw new Error('Expected at most one existing breadcrumb navigation: ' + page.path);
  const items = `<ol>${steps.map((step,index)=>`<li>${index === steps.length - 1
    ? `<span aria-current="page">${escape(step.name)}</span>`
    : `<a href="${escape(route(step.path,locale))}">${escape(step.name)}</a>`}</li>`).join('')}</ol>`;
  const ariaLabel = locale === 'en' ? 'Breadcrumbs' : '当前位置';

  if (existing.length === 1) {
    if (existing.closest('[hidden],[aria-hidden="true"]').length) {
      throw new Error('Existing breadcrumb navigation is hidden: ' + page.path);
    }
    const location = locationFor(existing.get(0),page.html,page.path);
    const replacement = existing.clone().addClass('site-breadcrumbs')
      .attr({'data-site-breadcrumbs':'','aria-label':ariaLabel}).html(items);
    const markup = $.html(replacement);
    return page.html.slice(0,location.startOffset) + markup + page.html.slice(location.endOffset);
  }

  const selector = insertionTargets[page.path];
  if (!selector) throw new Error('No existing breadcrumb or approved insertion target for page: ' + page.path);
  const target = $(selector);
  if (target.length !== 1) throw new Error('Expected one breadcrumb insertion target ' + selector + ': ' + page.path);
  if (target.closest('[hidden],[aria-hidden="true"]').length) {
    throw new Error('Breadcrumb insertion target is hidden: ' + page.path);
  }
  const location = locationFor(target.get(0),page.html,page.path);
  const offset = location.startTag?.endOffset;
  if (!Number.isInteger(offset) || offset === undefined || offset <= location.startOffset || offset > location.endOffset) {
    throw new Error('Cannot locate the opening tag of the breadcrumb insertion target: ' + page.path);
  }
  const markup = `<nav class="breadcrumbs site-breadcrumbs site-breadcrumbs-added" data-site-breadcrumbs aria-label="${ariaLabel}">${items}</nav>`;
  return page.html.slice(0,offset) + markup + page.html.slice(offset);
}
