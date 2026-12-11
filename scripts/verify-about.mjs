import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { chromium, expect } from '@playwright/test';
import { load } from 'cheerio';

const origin = process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:4179';
const reports = resolve('../reports');
const sections = ['.about-intro','.credentials','.environments','.footer-bridge'];
const removedSections = '.company-story,.expertise,.values,.facts';
const abr = 'https://abr.business.gov.au/ABN/View?id=96645821745';
// Baseline hashes of retained markup taken from dist before the company section was consolidated.
const preservedBefore = {
  "/about/": {
    ".about-intro": "36735085a84c7f44f576d0c393d4fba2604346596bdb14f7b0c7b0bada7327eb",
    ".environments": "cad44ee2a6234297f893264fa6bee9848ef84cf38aec55d9cf834468cecb270b",
    ".footer-bridge": "c31ec2993bd7e38a0b6516882d2ef79a52ade53068ea66157150427434b625a4",
    "#siteHeader": "bacbeb03f72f49e4be3402043881058f315a266bc53699cd98aef2fd762331ca",
    ".site-footer": "01f18f35680e0673b85cfce25e62de2f574f5c28cf62cc6f8d4006806fb33d7e"
  },
  "/zh/about/": {
    ".about-intro": "7280bbfd16b17be5214246fb414811149719aee67012fc1355d0817178073044",
    ".environments": "f0b434855f739d2dbca542c95a928c8d1eda242472c38d4241c539fa0e63f799",
    ".footer-bridge": "e9dcbd06bd73662255d6f9f6b462a20e18a58cee7f8a5823b1be1003b5f5d8a6",
    "#siteHeader": "56999618b10dde14690778c5ce2f7633e94ba00b236567efa33555ff65383ee0",
    ".site-footer": "551321e7fe0ef71e703a73e41599e2b6c7e5eb10df5c376f0418608c74160be2"
  }
};
const viewports = [[1440,900],[1024,768],[780,900],[390,844],[320,568]];
const savedWidths = [1440,1024,390];
const allAssets = new Set();
const destinations = new Set();
await mkdir(reports,{recursive:true});

