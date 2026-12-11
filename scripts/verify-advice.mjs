import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { load } from 'cheerio';
import { adviceArticleAliases, adviceArticles, adviceClusters, articlePath } from '../src/advice-data.ts';
import { adviceSeries, adviceSeriesPath } from '../src/advice-detail.ts';
import { faqForGuide, faqItems } from '../src/faq-data.ts';

const origin = process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:4179';
const report = resolve('../reports');
await mkdir(report,{recursive:true});
const advicePaths = ['/advice/',...adviceArticles.map(articlePath),...Object.keys(adviceClusters).map(topic=>`/advice/topics/${topic}/`),...adviceSeries.map(series=>adviceSeriesPath(series.slug))];
const summary = {pages:advicePaths.length * 2,articles:adviceArticles.length * 2,viewports:[],accessibility:{}};
const titleKey = title=>title.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const packagedGuide = '/advice/packaged-vs-ducted-split/';
const heroAsset = '/assets/images/advice-professional-hero.webp';
const heroDimensions = [1672,941];
assert.equal((await fetch(origin + heroAsset,{method:'HEAD'})).status,200,heroAsset);

for (const prefix of ['', '/zh']) {
  const localeIndex = prefix ? 1 : 0;
  const questionTitles = new Set(faqItems.map(item=>titleKey(item.question[localeIndex])));
  const reply = await fetch(origin + prefix + '/feed.xml');
  assert.equal(reply.status,200);
  const feed = load(await reply.text(),{xml:true});
  assert.equal(feed('item').length,adviceArticles.length,prefix + ' RSS count');
  await Promise.all(advicePaths.map(async path=>{
    const url = origin + prefix + path;
    const response = await fetch(url);
    assert.equal(response.status,200,url);
    const $ = load(await response.text());
    assert.equal($('main h1').length,1,url);
    assert.equal($('link[rel=canonical]').attr('href'),url);
    assert.equal($('link[hreflang="zh-Hans"]').attr('href'),origin + '/zh' + path);
    assert.equal($('link[hreflang="en-AU"]').attr('href'),origin + path);
    assert.equal($('main iframe, main .map-shell, main .office-map, main a[href^="https://www.google.com/maps"], main a[href="#"]').length,0,url);
    assert.equal($('main img[src]:not([width][height][alt])').length,0,url);
    const graph = JSON.parse($('script[type="application/ld+json"]').text())['@graph'];
    assert.ok(graph.some(section=>section['@type']==='BreadcrumbList'),url);
    const article = adviceArticles.find(item=>articlePath(item)===path);
    if (article) {
      const structured = graph.find(section=>section['@type']==='Article');
      assert.equal(structured.dateModified,article.updatedAt,url);
      assert.ok(!questionTitles.has(titleKey($('main h1').text())),url + ' matches an FAQ title');
      assert.ok($(`main a[href="${prefix}/services/${article.owner}/"]`).length,url);
      assert.ok($(`main a[href="${prefix}/faq/"]`).length,url);
      assert.equal($('.advice-detail-copy details').length,0,url);
      assert.ok(faqForGuide(path).length,url + ' related FAQ required');
      for (const item of faqForGuide(path)) assert.equal($(`#article-questions a[href="${prefix}/faq/#${item.id}"]`).length,1,url);
      assert.equal($('#article-references,#series-references,.advice-detail-references').length,0,url + ' no public technical references');
      assert.ok($(`main a[href^="${prefix}/service-areas/"]`).length,url);
    } else assert.ok(graph.some(section=>section['@type']==='CollectionPage'),url);
    if (path==='/advice/') {
      const heroMedia = $('.insights-hero-media');
      const heroImage = heroMedia.find('img');
      assert.equal(heroImage.length,1,url);
      assert.ok(heroImage.is('.insights-hero-image'),url);
      assert.equal(heroImage.attr('src'),heroAsset,url);
      assert.deepEqual([heroImage.attr('width'),heroImage.attr('height')].map(Number),heroDimensions,url);
      const preload = $('link[rel="preload"][as="image"]');
      assert.equal(preload.length,1,url);
      assert.equal(preload.attr('href'),heroAsset,url);
      assert.equal($('main details').not('#enquiryForm details').length,0,url);
      assert.equal($('#enquiryForm .contact-options').length,1,url);
      assert.equal($(`.insights-faq-entry a[href="${prefix}/faq/"]`).length,1,url);
      assert.equal($(`main #reading-paths a[href="${prefix + packagedGuide}"]`).length,1,url);
      const featuredPicks = $('.insights-feature .insights-related-picks a');
      for (const anchor of featuredPicks) {
        const guide = adviceArticles.find(article=>prefix + articlePath(article)===$(anchor).attr('href'));
        assert.equal($(anchor).text(),guide.title[localeIndex],url + ' featured link uses the article title');
      }
    }
  }));
}

