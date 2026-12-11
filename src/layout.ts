import { nav, owners, brand, address, email, phone, phoneLink, img, ownerPath, route, t } from './content.ts';
import type { Locale, Text } from './content.ts';
import { adviceArticles } from './advice-data.ts';
import { faqItems } from './faq-data.ts';
import type { AdviceEnquiryArticle } from './enquiry.ts';
import { enquiryPanel } from './enquiry-form.ts';
import { link, value } from './html.ts';

export { escape, link, value } from './html.ts';

export function header(locale: Locale, path: string) {
  const primary = path === '/' ? 'index' : nav.find(item => item.path !== '/' && path.startsWith(item.path))?.slug;
  const navigationLinks = (includeContact: boolean) => nav.filter(item => includeContact || item.slug !== 'contact').map(item => {
    const current = path === item.path ? ' aria-current="page"' : '';
    return '<a class="' + (primary === item.slug ? 'active' : '') + '" href="' + route(item.path, locale) + '"' + current + '>' + value(item.label, locale) + '</a>';
  }).join('');
  const contactPage = '/contact/';
  const contactCurrent = path === contactPage ? ' aria-current="page"' : '';
  const other = locale === 'en' ? 'zh' : 'en';
  return `<a class="skip-link" href="#main">${value(['Skip to content','跳至正文'],locale)}</a>
    <header class="site-header" id="siteHeader"><div class="wrap nav-shell">
      <a class="brand" href="${route('/',locale)}" aria-label="${value(['Ellis Services Group home','Ellis Services Group 首页'],locale)}"><img src="${img('ellis-logo')}" width="56" height="56" alt=""><span class="brand-word">ELLIS <small>Services Group</small></span></a>
      <nav class="nav-links" aria-label="${value(['Primary navigation','主导航'],locale)}">${navigationLinks(false)}</nav>
      <div class="nav-actions">
        <a class="nav-contact" href="${route(contactPage,locale)}"${contactCurrent}>${value(['Contact','联系我们'],locale)}</a>
        <a class="lang-toggle" id="langToggle" hreflang="${other === 'en' ? 'en-AU' : 'zh-Hans'}" href="${route(path,other)}" aria-label="${value(['EN / 中文 — Switch to Simplified Chinese','EN / 中文 — 切换至英文'],locale)}">EN / 中文</a>
        <button class="menu-toggle" id="menuToggle" type="button" aria-controls="mobileMenu" aria-expanded="false" aria-label="${value(['Navigation menu','导航菜单'],locale)}"><span aria-hidden="true">☰</span></button>
      </div>
      <nav class="mobile-menu" id="mobileMenu" aria-label="${value(['Primary navigation','主导航'],locale)}" hidden>${navigationLinks(true)}</nav>
    </div></header>`;
}

export function footer(locale: Locale) {
  const names = owners.filter(owner => ['installation','repairs','maintenance','replacement'].includes(owner.slug));
  return `<footer class="site-footer" data-nav-tone="dark"><div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand"><img src="${img('ellis-logo')}" width="70" height="70" alt=""><div><strong>${brand}</strong><p>${value(['We install, repair, maintain and replace air conditioning for Melbourne homes, businesses and industrial facilities.','我们为墨尔本住宅、商业楼宇及工业设施提供空调安装、维修、保养和设备更换服务。'],locale)}</p></div></div>
      <div class="footer-col"><h2>${value(['Our air conditioning services','我们的空调服务'],locale)}</h2>${names.map(owner => link(owner.name, ownerPath(owner.slug), locale)).join('')}</div>
      <div class="footer-col"><h2>${value(['Contact','联系方式'],locale)}</h2><a href="${phoneLink}">${phone}</a><a href="mailto:${email}">${email}</a><address>${address}</address></div>
    </div>
    <div class="footer-bottom">© 2026 ${brand}</div>
  </div></footer>`;
}

export function hero(title: Text, description: Text, image: string, locale: Locale, breadcrumb?: { label: Text; path: string }) {
  const crumbs = breadcrumb ? `<nav class="breadcrumbs" aria-label="${value(['Breadcrumb','当前位置'],locale)}">${link(['Home','首页'],'/',locale)} <span aria-hidden="true">/</span> ${link(breadcrumb.label,breadcrumb.path,locale)}</nav>` : '';
  return `<section class="page-hero" data-nav-tone="dark"><div class="page-hero-media" aria-hidden="true"><img src="${img(image)}" fetchpriority="high" alt=""></div><div class="wrap page-hero-content">${crumbs}<h1 class="display">${value(title,locale)}</h1><p>${value(description,locale)}</p></div></section>`;
}

export function contactEnquiryIndexes(locale: Locale) {
  const articleIndex: Record<string,AdviceEnquiryArticle> = Object.fromEntries(adviceArticles.map(article=>[article.slug,{
    title:t(article.title,locale),owner:article.owner,audience:article.audience
  }]));
  const faqIndex = Object.fromEntries(faqItems.map(({id,question,owner,system,issue,audiences})=>[id,{
    title:t(question,locale),owner,system,issue,audiences
  }]));
  return `<script id="advice-enquiry-articles" type="application/json">${JSON.stringify(articleIndex).replace(/</g,'\\u003c')}</script><script id="faq-enquiry-questions" type="application/json">${JSON.stringify(faqIndex).replace(/</g,'\\u003c')}</script>`;
}

export function form(locale: Locale, selected = '', _regionFields = false, variant: 'service' | 'question' = 'service') {
  const question = variant === 'question';
  return `<form class="enquiry-form embedded-enquiry" id="enquiryForm" tabindex="-1" data-contact-editorial-form data-enquiry-embedded${question ? ' data-question-enquiry' : ''} action="mailto:${email}" method="post" enctype="text/plain" aria-labelledby="contact-form-title" aria-describedby="form-note">
    ${enquiryPanel(locale,{selected,variant})}
  </form>${contactEnquiryIndexes(locale)}`;
}

export function ownerCards(locale: Locale, slugs: string[]) {
  return '<div class="owner-links">' + slugs.map(slug => {
    const owner = owners.find(item => item.slug === slug);
    if (!owner) throw new Error('Unknown service ' + slug);
    return link([owner.name[0] + ' ↗',owner.name[1] + ' ↗'],ownerPath(slug),locale,'service-pill');
  }).join('') + '</div>';
}