for (const [locale,prefix] of [['en',''],['zh','/zh']]) {
  const path = prefix+'/about/';
  const response = await fetch(origin+path);
  assert.equal(response.status,200,path);
  const html = await response.text();
  const $ = load(html,{sourceCodeLocationInfo:true});
  for (const [selector,expected] of Object.entries(preservedBefore[path])) {
    const match = $(selector);
    assert.equal(match.length,1,path+' '+selector);
    const {startOffset,endOffset} = match[0].sourceCodeLocation;
    const actual = createHash('sha256').update(html.slice(startOffset,endOffset)).digest('hex');
    assert.equal(actual,expected,path+' retained '+selector);
  }
  assert.equal($('main .about-editorial h1').length,1);
  assert.equal($('main #siteHeader, main .site-footer, main footer, main iframe, main form').length,0);
  assert.equal($('html').attr('lang'),locale==='en'?'en-AU':'zh-Hans');
  assert.equal($('link[rel=canonical]').attr('href'),origin+path);
  assert.equal($('link[hreflang="en-AU"]').attr('href'),origin+'/about/');
  assert.equal($('link[hreflang="zh-Hans"]').attr('href'),origin+'/zh/about/');
  assert.equal($('#langToggle').attr('href'),locale==='en'?'/zh/about/':'/about/');
  const rendered = $('.about-editorial > section').toArray();
  assert.equal(rendered.length,sections.length);
  rendered.forEach((node,index)=>assert.ok($(node).is(sections[index]),sections[index]));
  assert.equal($('.about-editorial').find(removedSections).length,0,path);
  assert.equal($('.environment-grid > .environment').length,3);
  const credentials = $('.credentials#credentials[aria-labelledby="credentials-title"]');
  assert.equal(credentials.length,1,path);
  assert.equal(credentials.find('h2#credentials-title').text().trim(),
    locale==='en'?'Company registration & insurance':'企业登记与保险保障',path);
  const card = credentials.find('.credentials-card');
  assert.equal(card.length,1,path);
  const gridItems = card.children().toArray();
  const gridSelectors = ['.credential-identity','.credential-insurance','dl.credential-records'];
  assert.equal(gridItems.length,gridSelectors.length,path);
  gridItems.forEach((node,index)=>assert.ok($(node).is(gridSelectors[index]),path+' '+gridSelectors[index]));
  assert.match(card.find('.credential-identity h3').text(),/ELLIS SERVICES GROUP PTY\s+LTD/);
  const logo = card.find('.credential-identity img.credential-logo');
  assert.equal(logo.length,1,path);
  assert.equal(logo.attr('src'),'/assets/images/ellis-logo.webp',path);
  assert.equal(logo.attr('alt'),locale==='en'?'Ellis Services Group logo':'Ellis Services Group 标识',path);
  assert.deepEqual([logo.attr('width'),logo.attr('height')],['56','56'],path);
  assert.equal(card.find('.credential-status > span').length,2,path);
  assert.equal($('.credential-insurance').length,1,path);
  const insurance = card.children('.credential-insurance');
  assert.equal(insurance.children('small').text().trim(),locale==='en'?'Public liability insurance':'商业责任险',path);
  assert.equal(insurance.children('strong').text().trim(),locale==='en'?'A$20 million':'2,000万澳元',path);
  assert.equal(insurance.children('span').text().trim(),locale==='en'?'Cover amount':'保额',path);
  const officialLinks = card.find('a[href="'+abr+'"]');
  assert.equal(officialLinks.length,2,path);
  assert.equal(card.find('.credential-identity a[href="'+abr+'"]').length,1,path);
  assert.equal(card.find('.credential-records a[href="'+abr+'"]').text().trim(),'96 645 821 745',path);
  for (const node of officialLinks) {
    const link = $(node);
    assert.equal(link.attr('target'),'_blank',path);
    const relation = link.attr('rel')?.split(/\s+/) ?? [];
    assert.ok(relation.includes('noopener') && relation.includes('noreferrer'),path);
    assert.match(link.attr('aria-label') ?? '',locale==='en'?/new tab/i:/新标签页/,path);
  }
  assert.equal(credentials.find('.credential-summary').length,0,path);
  const recordRows = card.children('dl.credential-records').children('.credential-record');
  assert.equal(recordRows.length,6,path);
  const records = Object.fromEntries(recordRows.toArray().map(row=>[
    $(row).children('dt').text().trim(),
    $(row).children('dd').text().trim()
  ]));
  assert.equal(records[locale==='en'?'Legal entity':'注册公司名称'],'ELLIS SERVICES GROUP PTY LTD',path);
  assert.equal(records[locale==='en'?'Entity type':'实体类型'],locale==='en'?'Australian private company':'澳大利亚私人有限公司',path);
  assert.equal(records.ABN,'96 645 821 745',path);
  assert.equal(records.ACN,'645 821 745',path);
  assert.equal(records[locale==='en'?'ABN status':'ABN 状态'],locale==='en'?'Active from 11 November 2020':'自 2020 年 11 月 11 日起有效',path);
  assert.equal(records[locale==='en'?'GST status':'GST 状态'],locale==='en'?'Registered from 11 November 2020':'自 2020 年 11 月 11 日起登记',path);

  const images = $('main .about-editorial img').toArray();
  assert.equal(images.length,6,path);
  for (const node of images) {
    const image = $(node);
    assert.ok(image.attr('alt')?.trim(),path+' image alt');
    assert.ok(Number(image.attr('width'))>0 && Number(image.attr('height'))>0,path+' dimensions');
    const src = image.attr('src');
    assert.ok(src?.startsWith('/assets/images/'),path+' local image');
    allAssets.add(src);
  }
  const cta = new Set();
  for (const node of $('main .about-editorial a[href]').toArray()) {
    const destination = new URL($(node).attr('href'),origin+path);
    if (destination.origin!==origin) {
      assert.equal(destination.href,abr);
      continue;
    }
    assert.ok([prefix+'/services/',prefix+'/contact/'].includes(destination.pathname),destination.href);
    cta.add(destination.pathname);
    destinations.add(destination.href);
  }
  assert.deepEqual([...cta].sort(),[prefix+'/contact/',prefix+'/services/']);
}

assert.equal(allAssets.size,6);
for (const destination of [...destinations,...Array.from(allAssets,src=>origin+src)]) {
  const response = await fetch(destination);
  assert.equal(response.status,200,destination);
}

