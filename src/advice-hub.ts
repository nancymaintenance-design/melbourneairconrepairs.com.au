import { img, route, t } from './content.ts';
import type { Locale, Text } from './content.ts';
import { escape, form, link, value } from './layout.ts';
import { adviceArticles, adviceAudiences, adviceClusters, articleImageSizes, articlePath } from './advice-data.ts';
import type { AdviceArticle, AdviceCluster } from './advice-data.ts';
import { adviceReadingTime, adviceSeries, adviceSeriesPath } from './advice-detail.ts';
import { faqForGuide } from './faq-data.ts';
import type { Page } from './pages.ts';

const hubPath = '/advice/';
const adviceHeroImage = 'advice-professional-hero';
const hubLabel: Text = ['Ellis Services Group · Insights','ELLIS SERVICES GROUP · 专业资讯'];
const hubTitle: Text = ['Melbourne Air Conditioning & HVAC Insights','墨尔本空调与暖通专业资讯'];
const chineseTitle = ['墨尔本空调与暖通','专业资讯'];
const hubDescription: Text = [
  'Professional articles from our Melbourne air conditioning team on installation, fault diagnosis, maintenance and replacement, covering homes, commercial HVAC and central plant.',
  '由墨尔本专业空调团队分享安装选型、故障诊断、维修保养与设备换新知识，涵盖住宅空调、商业暖通及中央机房系统。'
];
const clusters = Object.keys(adviceClusters) as AdviceCluster[];
const topicPath = (slug: AdviceCluster) => `${hubPath}topics/${slug}/`;

function findArticle(slug: string) {
  const article = adviceArticles.find(item=>item.slug===slug);
  if (!article) throw new Error(`Missing advice article ${slug}`);
  return article;
}

const quickGuides: readonly [string,Text][] = [
  ['split-system-not-cooling',['Split system not cooling','分体空调不制冷']],
  ['dripping',['Wall split dripping indoors','壁挂机室内滴水']],
  ['repair-replace',['Compare repair and replacement costs','比较维修与换新成本']],
  ['bms',['Building management alarm','楼控系统报警']],
  ['ppm',['Commercial maintenance agreement','商业维保合同']]
];

const paths: readonly {topic:AdviceCluster; lead:Text; slugs:readonly string[]}[] = [
  {topic:'installation',lead:['Compare installation and changeover options, from unit selection to access and commissioning.','从选型、现场条件和调试要求入手，了解新装、单独安装和旧机换新的区别。'],slugs:['split-system-installation-only','ducted-air-conditioning-design','repair-replace']},
  {topic:'repairs',lead:['Follow the symptoms to see what our team checks before recommending a repair.','按症状了解我们如何检查送风、排水、冷媒回路和控制，再判断需要哪种维修。'],slugs:['split-system-not-cooling','dripping','cassette-leak']},
  {topic:'maintenance',lead:['Find out what routine cleaning, seasonal servicing and ongoing commercial maintenance cover.','了解日常清洗、季节前保养，以及商业维保计划应覆盖的设备和报告。'],slugs:['split-system-service-checklist','evaporative-cooling-pre-summer-service','ppm']},
  {topic:'commercial',lead:['Compare commercial system options and see how shared VRF branches and air-side equipment serve tenant zones.','比较商用机组选型，了解商用多联机和空气侧设备如何服务各个租户分区。'],slugs:['packaged-vs-ducted-split','vrf-fault','fcu-leaking-water','ahu-airflow-troubleshooting']},
  {topic:'plant',lead:['See how chillers, pumps, drives and the BMS work together in a central plant.','了解冷水机组、水泵、变频驱动和楼宇控制如何联动，并查看常见故障与停机安排。'],slugs:['chilled-water','pump-room','bms']}
];

