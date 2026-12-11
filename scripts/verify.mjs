import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { load } from 'cheerio';
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { adviceArticles, adviceClusters } from '../src/advice-data.ts';
import { adviceSeries } from '../src/advice-detail.ts';
import { independentEquipment } from '../src/equipment-detail-data.ts';

const origin = process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:4179';
const report = resolve('../reports');
await mkdir(report,{recursive:true});
const request = async path=>{
  const response = await fetch(new URL(path,origin));
  assert.equal(response.status,200,path);
  return response.text();
};
const internalCopy = /测试用|仅供测试|测试站|演示版|演示站|预览站|(?:尚未|待|准备|即将|正式)上线|上线前|正式品牌授权或合作关系以单独说明为准|\b(?:demo|test|staging|preview) (?:website|site|version|page)\b|\b(?:for testing only|not yet live|coming soon|pre[- ]launch|before (?:the )?(?:official )?launch|we state any official brand affiliation separately)\b/i;
function checkPublicCopy(path,copy) {
  assert.doesNotMatch(copy,internalCopy,path + ' contains customer-facing development or placeholder copy');
}

function checkPageCopy(path,$) {
  const body = $('body').clone();
  body.find('script,style').remove();
  checkPublicCopy(path,$('title').text() + '\n' + body.text());
  $('meta[content], [alt], [aria-label], [title], [placeholder]').each((_i,element)=>{
    const node = $(element);
    for (const attr of ['content','alt','aria-label','title','placeholder']) {
      const copy = node.attr(attr);
      if (copy) checkPublicCopy(path,copy);
    }
  });
  $('script[type="application/ld+json"]').each((_i,element)=>{
    checkPublicCopy(path,$(element).text());
  });
}

const sitemap = await request('/sitemap.xml');
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match=>new URL(match[1]).pathname);
const documents = new Map();
assert.equal(paths.length,62 + 2 * (adviceArticles.length - 10 + Object.keys(adviceClusters).length + adviceSeries.length + independentEquipment.length));
await Promise.all(paths.map(async path=>documents.set(path,load(await request(path)))));
const assets = new Set();
let links = 0;
for (const [path,$] of documents) {
  checkPageCopy(path,$);
  assert.equal($('main h1').length,1,path);
  assert.equal($('html').attr('lang'),path.startsWith('/zh/') ? 'zh-Hans' : 'en-AU');
  assert.equal($('link[rel=canonical]').attr('href'),origin + path);
  assert.equal($('link[hreflang]').length,3);
  assert.equal($('main .lang-en, main .lang-zh').length,0);
  $('script[type="application/ld+json"]').each((_i,el)=>JSON.parse($(el).text()));
  for (const el of $('a[href],img[src],link[rel=stylesheet],script[src]').toArray()) {
    const href = $(el).attr('href') || $(el).attr('src');
    const url = new URL(href,origin + path);
    if (url.origin !== origin) continue;
    links++;
    if ($(el).is('img')) assert.ok($(el).attr('alt') !== undefined,href);
    if (url.pathname.startsWith('/assets/')) assets.add(url.pathname);
    else {
      const target = documents.get(url.pathname);
      assert.ok(target,path + ' → ' + href);
      if (url.hash) assert.ok(target(url.hash).length,path + ' → ' + href);
    }
  }
  $('main picture source[srcset]').each((_i,source)=>{
    const urls = $(source).attr('srcset').split(',').map(entry=>entry.trim().split(/\s+/)[0]);
    for (const url of urls) if (url.startsWith('/assets/')) assets.add(url);
  });
}
await Promise.all([...assets].map(async path=>assert.equal((await fetch(origin + path,{method:'HEAD'})).status,200,path)));
for (const path of ['/feed.xml','/zh/feed.xml','/llms.txt']) checkPublicCopy(path,await request(path));
await request('/robots.txt');
for (const path of ['/bad-route/','/zh/bad-route/']) {
  const response = await fetch(origin + path);
  assert.equal(response.status,404,path);
  checkPageCopy(path,load(await response.text()));
}

if (process.argv.includes('--static')) {
  console.log(`Static verification passed: ${documents.size} pages, ${links} internal links and ${assets.size} assets.`);
  process.exit(0);
}

const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || 'msedge',headless:true});
const context = await browser.newContext({viewport:{width:1440,height:900}});
const page = await context.newPage();
const browserIssues = [];
const externalRequests = [];
await page.route('**/*',async intercepted=>{
  const url = new URL(intercepted.request().url());
  if (url.origin === origin) await intercepted.continue();
  else if (url.origin === 'https://www.google.com' && url.pathname === '/maps/embed') {
    // Keep layout and interaction checks deterministic. The live frame is checked separately.
    await intercepted.fulfill({contentType:'text/html',body:'<!doctype html><title>Google Maps fixture</title>'});
  } else {
    externalRequests.push(url.href);
    await intercepted.abort();
  }
});
page.on('pageerror',error=>browserIssues.push(error.message));
page.on('response',response=>{
  if (response.status() >= 400 && !response.url().endsWith('favicon.ico')) browserIssues.push(response.status() + ' ' + response.url());
});

