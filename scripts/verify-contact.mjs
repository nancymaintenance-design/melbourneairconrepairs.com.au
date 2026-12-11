import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { chromium, expect } from '@playwright/test';
import { load } from 'cheerio';
import { header, footer } from '../src/layout.ts';
import { address, email, phone, phoneLink } from '../src/content.ts';

const origin = process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:4179';
const report = resolve('../reports');
const viewports = [[1440,900],[1280,800],[1024,768],[768,1024],[430,932],[390,844],[375,812],[320,568]];
const required = ['name','phone','email','details'];
const fieldOrder = ['name','phone','email','suburb','audience','system','service','details'];
const contactFields = fieldOrder.slice(0,4);
const tabOrder = [
  '.contact-rail a[href^="tel:"]','.contact-rail a[href^="mailto:"]','.contact-next summary',
  ...fieldOrder.map(id=>'#'+id),'#enquiryForm button[type="submit"]'
];
const settings = {
  residential:['wall-split','multi-split','ducted','evaporative','floor-console','bulkhead'],
  commercial:['cassette','vrf','commercial-ducted','ahu','fcu','controls-bms'],
  industrial:['chiller','hydronic-pumps','condenser-water','plant-room','cleanroom','bms-vsd']
};
const destinations = new Map();
await mkdir(report,{recursive:true});
for (const [locale,prefix] of [['en',''],['zh','/zh']]) {
  const url = origin + prefix + '/contact/';
  const response = await fetch(url);
  assert.equal(response.status,200,url);
  const $ = load(await response.text());
  const shared = load(header(locale,'/contact/') + footer(locale));
  for (const selector of ['#siteHeader','.site-footer']) {
    assert.equal($(selector).length,1);
    assert.equal($(selector).toString(),shared(selector).toString());
  }
  assert.equal($('main h1').length,1);
  assert.equal($('main h1').text().trim(),locale==='zh'?'联系我们':'Contact us',url);
  assert.equal($('link[rel=canonical]').attr('href'),url);
  assert.equal($('main iframe, main .map-shell, main a[href="#"]').length,0);
  assert.equal($('form[data-contact-editorial-form]').length,1);
  const contactForm = $('form.contact-page-form#enquiryForm[data-contact-editorial-form]');
  assert.equal(contactForm.length,1);
  assert.equal($('main form').length,1);
  assert.equal(contactForm.attr('action'),'mailto:'+email);
  assert.equal(contactForm.attr('method'),'post');
  assert.equal(contactForm.attr('enctype'),'text/plain');
  assert.equal(contactForm.attr('aria-describedby'),'form-note');
  const ids = $('[id]').map((_,node)=>node.attribs.id).get();
  assert.equal(new Set(ids).size,ids.length,url+' unique ids');
  const hero = contactForm.children('.contact-stage[data-nav-tone="dark"]');
  assert.equal(hero.length,1);
  const heroVisual = hero.children().first();
  const heroPhoto = heroVisual.children('img.contact-scene');
  assert.ok(heroVisual.is('.contact-hero-visual'));
  assert.equal(heroPhoto.length,1);
  assert.match(heroPhoto.attr('src'),/\/contact-welcome-interior\.webp$/);
  assert.equal($('main .contact-enquiry').length,0);
  const shell = hero.children('.contact-shell');
  assert.equal(shell.length,1);
  const [briefNode,projectNode] = shell.children().toArray();
  assert.equal(shell.children().length,2);
  const brief = $(briefNode);
  const project = $(projectNode);
  assert.ok(brief.is('.brief-panel'));
  assert.ok(project.is('.intake-panel#contact-project[tabindex="-1"]'));
  assert.equal(brief.find('input, select, textarea, button[type="submit"]').length,0);
  assert.equal(brief.find('.contact-rail a[href="'+phoneLink+'"]').find('strong').text().trim(),phone);
  assert.equal(brief.find('.contact-rail a[href="mailto:'+email+'"]').find('strong').text().trim(),email);
  assert.equal(brief.find('.contact-address strong').text().trim(),address);
  assert.equal(brief.find('.contact-next ol > li').length,3);
  assert.equal(project.find('#contact-form-title').text().trim(),locale==='zh'?'联系表单':'Enquiry form',url);
  assert.deepEqual(project.find('#contact-details input').map((_,node)=>node.attribs.id).get(),contactFields,url);
  assert.equal(project.find('button[type="submit"]').length,1);
  assert.equal(project.find('#draft-status[hidden] #copy-draft[type="button"]').length,1);
  assert.equal(project.find('#draft-status #draft-text[readonly]').length,1);
  assert.equal($('.paths .next-strip, .paths .contact-next').length,0);
  assert.equal($('main img:not([alt][width][height])').length,0);
  const fields = project.find('input[name], select[name], textarea[name]');
  assert.deepEqual(fields.slice(0,fieldOrder.length).map((_,node)=>node.attribs.id).get(),fieldOrder,url);
  assert.deepEqual(fields.filter('[required]').map((_,node)=>node.attribs.id).get(),required,url);
  for (const node of fields) {
    const id = node.attribs.id;
    assert.equal(node.attribs.name,id);
    assert.ok(project.find('label[for="'+id+'"]').text().trim(),url+' label for '+id);
  }
  for (const name of ['audience','system','service']) assert.equal(project.find('select#'+name).length,1);
  for (const [setting,systems] of Object.entries(settings)) {
    const options = $(`#system optgroup[data-contact-systems="${setting}"] option[data-cue]`);
    assert.deepEqual(options.map((_,node)=>$(node).val()).get(),[...systems,'not-sure'],url + ' ' + setting);
  }
  for (const node of $('main a[href]').toArray()) {
    const target = new URL($(node).attr('href'),url);
    if (target.origin!==origin) continue;
    const path = target.pathname;
    if (!destinations.has(path)) destinations.set(path,new Set());
    if (target.hash) destinations.get(path).add(target.hash);
  }
}
for (const [path,anchors] of destinations) {
  const response = await fetch(origin+path);
  assert.equal(response.status,200,path);
  const $ = load(await response.text());
  for (const anchor of anchors) assert.equal($(anchor).length,1,path+anchor);
}