function photo(article: AdviceArticle, locale: Locale, eager = false) {
  const [width,height] = articleImageSizes[article.image];
  return `<img src="${img(article.image)}" alt="${value(article.alt,locale)}" width="${width}" height="${height}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
}

function labels(article: AdviceArticle, locale: Locale) {
  return `${value(adviceClusters[article.cluster],locale)} <span aria-hidden="true">·</span> ${value(adviceAudiences[article.audience],locale)}`;
}

function articleRow(article: AdviceArticle, locale: Locale) {
  const search = [article.title,article.excerpt,adviceClusters[article.cluster],adviceAudiences[article.audience],article.primaryIntent,...article.systems,...article.symptoms].flat().join(' ');
  return `<li class="insights-article-row" data-advice-row data-topic="${article.cluster}" data-audience="${article.audience}" data-search="${escape(search)}">
    <div class="insights-row-image">${photo(article,locale)}</div><div class="insights-row-copy"><p class="insights-article-label">${labels(article,locale)}</p>
    <h3>${link(article.title,articlePath(article),locale)}</h3><p class="insights-excerpt">${value(article.excerpt,locale)}</p></div>
    <div class="insights-row-meta"><span>${escape(adviceReadingTime(article,locale))} · <time datetime="${article.updatedAt}">${article.updatedAt}</time></span><span class="insights-row-arrow" aria-hidden="true">↗</span></div>
  </li>`;
}

function topicNav(locale: Locale, active?: AdviceCluster) {
  return `<nav class="insights-topic-nav" aria-label="${value(['Article topics','文章主题'],locale)}" ${active ? '' : 'data-advice-topics'}><div class="wrap"><strong>${value(['Browse by topic','按主题阅读'],locale)}</strong><ul>
    <li><a href="${route(hubPath + '#latest',locale)}" data-topic=""${active ? '' : ' aria-current="true"'}>${value(['All topics','全部'],locale)}</a></li>
    ${clusters.map(slug=>`<li><a href="${route(topicPath(slug),locale)}" data-topic="${slug}"${active===slug ? ' aria-current="page"' : ''}>${value(adviceClusters[slug],locale)}</a></li>`).join('')}
  </ul></div></nav>`;
}

function readingPaths(locale: Locale) {
  const illustration = 'home-hero-hvac';
  const [width,height] = articleImageSizes[illustration];
  return `<section class="insights-paths insights-section" id="reading-paths" data-nav-tone="light" aria-labelledby="insights-paths-title"><div class="wrap insights-paths-grid">
    <div class="insights-paths-intro"><p class="eyebrow">${value(['Browse by topic','按主题阅读'],locale)}</p><h2 class="display" id="insights-paths-title">${value(['Air conditioning installation, repairs and maintenance guides','空调安装、维修与保养专题'],locale)}</h2><p class="insights-lead">${value(['Our articles cover equipment selection, fault diagnosis, routine maintenance and HVAC system operation.','专业文章涵盖设备选型、故障诊断、日常保养和暖通系统运行，结合具体设备与现场条件说明技术判断。'],locale)}</p>
    <figure class="insights-paths-visual"><img src="${img(illustration)}" width="${width}" height="${height}" alt="${value(['Building cutaway showing a residential wall split, office ceiling cassette, chiller and water pump','展示住宅壁挂机、办公室天花卡式机、冷水机组与水泵的建筑剖面示意'],locale)}" loading="lazy" decoding="async"></figure></div>
    <ol class="insights-path-list">${paths.map(({topic,lead,slugs},index)=>`<li><span class="insights-path-number" aria-hidden="true">0${index + 1}</span><div class="insights-path-copy"><h3>${value(adviceClusters[topic],locale)}</h3><p>${value(lead,locale)}</p></div>
      <ul>${slugs.map(slug=>{const item=findArticle(slug);return `<li>${link(item.title,articlePath(item),locale)}</li>`;}).join('')}</ul>
      <a class="insights-path-arrow" href="${route(topicPath(topic),locale)}" aria-label="${value(['Browse this topic','查看专题文章'],locale)} ${value(adviceClusters[topic],locale)}">↗</a></li>`).join('')}</ol>
  </div></section>`;
}

function archive(articles: readonly AdviceArticle[], locale: Locale) {
  return `<section class="insights-archive insights-section" id="latest" data-nav-tone="light" aria-labelledby="insights-archive-title" data-advice-archive>
    <div class="wrap"><div class="insights-archive-head"><div><p class="eyebrow">${value(['Latest insights','Latest Insights · 最新资讯'],locale)}</p><h2 class="display" id="insights-archive-title">${value(['Air Conditioning & HVAC Articles','空调与暖通专业文章'],locale)}</h2></div>
    <div class="insights-archive-tools" data-advice-controls hidden><input id="advice-archive-search" type="search" aria-label="${value(['Search articles','搜索文章'],locale)}" placeholder="${value(['Search equipment, symptoms or services','搜索设备、故障或服务'],locale)}" maxlength="120">
    <select id="advice-audience" aria-label="${value(['Property type','物业类型'],locale)}"><option value="">${value(['All property types','全部物业类型'],locale)}</option>${Object.entries(adviceAudiences).map(([key,label])=>`<option value="${key}">${value(label,locale)}</option>`).join('')}</select></div></div>
    <div class="insights-archive-grid"><div class="insights-result-panel"><p class="insights-kicker">${value(['Content index','专业内容索引'],locale)}</p><p class="insights-result-count"><strong>${value(['HVAC knowledge library','专业知识库'],locale)}</strong></p><p class="insights-index-note">${value(['Explore our growing collection of installation, fault diagnosis and maintenance articles. Search by equipment or symptom, or filter by topic and property type.','持续分享设备选型、故障诊断与保养知识。可按设备、症状搜索，或使用主题和物业类型筛选。'],locale)}</p><p class="insights-results-status" role="status" aria-live="polite">${value(['Matching results:','匹配结果：'],locale)} <span data-advice-count>${articles.length}</span></p></div>
    <div><ol class="insights-article-stream">${articles.map(item=>articleRow(item,locale)).join('')}</ol>
    <div class="insights-empty" data-advice-empty hidden><p>${value(['No articles match this search. Try an equipment name or broaden your filters.','没有找到相关文章。试试输入设备名称，或放宽筛选范围。'],locale)}</p><button type="button" class="insights-pill insights-pill-dark" data-advice-clear>${value(['Clear filters','清除筛选'],locale)}</button></div>
    <div class="insights-more-wrap"><button class="insights-pill insights-more" type="button" data-advice-more hidden>${value(['Load more articles','显示更多文章'],locale)} <span aria-hidden="true">＋</span></button></div></div></div></div>
  </section>`;
}

function seriesSection(locale: Locale) {
  const residentialTitle: Text = ['From filters, coils and condensate to refrigerant and controls','从过滤网、盘管和冷凝水，到冷媒回路与控制通讯'];
  return `<section class="insights-series insights-section" id="systems" data-nav-tone="dark" aria-labelledby="insights-series-title" data-advice-series><div class="wrap insights-series-grid"><div class="insights-series-copy">
    <p class="eyebrow">${value(['System series','System Series · 系统专题'],locale)}</p><h2 class="display" id="insights-series-title">${value(['HVAC system operation and fault diagnosis','暖通系统原理与故障诊断'],locale)}</h2>
    <p class="insights-lead">${value(['See how each system works, where faults can start and what we check when problems appear.','从部件与工作原理入手，了解常见故障、我们如何检查，以及维修、保养和换新的判断依据。'],locale)}</p>
    <div class="insights-series-tabs" data-series-tabs aria-label="${value(['Choose an HVAC system','选择空调系统'],locale)}">${adviceSeries.map(series=>`<a href="${route(adviceSeriesPath(series.slug),locale)}" id="series-tab-${series.slug}" data-series-tab="${series.slug}">${value(series.title,locale)}</a>`).join('')}</div>
    ${adviceSeries.map((series,index)=>`<div class="insights-series-panel" data-series-panel="${series.slug}" id="series-panel-${series.slug}"><p class="insights-kicker">${escape(series.title[0])}</p><h3>${value(index===0 ? residentialTitle : series.heading,locale)}</h3>
    <ul>${series.bullets.map(bullet=>`<li>${value(bullet,locale)}</li>`).join('')}</ul>${link(['Read the system guide ↗','阅读系统专题 ↗'],adviceSeriesPath(series.slug),locale,'insights-text-link')}</div>`).join('')}</div>
    <div class="insights-series-stage">${adviceSeries.map(({slug,image,alt,imageSize:[width,height]},index)=>`<figure class="insights-series-image" data-series-image="${slug}"${index ? ' hidden' : ''}><img src="${img(image)}" width="${width}" height="${height}" alt="${value(alt,locale)}" loading="lazy" decoding="async"><div class="insights-stage-markers" aria-hidden="true"><span>1</span><span>2</span><span>3</span></div></figure>`).join('')}</div>
  </div></section>`;
}

function faqEntry(locale: Locale) {
  return `<section class="insights-faq-entry" data-nav-tone="light" aria-labelledby="insights-faq-title"><div class="wrap">
    <div><h2 id="insights-faq-title">${value(['Air conditioning service FAQs','空调服务常见问题'],locale)}</h2>
      <p>${value(['Find answers about our services, appointments and common equipment problems.','了解我们能提供哪些服务、怎样预约，以及常见设备问题如何处理。'],locale)}</p></div>
    ${link(['Browse FAQs ↗','浏览常见问题 ↗'],'/faq/',locale,'insights-text-link insights-link-accent')}
  </div></section>`;
}

function listSchema(articles: readonly AdviceArticle[], title: string, locale: Locale) {
  return {'@type':'CollectionPage',name:title,mainEntity:{'@type':'ItemList',itemListElement:articles.map((article,index)=>({'@type':'ListItem',position:index + 1,name:t(article.title,locale),url:route(articlePath(article),locale)}))}};
}

export function buildAdviceHub(locale: Locale): Page {
  const title = t(hubTitle,locale);
  const heading = locale === 'zh' ? chineseTitle.map(line=>`<span>${escape(line)}</span>`).join('') : escape(t(hubTitle,locale));
  const ordered = [...adviceArticles].sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt));
  const [heroWidth,heroHeight] = articleImageSizes[adviceHeroImage];
  const heroImage = `<img class="insights-hero-image" src="${img(adviceHeroImage)}" width="${heroWidth}" height="${heroHeight}" alt="" fetchpriority="high" decoding="async">`;
  const html = `<section class="insights-hero" id="top" data-nav-tone="dark" aria-labelledby="insights-title"><div class="insights-hero-media" aria-hidden="true">${heroImage}</div><div class="wrap insights-hero-grid">
    <div class="insights-hero-copy"><p class="eyebrow">${value(hubLabel,locale)}</p><h1 class="display" id="insights-title">${heading}</h1><p class="insights-lead">${value(hubDescription,locale)}</p>
    <div class="insights-actions"><a class="insights-pill insights-pill-orange" href="#latest">${value(['Browse latest articles ↓','浏览最新文章 ↓'],locale)}</a><a class="insights-pill insights-pill-outline" href="#ask-ellis">${value(['Ask us a question ↗','提交您的问题 ↗'],locale)}</a></div></div>
    <div class="insights-finder"><div class="insights-finder-heading"><span class="insights-finder-index" aria-hidden="true">01</span><div><p class="insights-kicker">${value(['Search by symptom','按症状查找'],locale)}</p><h2>${value(['Equipment and fault topics','设备与故障专题'],locale)}</h2></div></div><form data-advice-search hidden action="#latest" role="search">
      <span class="insights-search-icon" aria-hidden="true">⌕</span><input type="search" id="advice-hero-search" name="q" maxlength="120" aria-label="${value(['Search articles','搜索资讯文章'],locale)}" placeholder="${value(['e.g. water leaks, VRF alarms, pump vibration','例如 壁挂机滴水、VRF 报警、泵房振动'],locale)}"><button class="insights-pill insights-pill-orange" type="submit">${value(['Search','搜索'],locale)}</button></form>
    <ul>${quickGuides.map(([slug,label])=>`<li>${link(label,articlePath(findArticle(slug)),locale)}</li>`).join('')}</ul>
    <p class="insights-finder-note">${value(['Search by equipment name, error code or symptoms. You can also start with one of the guides above.','可输入设备名称、故障代码或您观察到的现象，也可直接阅读上面列出的专业指南。'],locale)}</p></div>
  </div></section>${topicNav(locale)}${readingPaths(locale)}${archive(ordered,locale)}${seriesSection(locale)}${faqEntry(locale)}
  <section class="insights-ask insights-section" id="ask-ellis" data-nav-tone="dark" aria-labelledby="insights-ask-title"><div class="wrap insights-ask-grid"><div>
    <p class="eyebrow">${value(['Ask Ellis','联系专业空调团队'],locale)}</p><h2 class="display" id="insights-ask-title">${value(['Questions for our HVAC team','专业空调团队答疑'],locale)}</h2>
    <p class="insights-lead">${value(['Tell our air conditioning team what equipment you have and what you’ve noticed. Include any error code if you have it.','请告诉我们设备类型、出现的现象和发生时间。如果有故障代码，也可以一并填写。'],locale)}</p></div>${form(locale,'',false,'question')}</div></section>`;
  return {path:hubPath,title,description:t(hubDescription,locale),image:adviceHeroImage,html,parent:'/',schema:listSchema(ordered,title,locale)};
}

export function buildAdviceTopics(locale: Locale): Page[] {
  return clusters.map(topic=>{
    const path = topicPath(topic);
    const articles = adviceArticles.filter(article=>article.cluster===topic);
    const questions = faqForGuide(path);
    const questionLinks = questions.length ? `<section class="insights-related-picks" aria-labelledby="topic-questions"><h3 id="topic-questions">${value(['Related FAQs','相关常见问题'],locale)}</h3>
      <ul>${questions.map(item=>`<li>${link(item.question,'/faq/#' + item.id,locale)}</li>`).join('')}</ul></section>` : '';
    const first = articles[0];
    const title = t(adviceClusters[topic],locale);
    const description = t(paths.find(path=>path.topic===topic)?.lead ?? ['Read about HVAC controls, sensor feedback and building management alarms.','查询暖通空调控制、传感器信号和楼宇管理系统报警的相关指南。'],locale);
    const html = `<section class="insights-topic-hero" data-nav-tone="dark"><div class="wrap"><nav class="breadcrumbs" aria-label="${value(['Breadcrumb','当前位置'],locale)}">${link(['Home','首页'],'/',locale)} <span aria-hidden="true">/</span> ${link(hubLabel,hubPath,locale)}</nav><h1 class="display">${escape(title)}</h1><p class="insights-lead">${escape(description)}</p></div></section>
      ${topicNav(locale,topic)}<section class="insights-archive insights-section" data-nav-tone="light" aria-labelledby="topic-articles"><div class="wrap"><h2 id="topic-articles" class="display">${value(['Articles in this topic','本专题文章'],locale)}</h2><ol class="insights-article-stream">${articles.map(item=>articleRow(item,locale)).join('')}</ol>${questionLinks}</div></section>`;
    return {path,title,description,image:first.image,html,parent:hubPath,schema:listSchema(articles,title,locale)};
  });
}
