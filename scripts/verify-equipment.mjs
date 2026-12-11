import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { load } from 'cheerio';
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const origin=process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:4179';
const report=resolve('../reports');
await mkdir(report,{recursive:true});
const variants=[['/services/','en'],['/zh/services/','zh']];
const categories=[['residential',6],['commercial',6],['industrial',5]];
const representativeSystems=['wall-split','vrf','chiller'];
const domains=new Set();
const targets=new Set();
const mapRows=[];
const homeMaps=[];
for(const [path,locale] of variants){
  const res=await fetch(origin+path);
  assert.equal(res.status,200);
  assert.match(res.headers.get('x-robots-tag'),/noindex/);
  const $=load(await res.text());
  assert.equal($('main h1').length,1);
  assert.match($('main h1').text(),locale==='en'?/HVAC services/i:/空调与暖通服务/);
  assert.equal($('link[rel=canonical]').attr('href'),origin+path);
  assert.equal($('link[hreflang=en-AU]').attr('href'),origin+'/services/');
  assert.equal($('link[hreflang=zh-Hans]').attr('href'),origin+'/zh/services/');
  assert.equal($('.equipment-card').length,17);
  assert.equal($('.equipment-card[hidden], .equipment-group[hidden]').length,0);
  const jumpGroups=$('nav#equipment-systems ul.equipment-jump-links > li');
  assert.equal(jumpGroups.length,categories.length);
  for(const [index,[id,count]] of categories.entries()){
    const group=jumpGroups.eq(index);
    assert.deepEqual(group.children('a').toArray().map(el=>$(el).attr('href')),['#'+id]);
    const systems=$('#'+id+' .equipment-card');
    assert.equal(systems.length,count);
    const links=group.children('ul.equipment-system-links').children('li').children('a');
    assert.deepEqual(links.toArray().map(el=>$(el).attr('href')),systems.toArray().map(el=>'#'+$(el).attr('id')));
    assert.ok(links.toArray().every(el=>$(el).text().trim()),id+' has named system links');
  }
  assert.equal($('main input[type=search], [data-equipment-filters], [data-equipment-reset]').length,0);
  assert.equal($('main #office-location, main iframe').length,0,path+' has no map window');
  assert.equal($('link[href="/assets/home-location.css"]').length,0,path+' has no home map stylesheet');
  const schemas=$('script[type="application/ld+json"]').toArray().flatMap(el=>JSON.parse($(el).text())['@graph']);
  assert.ok(schemas.some(schema=>schema['@type']==='Service'));
  const breadcrumbs=schemas.find(schema=>schema['@type']==='BreadcrumbList');
  assert.equal(breadcrumbs.itemListElement.length,2);
  for(const card of $('.equipment-card').toArray()){
    const entry=$(card);
    assert.equal(entry.find('h3').length,1);
    assert.ok(entry.find('img').attr('alt'));
    assert.equal(entry.find('.equipment-scope > li').length,3);
    assert.ok(entry.find('details p').text().length>20);
    const serviceLinks=entry.find('.equipment-tags a').toArray();
    assert.ok(serviceLinks.length>0);
    for(const link of serviceLinks) assert.match($(link).attr('href'),/^\/(?:zh\/)?services\/(?:installation|repairs|maintenance|replacement|optimisation)\/$/);
    if (locale==='zh') mapRows.push({
      id:entry.attr('id'),name:entry.find('h3').clone().find('small').remove().end().text().trim(),
      owner:entry.find('.equipment-cta').attr('href').replace(/^\/zh/,'')
    });
  }
  for(const el of $('a[href],iframe[src]').toArray()){
    const href=$(el).attr('href') ?? $(el).attr('src');
    const url=new URL(href,origin+path);
    if(!['https:','http:'].includes(url.protocol)) continue;
    if(url.origin!==origin){
      assert.equal(url.hostname,'www.google.com',href);
      domains.add(url.hostname);
    } else targets.add(url.href);
  }
}
for(const path of ['/','/zh/']){
  const res=await fetch(origin+path);
  assert.equal(res.status,200,path);
  const $=load(await res.text());
  const frame=$('main > #office-location:last-child iframe[title]');
  assert.equal(frame.length,1,path+' retains its map');
  const embed=new URL(frame.attr('src'));
  assert.equal(embed.origin,'https://www.google.com');
  assert.equal(embed.pathname,'/maps/embed');
  assert.match(embed.searchParams.get('pb'),/0x6ad65d4cfc500001:0x50e73daab1d2bde5/);
  homeMaps.push(path);
}
await Promise.all([...targets].map(async target=>{
  const res=await fetch(target);
  assert.equal(res.status,200,target);
  const url=new URL(target);
  if(url.hash) {
    const $=load(await res.text());
    assert.ok($(url.hash).length,target);
  }
}));