const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || 'msedge'});
try {
  const context = await browser.newContext({reducedMotion:'reduce'});
  await context.route('**/*',route=>new URL(route.request().url()).origin===origin
    ? route.continue() : route.fulfill({status:204}));
  const page = await context.newPage();
  const errors = [];
  const layout = [];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',message=>{if(message.type()==='error') errors.push(message.text());});
  for (const [width,height] of viewports) {
    await page.setViewportSize({width,height});
    for (const [locale,prefix] of [['en',''],['zh','/zh']]) {
      await page.goto(origin+prefix+'/about/');
      const metrics = await page.evaluate(async()=>{
        await document.fonts.ready;
        const width = document.documentElement.clientWidth;
        const intro = document.querySelector('.about-intro').getBoundingClientRect();
        const heading = document.querySelector('main h1').getBoundingClientRect();
        const boxes = [...document.querySelectorAll('.about-editorial img, .profile-card, .credentials-card, .credential-identity, .credential-insurance, .credential-records, .credential-record, .bridge-actions')];
        return {width,scrollWidth:document.documentElement.scrollWidth,introHeight:Math.round(intro.height),
          headingTop:heading.top,headingBottom:heading.bottom,outside:boxes.filter(node=>{
            const box=node.getBoundingClientRect();
            return box.width===0 || box.left < -1 || box.right > width+1;
          }).map(node=>node.className||node.tagName)};
      });
      assert.equal(metrics.scrollWidth,metrics.width,locale+' '+width);
      assert.deepEqual(metrics.outside,[],locale+' '+width);
      assert.ok(metrics.headingTop>0 && metrics.headingBottom<height,locale+' '+width+' heading visible');
      if (width===1440) assert.ok(metrics.introHeight<height,locale+' intro should not fill the entire first viewport');
      layout.push({locale,width,height,introHeight:metrics.introHeight});
      const referenceWidth = locale==='zh' && width===780;
      if (!savedWidths.includes(width) && !referenceWidth) continue;

      await page.locator('.about-editorial img').evaluateAll(images=>Promise.all(images.map(image=>{
        image.loading='eager';
        return image.decode();
      })));
      const correctDimensions = await page.locator('.about-editorial img').evaluateAll(images=>images.every(image=>{
        const width = Number(image.getAttribute('width'));
        const height = Number(image.getAttribute('height'));
        if (image.classList.contains('credential-logo')) {
          return image.naturalWidth>=width && image.naturalHeight>=height && image.naturalWidth===image.naturalHeight;
        }
        return image.naturalWidth===width && image.naturalHeight===height;
      }));
      assert.ok(correctDimensions,locale+' '+width+' image dimensions');
      if (referenceWidth) {
        await page.screenshot({path:resolve(reports,'about-compact-zh-780-full.png'),fullPage:true});
        continue;
      }
      const axe = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
      assert.deepEqual(axe.violations.map(v=>({id:v.id,targets:v.nodes.map(node=>node.target)})),[],locale+' '+width);
      await page.screenshot({path:resolve(reports,`about-compact-${locale}-${width}.png`)});
      if (locale==='zh' && (width===1440 || width===390)) {
        await page.screenshot({path:resolve(reports,`about-compact-${locale}-${width}-full.png`),fullPage:true});
      }
    }
  }

  for (const prefix of ['', '/zh']) {
    await page.setViewportSize({width:1440,height:768});
    await page.goto(origin+prefix+'/about/');
    await expect(page.locator('#siteHeader')).toHaveClass(/nav-light/);
    await page.locator('.footer-bridge').evaluate(section=>section.scrollIntoView({block:'start',behavior:'instant'}));
    await expect(page.locator('#siteHeader')).not.toHaveClass(/nav-light/);
    const paths = await page.locator('.about-editorial a[href]').evaluateAll(links=>links.map(link=>link.href));
    await page.locator('main').focus();
    for (const href of paths) {
      await page.keyboard.press('Tab');
      const state = await page.evaluate(()=>{
        const link = document.activeElement;
        const style = getComputedStyle(link);
        return {href:link.getAttribute('href'),resolved:link.href,
          focusVisible:style.outlineStyle!=='none'&&parseFloat(style.outlineWidth)>0};
      });
      assert.equal(state.resolved,href,prefix);
      assert.ok(state.focusVisible,state.href);
    }
    await page.locator('#langToggle').click();
    await expect(page).toHaveURL(origin+(prefix?'/about/':'/zh/about/'));
  }

  const animated = await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'no-preference'});
  animated.on('pageerror',error=>errors.push(error.message));
  animated.on('console',message=>{if(message.type()==='error') errors.push(message.text());});
  await animated.goto(origin+'/zh/about/');
  await expect(animated.locator('.profile-card')).toBeVisible();
  for (const selector of ['.credentials-card','.environments','.footer-bridge']) {
    await animated.locator(selector).evaluate(section=>section.scrollIntoView({block:'center',behavior:'instant'}));
    await expect(animated.locator(selector)).toBeInViewport();
  }
  await page.goto(origin+'/en/about/');
  await expect(page).toHaveURL(origin+'/about/');

  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({layout,assets:allAssets.size,internalDestinations:destinations.size,
    retainedSectionsAndSharedHeaderFooter:'identical SHA-256',keyboard:'pass',navTone:'pass',accessibility:'pass',
    motionModes:['normal','reduced'],browserErrors:errors},null,2));
} finally {
  await browser.close();
}