const sceneNames = ['residential','commercial','industrial'];
const verifySceneBackgrounds = async mode=>{
  assert.equal(await page.locator('.pin-spacer').count(),0,mode + ' foreground should not be pinned');
  for (const name of sceneNames) {
    const scene = page.locator('#home-' + name);
    const [first,second] = await scene.evaluate(async section=>{
      const photo = section.querySelector('.scene-photo');
      const foreground = section.querySelector('.scene-grid');
      const top = section.getBoundingClientRect().top + window.scrollY;
      const sample = async offset=>{
        window.scrollTo({top:top + offset,behavior:'instant'});
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        const background = photo.getBoundingClientRect();
        return {
          scroll:window.scrollY,
          left:background.left,
          top:background.top,
          foregroundTop:foreground.getBoundingClientRect().top,
          position:getComputedStyle(photo).position,
          clip:getComputedStyle(section).clipPath
        };
      };
      return [await sample(40),await sample(180)];
    });
    const scope = mode + ' ' + name;
    const scroll = second.scroll - first.scroll;
    assert.ok(scroll >= 100,scope + ' needs two distinct scroll positions');
    assert.equal(first.position,'fixed',scope + ' photo uses viewport positioning');
    assert.match(first.clip,/^inset\(0(?:px)?\)$/,scope + ' clips the viewport photo to its scene');
    assert.ok(Math.abs(second.top - first.top) <= 1,scope + ' photo moves vertically');
    assert.ok(Math.abs(second.left - first.left) <= 1,scope + ' photo moves horizontally');
    assert.ok(Math.abs(second.foregroundTop - first.foregroundTop + scroll) <= 2,scope + ' foreground does not follow scroll');
  }
};

await page.goto(origin);
await page.waitForTimeout(1300);
await page.screenshot({path:resolve(report,'home-desktop.png')});
assert.equal(await page.locator('.nav-shell').evaluate(el=>getComputedStyle(el).backgroundImage),'none');
await page.locator('#scenarios').evaluate(el=>window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY+35,behavior:'instant'}));
await page.waitForFunction(()=>document.querySelector('#siteHeader').classList.contains('nav-light') && document.querySelector('#siteHeader').classList.contains('nav-scrolled'));
await verifySceneBackgrounds('desktop');
await page.locator('.scene-section.industrial').evaluate(el=>window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY+380,behavior:'instant'}));
await page.waitForFunction(()=>document.querySelector('.sequence-industrial .process-indicator span').textContent !== 'Supply water');
await page.waitForFunction(()=>!document.querySelector('#siteHeader').classList.contains('nav-light'));

for (const [selector,name] of [['#scenarios','scenarios'],['.scene-section.residential','residential'],['.scene-section.commercial','commercial'],['.scene-section.industrial','industrial'],['#insights','insights'],['#contact','contact']]) {
  await page.locator(selector).evaluate(el=>window.scrollTo({top:el.getBoundingClientRect().top + window.scrollY - 92,behavior:'instant'}));
  await page.waitForTimeout(450);
  await page.screenshot({path:resolve(report,'home-desktop-' + name + '.png')});
}
await page.setViewportSize({width:390,height:844});
await page.goto(origin);
await verifySceneBackgrounds('mobile');
await page.emulateMedia({reducedMotion:'reduce'});
await page.goto(origin);
assert.equal(await page.locator('.pin-spacer').count(),0);
for (const name of sceneNames) {
  assert.equal(await page.locator('#home-' + name + ' .scene-photo').evaluate(el=>getComputedStyle(el).position),'absolute','reduced motion ' + name);
}
await page.screenshot({path:resolve(report,'home-mobile.png')});
for (const [selector,name] of [['#scenarios','scenarios'],['.scene-section.residential','residential'],['#insights','insights'],['#contact','contact']]) {
  await page.locator(selector).evaluate(el=>window.scrollTo({top:el.getBoundingClientRect().top + window.scrollY - 86,behavior:'instant'}));
  await page.waitForTimeout(170);
  await page.screenshot({path:resolve(report,'home-mobile-' + name + '.png')});
}
for (const width of [320,390,768,1440]) {
  await page.setViewportSize({width,height:844});
  for (const path of ['/','/zh/','/services/','/zh/services/residential-hvac/','/service-areas/','/advice/','/zh/faq/','/about/','/zh/contact/']) {
    await page.goto(origin + path);
    const actual = await page.evaluate(()=>document.documentElement.scrollWidth);
    assert.ok(actual <= width,path + ' at ' + width + 'px overflows to ' + actual + 'px');
  }
}
const heroViewports = [[320,568],[390,844],[768,1024],[1366,768],[1440,900],[1920,1080]];
for (const [width,height] of heroViewports) {
  await page.setViewportSize({width,height});
  for (const [locale,path] of [['en','/'],['zh','/zh/']]) {
    await page.goto(origin + path);
    const layout = await page.evaluate(()=>{
      const title = document.querySelector('.hero h1').getBoundingClientRect();
      const hero = document.querySelector('.hero').getBoundingClientRect();
      return {heroHeight:hero.height,titleWidth:title.width,titleBottom:title.bottom,
        viewportWidth:innerWidth,viewportHeight:innerHeight,documentWidth:document.documentElement.scrollWidth};
    });
    assert.ok(layout.heroHeight >= height,path + ' hero shorter than viewport at ' + width);
    assert.ok(layout.titleWidth >= width * .88,path + ' title constrained at ' + width);
    assert.ok(layout.titleBottom <= height,path + ' title extends below viewport at ' + width);
    assert.ok(layout.documentWidth <= width,path + ' horizontal overflow at ' + width);
    const location = page.locator('main > #office-location:last-child');
    assert.equal(await location.count(),1,path);
    const mapLink = new URL(await location.locator('.location-map-link').getAttribute('href'));
    const directions = new URL(await location.locator('.location-directions').getAttribute('href'));
    const frame = location.locator('iframe[title]');
    const embed = new URL(await frame.getAttribute('src'));
    assert.equal(mapLink.origin,'https://www.google.com');
    assert.equal(mapLink.searchParams.get('cid'),'5829696045991509477');
    assert.equal(directions.origin,'https://www.google.com');
    assert.equal(directions.searchParams.get('destination'),'-37.8179855,144.9589035');
    assert.equal(embed.origin,'https://www.google.com');
    assert.equal(embed.pathname,'/maps/embed');
    assert.match(embed.searchParams.get('pb'),/0x6ad65d4cfc500001:0x50e73daab1d2bde5/);
    const mapBox = await frame.boundingBox();
    assert.ok(mapBox.width >= 200 && mapBox.height >= 200,path + ' map is too small at ' + width);
    if ([1440,390].includes(width)) {
      await page.screenshot({path:resolve(report,'home-refined-' + width + '-' + locale + '.png')});
    }
  }
}
await page.setViewportSize({width:1440,height:900});
await page.goto(origin + '/services/industrial-hvac/');
await page.screenshot({path:resolve(report,'owner-desktop.png')});
await page.setViewportSize({width:390,height:844});
await page.goto(origin + '/zh/services/industrial-hvac/');
await page.screenshot({path:resolve(report,'owner-mobile-zh.png')});
await page.locator('#menuToggle').click();
assert.equal(await page.locator('#menuToggle').getAttribute('aria-expanded'),'true');
await page.keyboard.press('Escape');
assert.equal(await page.locator('#menuToggle').getAttribute('aria-expanded'),'false');
await page.locator('#langToggle').click();
assert.ok(page.url().endsWith('/services/industrial-hvac/'));

