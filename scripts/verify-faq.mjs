import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { chromium, expect } from '@playwright/test';
import { load } from 'cheerio';
import { ownerPath } from '../src/content.ts';
import { faqItems } from '../src/faq-data.ts';
import { equipmentDetailPath, equipmentServiceSlugs } from '../src/service-destinations.ts';

const origin = process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:4179';
const destinations = new Set();
const guideBacklinks = new Map();
const countAll = String(faqItems.length);
const heroAsset = '/assets/images/faq-service-hero.webp';
const heroDimensions = [1672,941];
const categoryCounts = [['installation',8],['repairs',9],['water',6],['maintenance',6],['commercial',6],['plant',7]];
const report = resolve('../reports');
const viewports = [[320,640],[375,812],[390,844],[430,926],[768,1024],[1024,900],[1440,900],[1646,900]];
let links = 0;
await mkdir(report,{recursive:true});
assert.equal((await fetch(origin + heroAsset,{method:'HEAD'})).status,200,heroAsset);

for (const [locale,prefix] of [[0,''],[1,'/zh']]) {
  const url = origin + prefix + '/faq/';
  const response = await fetch(url);
  assert.equal(response.status,200,url);
  const $ = load(await response.text());
  assert.equal($('main h1').length,1,url);
  assert.equal($('link[rel=canonical]').attr('href'),url);
  assert.equal($('link[hreflang="en-AU"]').attr('href'),origin + '/faq/');
  assert.equal($('link[hreflang="zh-Hans"]').attr('href'),origin + '/zh/faq/');
  assert.equal($('main iframe, main a[href*="google.com/maps"]').length,0);
  assert.equal($('main img:not([width][height][alt])').length,0);
  const heroMedia = $('.faq-hero-media');
  const heroImage = heroMedia.find('img');
  assert.equal(heroImage.length,1,url);
  assert.ok(heroImage.is('.faq-hero-image'),url);
  assert.equal(heroImage.attr('src'),heroAsset,url);
  assert.deepEqual([heroImage.attr('width'),heroImage.attr('height')].map(Number),heroDimensions,url);
  assert.equal(heroMedia.find('source').length,0,url);
  const preload = $('link[rel="preload"][as="image"]');
  assert.equal(preload.length,1,url);
  assert.equal(preload.attr('href'),heroAsset,url);
  assert.equal(preload.attr('media'),undefined,url);
  assert.equal($('[data-faq-group]').length,6);
  const graph = JSON.parse($('script[type="application/ld+json"]').text())['@graph'];
  const schema = graph.find(section=>section['@type']==='CollectionPage');
  assert.ok(graph.some(section=>section['@type']==='BreadcrumbList'));
  assert.ok(schema);
  const questions = graph.filter(section=>section['@type']==='Question');
  assert.equal(questions.length,faqItems.length);
  const byQuestion = new Map(questions.map(question=>[question.name,question.acceptedAnswer.text]));
  assert.equal(byQuestion.size,faqItems.length);
  assert.equal($('details[data-faq-item]').length,faqItems.length);
  for (const item of faqItems) {
    const node = $(`details#${item.id}`);
    assert.equal(node.length,1,item.id);
    const title = node.find('summary > span').eq(1).text();
    assert.equal(title,item.question[locale]);
    const answer = node.find('.faq-answer > p').text();
    assert.equal(answer,item.answer[locale]);
    assert.equal(byQuestion.get(title),answer);
    const nextSteps = node.find('.faq-answer a').map((_,anchor)=>$(anchor).attr('href')).get();
    const servicePath = item.system && equipmentServiceSlugs[item.system] ? equipmentDetailPath(item.system) : ownerPath(item.owner);
    assert.deepEqual(nextSteps,[prefix + item.guide,prefix + servicePath]);
    nextSteps.forEach(path=>destinations.add(path));
    const guide = new URL(nextSteps[0],origin);
    const target = guide.pathname;
    if (!guideBacklinks.has(target)) guideBacklinks.set(target,[]);
    guideBacklinks.get(target).push({hash:guide.hash,href:`${prefix}/faq/#${item.id}`});
    links += nextSteps.length;
  }
}