const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || 'msedge'});
try {
  const context = await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror',error=>errors.push(error.message));
  await page.route('**/*',request=>new URL(request.request().url()).origin === origin
    ? request.continue() : request.fulfill({status:200,contentType:'text/html',body:'<!doctype html><title>External frame</title>'}));

  for (const [width,height] of [[320,640],[375,812],[390,844],[430,926],[768,1024],[1024,900],[1440,900]]) {
    await page.setViewportSize({width,height});
    for (const prefix of ['', '/zh']) {
      const url = `${origin}${prefix}/advice/`;
      await page.goto(url);
      const heroArt = await page.locator('.insights-hero-image').evaluate(async image=>{
        await image.decode();
        const style = getComputedStyle(image);
        return {dimensions:[image.naturalWidth,image.naturalHeight],clip:style.clipPath,fit:style.objectFit};
      });
      assert.deepEqual(heroArt,{dimensions:heroDimensions,clip:'none',fit:'cover'},url);
      const coverage = await page.locator('.insights-hero').evaluate(hero=>({
        height:hero.offsetHeight,documentWidth:document.documentElement.scrollWidth
      }));
      assert.equal(coverage.documentWidth,width,url + ' width');
      assert.equal(await page.locator('[data-advice-row]:visible').count(),7);
      if (width===1440) assert.ok(coverage.height >= 650 && coverage.height <= 790,`${url} hero height ${coverage.height}`);
      if (width===1440 || width===390) {
        const axe = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
        summary.accessibility[width+prefix] = axe.violations.map(violation=>({id:violation.id,nodes:violation.nodes.map(node=>node.target)}));
      }
      if (prefix) await page.screenshot({path:resolve(report,`advice-hub-${width}-zh.png`)});
    }
    summary.viewports.push(width);
  }

  for (const prefix of ['', '/zh']) {
    const hub = origin + prefix + '/advice/';
    await page.goto(hub);
    assert.equal(await page.locator(`[data-advice-row]:visible a[href="${prefix + packagedGuide}"]`).count(),1);
    await page.locator('[data-advice-more]').click();
    assert.equal(await page.locator('[data-advice-row]:visible').count(),14);
    await page.locator('[data-advice-topics] a[data-topic="repairs"]').click();
    await page.locator('#advice-audience').selectOption('residential');
    const matches = adviceArticles.filter(article=>article.cluster==='repairs' && article.audience==='residential');
    assert.equal(await page.locator('[data-advice-row]:visible').count(),matches.length);
    assert.equal(await page.locator('[data-advice-count]').textContent(),String(matches.length));
    if (prefix) await page.screenshot({path:resolve(report,'advice-archive-filter-zh.png')});
    await page.locator('#advice-archive-search').fill('zx12noarticles');
    assert.equal(await page.locator('[data-advice-empty]').isVisible(),true);
    await page.locator('[data-advice-clear]').click();
    assert.equal(await page.locator('[data-advice-count]').textContent(),String(adviceArticles.length));
    await page.locator('#advice-hero-search').fill(prefix ? 'VRF 报警' : 'VRF alarm');
    await page.locator('[data-advice-search] button').click();
    assert.equal(new URL(page.url()).hash,'#latest');
    assert.equal(await page.locator(`[data-advice-row]:visible a[href="${prefix}/advice/vrf-fault/"]`).count(),1);

    const series = page.getByRole('tab');
    await series.first().focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await series.nth(1).getAttribute('aria-selected'),'true');
    assert.equal(await page.getByRole('tabpanel').count(),1);
    assert.equal(await page.locator('[data-series-image]:visible').count(),1);
    assert.equal(await page.locator('[data-series-image]:visible').getAttribute('data-series-image'),'commercial-airside');
    const ask = page.locator('#ask-ellis [data-question-enquiry]');
    assert.equal(await ask.count(),1);
    for (const field of ['name','phone','email','details']) assert.ok(await ask.locator(`[name="${field}"][required]`).count(),field);

    const path = `${prefix}/advice/dripping/`;
    await page.goto(origin + path);
    await page.screenshot({path:resolve(report,`advice-dripping-${prefix ? 'zh' : 'en'}.png`)});
    await page.locator(`main a[href^="${prefix}/contact/?article=dripping"]`).first().click();
    await page.locator('#article').waitFor({state:'visible'});
    assert.equal(await page.locator('#article').inputValue(),adviceArticles.find(item=>item.slug==='dripping').title[prefix ? 1 : 0]);
    assert.ok(await page.locator('#details').inputValue());
    assert.equal(await page.locator('#article').isEditable(),true);
    await page.goto(origin + path);
    await page.locator(`main a[href="${prefix}/services/repairs/"]`).first().click();
    await page.locator(`.owner-reading a[href="${path}"]`).click();
    await page.waitForURL(origin + path);
    await page.goto(origin + prefix + '/faq/');
    assert.ok(await page.locator(`.faq-guide[href="${path}"]`).count());
    await page.goto(origin + prefix + packagedGuide);
    assert.equal(await page.locator('#article-questions a[href$="#rooftop-packaged-unit"]').count(),1);
    if (prefix) {
      await page.screenshot({path:resolve(report,'advice-packaged-vs-ducted-split-zh-1440.png')});
      await page.setViewportSize({width:390,height:844});
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390);
      await page.screenshot({path:resolve(report,'advice-packaged-vs-ducted-split-zh-390.png')});
    }
  }

  await page.goto(origin + '/en/advice/');
  await page.waitForURL(origin + '/advice/');
  for (const [legacy,slug] of Object.entries(adviceArticleAliases)) {
    await page.goto(`${origin}/zh/advice/${legacy}/`);
    await page.waitForURL(`${origin}/zh/advice/${slug}/`);
  }
  assert.deepEqual(errors,[]);
  for (const [viewport,violations] of Object.entries(summary.accessibility)) assert.deepEqual(violations,[],viewport);
  console.log(JSON.stringify(summary,null,2));
} finally { await browser.close(); }