if (process.argv.includes('--static')) {
  console.log(`Equipment static verification passed: ${variants.length} languages, 17 cards per language and ${targets.size} destinations.`);
  process.exit(0);
}

const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL || 'msedge',headless:true});
const responsive=[];
const counts=Object.fromEntries(categories);
const sectionJumps=[];
const accessibility={};
const pageErrors=[];
try {
  const context=await browser.newContext({reducedMotion:'reduce'});
  const page=await context.newPage();
  page.on('pageerror',error=>pageErrors.push(error.message));
  async function visit(path){await page.goto(origin+path);}
  const cards=page.locator('.equipment-card');
  const category=id=>page.locator('#equipment-systems .equipment-jump-links > li > a[href="#'+id+'"]');
  const system=id=>page.locator('#equipment-systems .equipment-system-links a[href="#'+id+'"]');
  const cardSizes=items=>items.evaluateAll(nodes=>nodes.map(el=>[el.offsetWidth,el.offsetHeight]));
  async function checkAllCards(){
    const sizes=await cardSizes(cards);
    assert.equal(sizes.length,17);
    assert.ok(sizes.every(([width,height])=>width>0 && height>0),'All 17 cards remain in the layout');
    assert.equal(await page.locator('.equipment-card[hidden], .equipment-group[hidden]').count(),0);
    return sizes;
  }
  async function checkHeadingInViewport(id,headingSelector='h2'){
    await page.waitForFunction(({id,headingSelector})=>{
      const target=document.getElementById(id);
      const heading=target.querySelector(headingSelector).getBoundingClientRect();
      const nav=document.querySelector('#siteHeader .nav-shell').getBoundingClientRect();
      const scrollPadding=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const scrollMargin=parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      return Math.abs(target.getBoundingClientRect().top-scrollPadding-scrollMargin)<=2 &&
        heading.top>=nav.bottom-1 && heading.bottom<=innerHeight;
    },{id,headingSelector});
  }
  for (const width of [320,375,390,430,768,820,821,1024,1440,1550]){
    const height=width<=430?900:width===1550?1160:1050;
    await page.setViewportSize({width,height});
    for(const [path,locale] of variants){
      await visit(path);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,path+' at '+width);
      const navShell=await page.locator('.nav-shell').evaluate(el=>({
        scrolled:el.closest('.site-header').classList.contains('nav-scrolled'),
        backdrop:getComputedStyle(el).backdropFilter,
        color:getComputedStyle(el).color
      }));
      assert.equal(navShell.scrolled,false,path+' top navigation');
      assert.notEqual(navShell.backdrop,'none',path+' frosted top navigation');
      assert.equal(navShell.color,'rgb(255, 255, 255)',path+' hero navigation contrast');
      const card=cards.first();
      const photo=await card.locator('figure').boundingBox();
      const copy=await card.locator('.equipment-card-content').boundingBox();
      if(width<=430) assert.ok(photo.y<copy.y, 'Mobile photo should appear above the copy');
      if(width===1440) assert.ok(photo.x<copy.x, 'Desktop photo should sit next to the copy');
      const residential=page.locator('#residential .equipment-card');
      const layout=await cards.evaluateAll(nodes=>nodes.map(el=>{
        const {x,y,width,height}=el.getBoundingClientRect();
        return {category:el.closest('.equipment-group').id,x,y,width,height,ctaBottom:el.querySelector('.equipment-cta').getBoundingClientRect().bottom};
      }));
      assert.equal(layout.length,17);
      const closedSizes=await cardSizes(cards);
      assert.equal(new Set(closedSizes.map(String)).size,1,path+' all cards equal at '+width);
      for(let index=0;index<layout.length-1;index++){
        const current=layout[index];
        const next=layout[index+1];
        if(current.category!==next.category) continue;
        const label=path+' cards '+(index+1)+'–'+(index+2)+' at '+width;
        if(width>820 && index%2===0){
          assert.equal(current.y,next.y,label+' row top');
          assert.ok(next.x>current.x+current.width,label+' right column');
          assert.ok(Math.abs(current.ctaBottom-next.ctaBottom)<=1,label+' service link baseline');
        }else{
          assert.ok(next.y>current.y+current.height,label+' next row');
        }
      }
      const summary=page.locator('.equipment-detail summary').first();
      await summary.click();
      assert.equal(await page.locator('.equipment-detail').first().evaluate(el=>el.open),true);
      const detail=page.locator('.equipment-detail > div').first();
      assert.equal(await detail.evaluate(el=>el.getAttribute('style')),null,'No detail animation under reduced motion');
      assert.ok(await detail.evaluate(el=>el.clientHeight>0 && el.clientHeight>=el.scrollHeight),'Expanded copy is visible');
      const expandedSizes=await cardSizes(cards);
      assert.deepEqual(expandedSizes.slice(1),closedSizes.slice(1),'Other cards retain their size when one detail opens');
      await summary.click();
      assert.equal(await page.locator('.equipment-detail').first().evaluate(el=>el.open),false);
      assert.deepEqual(await cardSizes(cards),closedSizes,'Closing the detail restores equal sizes');
      const heroStyle=await page.locator('.equipment-hero-media img').getAttribute('style');
      assert.equal(heroStyle,null,'No hero animation under reduced motion');
      if(locale==='zh' && [390,768,1440].includes(width)){
        await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
        await page.waitForFunction(()=>!document.querySelector('#siteHeader').classList.contains('nav-scrolled'));
        await page.locator('.equipment-hero-media img').evaluate(img=>img.decode());
        await page.screenshot({path:resolve(report,'services-zh-'+width+'.png')});
        const firstGroup=page.locator('.equipment-group').first();
        await firstGroup.evaluate(el=>window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-96,behavior:'instant'}));
        await page.waitForFunction(()=>document.querySelector('#siteHeader').classList.contains('nav-light'));
        await page.locator('.equipment-image img').first().evaluate(img=>img.decode());
        await page.screenshot({path:resolve(report,'services-cards-zh-'+width+'.png')});
      }
      if(locale==='zh' && width===1550){
        await residential.first().evaluate(el=>window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-116,behavior:'instant'}));
        await page.waitForFunction(()=>document.querySelector('#siteHeader').classList.contains('nav-light'));
        await residential.locator('img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())));
        await page.screenshot({path:resolve(report,'services-residential-grid-zh-1550.png')});
      }
    }
    responsive.push(width);
  }
  for(const width of [390,1440]){
    await page.setViewportSize({width,height:900});
    for(const [path] of variants){
      await visit(path);
      const initialSizes=await checkAllCards();
      assert.equal(await page.locator('main iframe, #office-location').count(),0);
      for(const [id] of categories){
        await category(id).click();
        await page.waitForURL(origin+path+'#'+id);
        await checkHeadingInViewport(id);
        assert.deepEqual(await checkAllCards(),initialSizes,id+' jump preserves card sizes');
      }
      for(const id of representativeSystems){
        await system(id).click();
        await page.waitForURL(origin+path+'#'+id);
        await checkHeadingInViewport(id,'h3');
        assert.deepEqual(await checkAllCards(),initialSizes,id+' jump preserves card sizes');
      }
      sectionJumps.push({path,width,sections:categories.map(([id])=>id),systems:representativeSystems});
    }
  }
  await page.setViewportSize({width:1440,height:1000});
  await visit('/zh/services/');
  await page.locator('#langToggle').click();
  await page.waitForURL(origin+'/services/');
  assert.equal(await page.locator('html').getAttribute('lang'),'en-AU');
  await checkAllCards();
  for(const [path,issue,want,pattern] of [
    ['/services/','maintenance','maintenance',/planned HVAC maintenance agreement/],
    ['/zh/services/','leak','repairs',/室内机或天花板出现滴水/],
    ['/zh/services/','airflow','optimisation',/分区的风量明显不足/]
  ]){
    await visit(path);
    await page.locator('.equipment-enquire-options a[href*="issue='+issue+'"]').click();
    await page.waitForURL(url=>url.searchParams.get('issue')===issue && url.hash==='#enquiryForm');
    await page.locator(`select[name="service"] option[value="${want}"]:checked`).waitFor({state:'attached'});
    assert.match(await page.locator('#details').inputValue(),pattern);
  }
  for (const [path,locale] of variants) {
    await visit(path);
    const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    accessibility[locale]=result.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}));
    assert.deepEqual(accessibility[locale],[]);
  }

  await page.emulateMedia({reducedMotion:'no-preference'});
  await visit('/services/');
  const image=page.locator('.equipment-hero-media img');
  await page.waitForFunction(()=>document.querySelector('.equipment-hero-media img').style.transform!=='');
  await category('industrial').click();
  await page.waitForURL(origin+'/services/#industrial');
  await checkHeadingInViewport('industrial');
  await checkAllCards();
  await page.waitForFunction(()=>[...document.querySelectorAll('.equipment-card')].every(el=>getComputedStyle(el).opacity==='1'));
  assert.ok(await image.isVisible());
  await page.evaluate(()=>{location.hash='commercial';});
  await checkHeadingInViewport('commercial');
  await checkAllCards();
} finally {await browser.close()}
assert.deepEqual(pageErrors,[]);
const results={systemCards:17,urlsChecked:targets.size,externalDomains:[...domains],responsive,counts,sectionJumps,homeMaps,accessibility,mapRows};
await writeFile(resolve(report,'services-equipment-verification.json'),JSON.stringify(results,null,2)+'\n','utf8');
process.stdout.write(JSON.stringify({...results,mapRows:undefined},null,2)+'\n');