await Promise.all([...destinations].map(async path=>{
  const response = await fetch(origin + path,{method:'HEAD'});
  assert.equal(response.status,200,path);
}));
await Promise.all([...guideBacklinks].map(async ([path,expected])=>{
  const response = await fetch(origin + path);
  assert.equal(response.status,200,path);
  const $ = load(await response.text());
  for (const {hash,href} of expected) {
    if (hash) assert.equal($(hash).length,1,path + hash);
    assert.equal($(`main a[href="${href}"]`).length,1,path + ' → ' + href);
  }
}));

if (process.argv.includes('--static')) {
  console.log(`FAQ static verification passed: ${faqItems.length} questions per language and ${links} related links.`);
  process.exit(0);
}

const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || 'msedge'});
try {
  const context = await browser.newContext({reducedMotion:'reduce'});
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',message=>{if(message.type()==='error') errors.push(message.text());});
  await page.route('**/*',route=>new URL(route.request().url()).origin===origin
    ? route.continue() : route.fulfill({status:200,contentType:'text/html',body:'<!doctype html><title>External frame</title>'}));

  for (const [width,height] of viewports) {
    await page.setViewportSize({width,height});
    for (const prefix of ['', '/zh']) {
      await page.goto(origin + prefix + '/faq/');
      const heroArt = await page.locator('.faq-hero-image').evaluate(async image=>{
        await image.decode();
        const style = getComputedStyle(image);
        return {dimensions:[image.naturalWidth,image.naturalHeight],clip:style.clipPath,fit:style.objectFit,src:image.currentSrc};
      });
      const heroUrl = origin + prefix + '/faq/';
      assert.deepEqual(heroArt,{dimensions:heroDimensions,clip:'none',fit:'cover',src:origin + heroAsset},heroUrl);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
      await expect(page.locator('[data-faq-count]')).toHaveText(countAll);
      for (const [category,total] of categoryCounts) {
        await expect(page.locator(`[data-faq-group="${category}"] [data-faq-item]:visible`)).toHaveCount(Math.min(6,total));
      }
      if (width===1646) {
        const heading = await page.locator('#faq-library-title').evaluate(node=>({height:node.offsetHeight,line:parseFloat(getComputedStyle(node).lineHeight)}));
        assert.ok(heading.height<=heading.line+1,prefix + ' desktop FAQ library title fits on one line');
      }
      for (const selector of ['.faq-search-hero button','.faq-most-list a','.faq-search-side button','.faq-enquiry-link']) {
        const bounds = await page.locator(selector).first().boundingBox();
        assert.ok(bounds && bounds.x>=0 && bounds.x+bounds.width<=width+1,`${prefix} ${width} ${selector}`);
      }
      if (![390,1440,1646].includes(width)) continue;
      const axe = await new AxeBuilder({page}).include('main').withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
      assert.deepEqual(axe.violations.map(({id,nodes})=>[id,nodes.map(({target})=>target)]),[],`${prefix} ${width}`);
      if (prefix && width!==1646) await page.screenshot({path:resolve(report,`faq-hero-zh-${width}.png`)});
      await page.locator('#faq-library').evaluate(node=>node.scrollIntoView({block:'start',behavior:'instant'}));
      await page.locator('.faq-banner-installation img').evaluate(img=>img.decode());
      await expect(page.locator('#siteHeader')).toHaveClass(/nav-light/);
      await expect(page.locator('.nav-shell')).toHaveCSS('color','rgb(16, 33, 42)');
      if (width===390) {
        const menu = page.locator('#menuToggle');
        await menu.press('Enter');
        await expect(menu).toHaveAttribute('aria-expanded','true');
        await page.keyboard.press('Escape');
        await expect(menu).toHaveAttribute('aria-expanded','false');
        await menu.blur();
      }
      await page.screenshot({path:resolve(report,`faq-compact-${prefix ? 'zh' : 'en'}-${width}.png`)});
      if (width===390 && prefix) {
        const toggle = page.locator('[data-faq-group="repairs"] [data-faq-more]');
        await expect(toggle).toBeVisible();
        await toggle.evaluate(node=>node.scrollIntoView({block:'center',behavior:'instant'}));
        await page.locator('.faq-banner-water img').evaluate(img=>img.decode());
        await page.screenshot({path:resolve(report,'faq-more-zh-390.png')});
      }
    }
  }
  for (const prefix of ['', '/zh']) {
    const url = origin + prefix + '/faq/';
    await page.goto(url);
    const installation = page.locator('[data-faq-group="installation"]');
    const installationMore = installation.locator('[data-faq-more]');
    const portable = installation.locator('#floor-console-vs-portable');
    await expect(installation.locator('[data-faq-item]:visible')).toHaveCount(6);
    await expect(portable).toBeHidden();
    await expect(installationMore).toHaveText(prefix ? '展开其余 2 条' : 'Show 2 more');
    await installationMore.click();
    await expect(installation.locator('[data-faq-item]:visible')).toHaveCount(8);
    await expect(portable).toBeVisible();
    await installationMore.click();
    await expect(portable).toBeHidden();
    const repairs = page.locator('[data-faq-group="repairs"]');
    const showMore = repairs.locator('[data-faq-more]');
    const additional = repairs.locator('#repair-or-replace');
    await expect(repairs.locator('[data-faq-item]:visible')).toHaveCount(6);
    await expect(repairs.locator('[data-faq-item]')).toHaveCount(9);
    await expect(additional).toBeHidden();
    await expect(showMore).toHaveText(prefix ? '展开其余 3 条' : 'Show 3 more');
    await showMore.press('Enter');
    await expect(showMore).toHaveAttribute('aria-expanded','true');
    await expect(additional.locator('summary')).toBeFocused();
    await expect(repairs.locator('[data-faq-item]:visible')).toHaveCount(9);
    await showMore.click();
    await expect(showMore).toHaveAttribute('aria-expanded','false');
    await expect(additional).toBeHidden();
    await expect(page.locator('[data-faq-count]')).toHaveText(countAll);
    await expect(page.locator('[data-faq-group="maintenance"] [data-faq-more]')).toBeHidden();
    await page.locator('.faq-most-list a[href="#repair-or-replace"]').click();
    await expect(additional).toBeVisible();
    await expect(additional).toHaveAttribute('open','');
    await expect(showMore).toHaveAttribute('aria-expanded','true');
    await page.goto('about:blank');
    await page.goto(url + '#repair-or-replace');
    await expect(additional).toHaveAttribute('open','');
    await additional.locator('summary').press('Enter');
    await expect(additional).not.toHaveAttribute('open','');
    await expect(additional).toBeVisible();
    await showMore.click();
    await expect(additional).toBeHidden();
    const search = page.locator('.faq-search-side input');
    await search.fill('repair or replace');
    await expect(additional).toBeVisible();
    await expect(showMore).toBeHidden();
    await search.fill(prefix ? '冷媒管道' : 'refrigerant line');
    await expect(page.locator('#refrigerant-leak-diagnosis')).toBeVisible();
    await search.fill(prefix ? '电控板' : 'control board');
    await expect(page.locator('#controller-error-code')).toBeVisible();
    await expect(page.locator('#control-board-replacement')).toBeVisible();
    await search.fill(prefix ? '不开机' : 'not starting');
    await expect(page.locator('#system-not-starting')).toBeVisible();
    await search.fill(prefix ? '风机盘管保养' : 'FCU servicing');
    await expect(page.locator('#fcu-maintenance-scope')).toBeVisible();
    await search.fill(prefix ? '移动空调' : 'portable air conditioner');
    await expect(portable).toBeVisible();
    await page.locator('[data-faq-clear]').click();
    for (const [category,count] of categoryCounts) {
      await page.locator(`[data-faq-category="${category}"]`).click();
      await expect(page.locator('[data-faq-count]')).toHaveText(String(count));
      assert.equal(await page.locator('[data-faq-group]:visible').count(),1);
    }
    await page.locator('[data-faq-clear]').click();
    for (const audience of ['homeowner','property','business','facility']) {
      await page.locator(`[data-faq-audience="${audience}"]`).click();
      const count = faqItems.filter(item=>item.audiences.includes(audience)).length;
      await expect(page.locator('[data-faq-count]')).toHaveText(String(count));
    }
    await page.locator('[data-faq-clear]').click();
    const query = page.locator('.faq-search-hero input');
    await query.fill('zxq-no-faq-found');
    await query.press('Enter');
    await expect(page.locator('[data-faq-empty]')).toBeVisible();
    await page.locator('[data-faq-clear]').click();
    await page.locator('.faq-hot-searches a[data-faq-query="BMS"]').click();
    await expect(page.locator('#bms-alarm-controller-failed')).toBeVisible();
    await expect(page.locator('#what-is-back-to-back-installation')).toBeHidden();
    await page.goBack();
    await expect(page.locator('[data-faq-count]')).toHaveText(countAll);
    for (const id of ['wall-split-leaking-water','does-it-need-regas']) {
      const summary = page.locator(`#${id} summary`);
      await summary.focus();
      await summary.press('Enter');
      await expect(page.locator(`#${id}`)).toHaveAttribute('open','');
      await expect(page).toHaveURL(url + '#' + id);
    }
    await expect(page.locator('#wall-split-leaking-water')).toHaveAttribute('open','');
    await page.goBack();
    await page.waitForURL(url + '#wall-split-leaking-water');
    await expect(page.locator('#wall-split-leaking-water')).toHaveAttribute('open','');
    await expect(page.locator('#does-it-need-regas')).not.toHaveAttribute('open','');
    await page.goForward();
    await page.waitForURL(url + '#does-it-need-regas');
    await expect(page.locator('#does-it-need-regas')).toHaveAttribute('open','');
    await page.locator('.faq-most-list a[href="#wall-split-leaking-water"]').click();
    await expect(page.locator('#wall-split-leaking-water')).toHaveAttribute('open','');
    const contact = page.locator('[data-faq-contact]');
    await contact.click();
    const contactUrl = new URL(page.url());
    assert.equal(contactUrl.searchParams.get('source'),'faq');
    assert.equal(contactUrl.searchParams.get('question'),'wall-split-leaking-water');
    await expect(page.locator('#details')).toBeEditable();
    const question = faqItems.find(item=>item.id==='wall-split-leaking-water');
    await expect(page.locator('#details')).toHaveValue(question.question[prefix ? 1 : 0]);
    await page.goto(origin + prefix + '/services/maintenance/');
    await expect(page.locator(`main a[href^="${prefix}/faq/#"]`).first()).toHaveCount(1);
    for (const [id,guide] of [
      ['control-board-replacement','/advice/control-board-replacement-checks/'],
      ['floor-console-vs-portable','/advice/systems/split-systems/#section-5'],
      ['rooftop-packaged-unit','/advice/packaged-vs-ducted-split/']
    ]) {
      await page.goto(url + '#' + id);
      await page.locator(`#${id} .faq-guide`).click();
      await page.waitForURL(origin + prefix + guide);
      await page.locator(`#article-questions a[href="${prefix}/faq/#${id}"]`).click();
      await expect(page.locator(`#${id}`)).toHaveAttribute('open','');
    }
    await page.goto(url);
    const intentLinks = page.locator('.faq-intent-card a');
    for (const [index,id] of [[0,'vrf-vs-vrv'],[1,'running-not-cooling'],[2,'commercial-maintenance-agreement']]) {
      await intentLinks.nth(index).click();
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
  }

  await page.goto(origin + '/zh/faq/?category=water&q=%E6%BB%B4%E6%B0%B4#wall-split-leaking-water');
  await expect(page.locator('#wall-split-leaking-water')).toHaveAttribute('open','');
  await page.locator('#langToggle').click();
  assert.equal(new URL(page.url()).pathname,'/faq/');
  assert.equal(new URL(page.url()).searchParams.get('category'),'water');
  assert.equal(new URL(page.url()).searchParams.get('q'),'滴水');
  await expect(page.locator('#wall-split-leaking-water')).toHaveAttribute('open','');
  await page.goto(origin + '/en/faq/?category=plant&q=BMS#bms-alarm-controller-failed');
  await page.waitForURL(origin + '/faq/?category=plant&q=BMS#bms-alarm-controller-failed');
  await expect(page.locator('#bms-alarm-controller-failed')).toHaveAttribute('open','');
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({questions:faqItems.length,locales:2,validatedAnswerLinks:links,verifiedGuideBacklinks:links/2,uniqueDestinations:destinations.size,viewports:viewports.map(([width])=>width),categoryDisclosure:'pass',accessibility:'pass',browserErrors:errors},null,2));
} finally {
  await browser.close();
}