const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || 'msedge'});
try {
  const context = await browser.newContext({reducedMotion:'reduce'});
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror',error=>errors.push(error.message));
  await page.route('**/*',route=>new URL(route.request().url()).origin===origin
    ? route.continue() : route.fulfill({status:204,body:''}));
  const chosen = name=>page.locator(`#enquiryForm select[name="${name}"]`);
  async function checkSystemOptions(setting) {
    const groups = chosen('system').locator('optgroup');
    await expect(groups).toHaveCount(1);
    await expect(groups).toHaveAttribute('data-contact-systems',setting);
    const values = await groups.locator('option').evaluateAll(options=>options.map(option=>option.value));
    assert.deepEqual(values,[...settings[setting],'not-sure']);
  }
  async function checkSystemCue() {
    const cue = await chosen('system').locator('option:checked').getAttribute('data-cue');
    assert.ok(cue);
    await expect(page.locator('[data-contact-system-cue]')).toHaveText(cue);
  }
  const layout = [];
  for (const [width,height] of viewports) {
    await page.setViewportSize({width,height});
    for (const prefix of ['', '/zh']) {
      await page.goto(origin + prefix + '/contact/');
      const sizes = await page.evaluate(()=>{
        const bounds = selector=>document.querySelector(selector).getBoundingClientRect();
        const stage = bounds('.contact-stage');
        const heroVisual = bounds('.contact-hero-visual');
        const scene = document.querySelector('.contact-stage .contact-scene');
        const image = scene.getBoundingClientRect();
        const stageEdges = ['left','top','right','bottom'];
        const sameBounds = (rect,other)=>stageEdges.every(edge=>Math.abs(rect[edge]-other[edge])<=2);
        const inside = (rect,container)=>rect.width>0 && rect.height>0 &&
          rect.left>=container.left-2 && rect.top>=container.top-2 &&
          rect.right<=container.right+2 && rect.bottom<=container.bottom+2;
        const intro = bounds('main h1');
        const brief = bounds('.brief-panel');
        const intake = bounds('.intake-panel');
        const resources = bounds('.resources');
        const briefBesideForm = brief.right<=intake.left+2 && brief.top<intake.bottom;
        const briefAboveForm = brief.bottom<=intake.top+2;
        const name = bounds('#name');
        const submit = bounds('#enquiryForm button[type="submit"]');
        const contactInputs = ['#name','#phone','#email','#suburb'].map(bounds);
        const stageStyle = getComputedStyle(document.querySelector('.contact-stage'));
        const resourceStyle = getComputedStyle(document.querySelector('.resources'));
        return {
          documentWidth:document.documentElement.scrollWidth,
          titleTop:intro.top,titleBottom:intro.bottom,stageHeight:stage.height,formTop:intake.top,
          resourcesTop:resources.top,
          distinctBackgrounds:stageStyle.backgroundColor!==resourceStyle.backgroundColor ||
            stageStyle.backgroundImage!==resourceStyle.backgroundImage,
          fullBleedPhoto:Math.abs(image.left)<=2 &&
            Math.abs(image.right-document.documentElement.clientWidth)<=2 && sameBounds(image,heroVisual) &&
            Math.abs(heroVisual.top-stage.top)<=2 && image.height>=innerHeight-2 &&
            scene.complete && scene.naturalWidth>0 && getComputedStyle(scene).objectFit==='cover',
          columnsInStage:inside(brief,stage) && inside(intake,stage),
          fieldsInForm:contactInputs.every(rect=>inside(rect,intake)) && inside(submit,intake),
          contactFieldsInFirstScreen:contactInputs.every(rect=>rect.top>=0 && rect.bottom<=innerHeight),
          briefBesideForm,briefAboveForm,nameBottom:name.bottom,submitBottom:submit.bottom,
          resourcesFollowStage:resources.top>=stage.bottom-2
        };
      });
      assert.equal(sizes.documentWidth,width,prefix+' '+width);
      assert.ok(sizes.titleTop>=0 && sizes.titleBottom<height,prefix+' '+width+' title');
      assert.ok(sizes.stageHeight>=height-2,prefix+' '+width+' stage should fill at least the first viewport');
      assert.ok(sizes.fullBleedPhoto,prefix+' '+width+' welcome photo should cover the first viewport from edge to edge');
      assert.ok(sizes.columnsInStage && sizes.fieldsInForm,prefix+' '+width+' contact details and complete form should fit in one stage');
      assert.ok(sizes.resourcesFollowStage && sizes.distinctBackgrounds,prefix+' '+width+' resources should follow the stage with their own background');
      if (width>850) {
        assert.ok(sizes.briefBesideForm,prefix+' '+width+' contact details should be left of the form');
      } else {
        assert.ok(sizes.briefAboveForm,prefix+' '+width+' contact details should be above the form');
      }
      if (width===1440) assert.ok(sizes.contactFieldsInFirstScreen,prefix+' desktop contact fields must fit in the first viewport');
      layout.push({locale:prefix?'zh':'en',width,height,stageHeight:Math.round(sizes.stageHeight),
        formTop:Math.round(sizes.formTop),resourcesTop:Math.round(sizes.resourcesTop),
        nameBottom:Math.round(sizes.nameBottom),submitBottom:Math.round(sizes.submitBottom),
        contactLayout:sizes.briefBesideForm?'beside':'above'});
      if (width===1440 || width===390) {
        const axe = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
        assert.deepEqual(axe.violations.map(item=>({id:item.id,nodes:item.nodes.map(node=>node.target)})),[],prefix+' '+width);
        await page.screenshot({path:resolve(report,`contact-intake-${prefix?'zh':'en'}-${width}.png`)});
        if (width===1440 && prefix) {
          await page.locator('.resource-card img').evaluate(img=>img.decode());
          await page.screenshot({path:resolve(report,'contact-intake-zh-desktop-full.png'),fullPage:true});
          await page.setViewportSize({width,height:960});
          await page.locator('.intake-panel').evaluate(section=>{
            window.scrollTo({top:scrollY+section.getBoundingClientRect().top-112,behavior:'instant'});
          });
          await page.screenshot({path:resolve(report,'contact-intake-zh-desktop-form.png')});
        }
        if (width===390 && prefix) {
          await page.locator('#details').evaluate(node=>node.scrollIntoView({block:'center',behavior:'instant'}));
          await page.screenshot({path:resolve(report,'contact-intake-zh-390-details.png')});
        }
      }
    }
  }

  await page.setViewportSize({width:1440,height:900});
  for (const prefix of ['', '/zh']) {
    const url = origin + prefix + '/contact/';
    await page.goto(url + '?audience=commercial&system=vrf&service=repair&suburb=Box%20Hill&symptom=controller%20alarm&source=services');
    await expect(chosen('audience')).toHaveValue('commercial');
    await expect(chosen('system')).toHaveValue('vrf');
    await expect(chosen('service')).toHaveValue('repairs');
    await expect(page.locator('#suburb')).toHaveValue('Box Hill');
    await expect(page.locator('#details')).toHaveValue(/controller alarm/);
    await expect(page.locator('[data-contact-summary]')).toContainText('VRF');
    await checkSystemOptions('commercial');
    await checkSystemCue();

    await page.locator('#enquiryForm').focus();
    for (const selector of tabOrder) {
      await page.keyboard.press('Tab');
      await expect(page.locator(selector)).toBeFocused();
    }

    await chosen('audience').focus();
    await page.keyboard.press('ArrowDown');
    await expect(chosen('audience')).toHaveValue('industrial');
    await checkSystemOptions('industrial');
    await chosen('system').selectOption('hydronic-pumps');
    await chosen('audience').selectOption('commercial');
    await expect(chosen('system')).toHaveValue('vrf');
    await chosen('audience').selectOption('industrial');
    await expect(chosen('system')).toHaveValue('hydronic-pumps');
    await checkSystemCue();
    await chosen('service').selectOption('maintenance');
    const values = ['QA Name','0400 000 000','name@example.test','Pump stops once per shift'];
    for (const [index,id] of required.entries()) await page.locator('#'+id).fill(values[index]);
    await page.locator('#langToggle').click();
    await page.waitForURL(current=>current.pathname===(prefix?'/contact/':'/zh/contact/'));
    await expect(chosen('audience')).toHaveValue('industrial');
    await expect(chosen('system')).toHaveValue('hydronic-pumps');
    await expect(chosen('service')).toHaveValue('maintenance');
    for (const [index,id] of required.entries()) await expect(page.locator('#'+id)).toHaveValue(values[index]);
    for (const value of values) assert.ok(!decodeURIComponent(page.url()).includes(value),'form entry belongs in form state');

    await page.goto(url+'?area=east-melbourne&system=rooftop&suburb=Box%20Hill&postcode=3128&service=repairs#enquiryForm');
    await expect(chosen('audience')).toHaveValue('commercial');
    await expect(chosen('system')).toHaveValue('commercial-ducted');
    await expect(page.locator('#suburb')).toHaveValue('Box Hill 3128');
    await page.goto(url+'?article=dripping&audience=residential&service=repairs&system=wall-split&issue=leak#enquiryForm');
    await expect(chosen('system')).toHaveValue('wall-split');
    await expect(page.locator('#article')).not.toHaveValue('');
    await page.goto(url+'?source=faq&question=wall-split-leaking-water&system=wall-split&audience=homeowner#enquiryForm');
    await expect(chosen('service')).toHaveValue('repairs');
    await expect(page.locator('#details')).not.toHaveValue('');
    await page.goto(url);
    for (const [index,id] of contactFields.entries()) {
      await page.locator('#'+id).fill([values[0],values[1],values[2],'Box Hill 3128'][index]);
    }
    await page.locator('[data-contact-route][href*="audience=industrial"]').first().click();
    await expect(page.locator('#name')).toBeFocused();
    await expect(chosen('audience')).toHaveValue('industrial');
    await expect(chosen('system')).toHaveValue('chiller');
    const formValues = await page.locator('#enquiryForm').evaluate((form,names)=>{
      const data = new FormData(form);
      return names.map(name=>data.get(name));
    },contactFields);
    assert.deepEqual(formValues,[values[0],values[1],values[2],'Box Hill 3128'],url);
    await page.locator('[data-contact-route][href*="audience=commercial"][href*="service=maintenance"]').click();
    await expect(chosen('audience')).toHaveValue('commercial');
    await expect(chosen('system')).toHaveValue('cassette');
    await expect(chosen('service')).toHaveValue('maintenance');
  }

  await page.goto(origin+'/en/contact/?service=installation');
  await page.waitForURL(origin+'/contact/?service=installation');
  await expect(chosen('service')).toHaveValue('installation');
  const submit = page.locator('#enquiryForm button[type="submit"]');
  await submit.click();
  await expect(page.locator('#draft-status')).toBeHidden();
  await page.locator('#name').fill('QA Name');
  await page.locator('#email').fill('name@example.test');
  await page.locator('#details').fill('Assess the existing unit and pipe route.');
  await page.locator('#phone').fill('invalid');
  await submit.click();
  assert.equal(await page.locator('#phone').evaluate(node=>node.validity.valid),false);
  await expect(page.locator('#draft-status')).toBeHidden();
  await page.locator('#phone').fill('0400 000 000');
  await submit.click();
  await expect(page.locator('#draft-status')).toBeVisible();
  await expect(page.locator('#draft-status p')).toContainText(/draft/i);
  await expect(page.locator('#draft-text')).toHaveValue(/Assess the existing unit and pipe route/);
  await expect(page.locator('#draft-text')).toHaveValue(/installation/i);
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({
    locales:2,systems:18,notSureOptions:3,destinationPaths:destinations.size,layout,
    unifiedContactStage:'pass',fullBleedWelcomePhoto:'pass',responsiveContactLayout:'pass',desktopFirstScreenContactFields:'pass',sharedHeaderAndFooter:'pass',
    fieldOrder,keyboard:'pass',prefill:'pass',languageState:'pass',emailDraft:'pass',accessibility:'pass',browserErrors:errors
  },null,2));
} finally {
  await browser.close();
}