await page.goto(origin + '/');
let points = 0;
for (const system of ['residential','commercial','industrial']) {
  for (const index of [1,2,3]) {
    const panel = page.locator('[data-system="' + system + '"]');
    await panel.locator('.hotspot[data-pos="' + index + '"]').click();
    const details = panel.locator('details[data-point="' + index + '"]');
    assert.equal(await details.evaluate(element=>element.open),true);
    assert.match(await details.locator('a').getAttribute('href'),/^\/services\/[\w-]+\/$/);
    assert.equal(await panel.locator('details[open]').count(),1);
    points++;
  }
}
await page.locator('#langToggle').click();
assert.match(page.url(),/\/zh\/\?/);
assert.ok(page.url().endsWith('#industrial-point-3'));
assert.equal(await page.locator('#industrial-point-3').evaluate(el=>el.open),true);
assert.match(await page.locator('#industrial-point-3 summary').textContent(),/机房控制/);

await page.goto(origin + '/zh/faq/');
const faq = page.locator('.faq-item').first();
await faq.locator('summary').click();
assert.ok(await faq.evaluate(el=>el.open));

await page.goto(origin + '/contact/?service=installation');
await page.locator('select[name="service"] option[value="installation"]:checked').waitFor({state:'attached'});
await page.locator('#name').fill('Preview Test');
await page.locator('#phone').fill('nonnumeric');
await page.locator('#email').fill('example@example.test');
await page.locator('#details').fill('Local form test only.');
await page.locator('button[type=submit]').click();
assert.equal(await page.locator('#phone').evaluate(el=>el.validity.customError),true);
await page.locator('#phone').fill('0400 000 000');
await page.locator('button[type=submit]').click();
await page.locator('#draft-status').waitFor({state:'visible'});
assert.match(await page.locator('#draft-text').inputValue(),/Local form test only/);

const axe = {};
for (const path of ['/','/zh/','/services/industrial-hvac/','/zh/faq/','/contact/']) {
  await page.goto(origin + path);
  const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
  axe[path]=results.violations.map(v=>({rule:v.id,nodes:v.nodes.map(node=>({target:node.target,summary:node.failureSummary}))}));
}
await browser.close();
assert.deepEqual(browserIssues,[]);
assert.deepEqual(externalRequests,[]);
process.stdout.write(JSON.stringify({pages:paths.length,links,assets:assets.size,points,fixedSceneBackgrounds:['desktop','mobile'],sceneReducedMotion:true,adaptiveHeader:true,heroViewports,homepageOfficeMap:true,widths:[320,390,768,1440],axe},null,2) + '\n');
if (Object.values(axe).some(issues=>issues.length)) process.exitCode=1;


