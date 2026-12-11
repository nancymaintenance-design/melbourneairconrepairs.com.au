import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { basename, extname } from 'node:path';
import { load } from 'cheerio';
import { imageDimensions } from '../src/image-dimensions.ts';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
const baselineUrl = new URL('../reports/about-reference-protected-before.json', root);
const baseline = JSON.parse(readFileSync(baselineUrl, 'utf8'));
const officialRecord = 'https://abr.business.gov.au/ABN/View?id=96645821745';
const locales = {
  en: {path:'/about/', lang:'en-AU', file:'dist/about/index.html', insurance:'A$20 million', insuranceLabel:'Public liability insurance', records:[
    ['Legal entity','ELLIS SERVICES GROUP PTY LTD'],
    ['Entity type','Australian private company'],
    ['ABN','96 645 821 745'],
    ['ACN','645 821 745'],
    ['ABN status','Active from 11 November 2020'],
    ['GST status','Registered from 11 November 2020']
  ]},
  zh: {path:'/zh/about/', lang:'zh-Hans', file:'dist/zh/about/index.html', insurance:'2,000万澳元', insuranceLabel:'商业责任险', records:[
    ['注册公司名称','ELLIS SERVICES GROUP PTY LTD'],
    ['实体类型','澳大利亚私人有限公司'],
    ['ABN','96 645 821 745'],
    ['ACN','645 821 745'],
    ['ABN 状态','自 2020 年 11 月 11 日起有效'],
    ['GST 状态','自 2020 年 11 月 11 日起登记']
  ]}
};
// The original intro was deliberately removed when credentials became the hero.
const protectedSections = ['#environments', '.footer-bridge', 'header#siteHeader', 'footer'];
const text = (value) => value.replace(/\s+/g, ' ').trim();

function compareProtectedMarkup($, expected, page) {
  assert.equal(expected.file,page.file,page.path);
  for (const selector of protectedSections) {
    const el = $(selector);
    assert.equal(el.length, 1, page.path + ' ' + selector);
    const markup = text($.html(el[0]).replace(/>\s+</g, '><'));
    const hash = createHash('sha256').update(markup).digest('hex');
    assert.equal(hash, expected.sections[selector], page.path + ' protected block ' + selector);
  }
}

function checkPageStructure($, page) {
  assert.equal($('html').attr('lang'), page.lang, page.path);
  assert.equal($('h1').length, 1, page.path + ' H1');
  assert.equal($('.credentials h1#credentials-title').length, 1, page.path + ' H1 placement');
  assert.equal($('.about-intro').length, 0, page.path + ' removed original intro');
  assert.equal($('.about-editorial > section').first().attr('id'), 'credentials', page.path + ' credentials first screen');
  const ids = new Set();
  for (const element of $('[id]')) {
    const id = $(element).attr('id');
    assert.ok(id, page.path + ' empty id');
    assert.ok(!ids.has(id), page.path + ' duplicate id ' + id);
    ids.add(id);
  }
}

function checkCredentials($, page) {
  const section = $('main section#credentials');
  assert.equal(section.length, 1, page.path + ' credentials');
  assert.equal(section.find('h1#credentials-title').length, 1, page.path + ' credentials heading');
  assert.equal(section.attr('aria-labelledby'), 'credentials-title', page.path + ' section label');
  const terms = section.find('dl dt').toArray();
  assert.equal(terms.length, page.records.length, page.path + ' fact count');
  assert.equal(section.find('dl dd').length, terms.length, page.path + ' fact values');
  const actual = terms.map((node)=>[text($(node).text()), text($(node).next('dd').text())]);
  for (const pair of page.records) {
    assert.equal(actual.filter(([label,value])=>label===pair[0] && value===pair[1]).length, 1, page.path + ' fact ' + pair[0]);
  }

  const architecture = section.find('img[src="/assets/images/about-credentials-architecture.webp"]');
  assert.equal(architecture.length, 1, page.path + ' credentials architecture');
  const insuranceCard = section.find('.credential-insurance');
  assert.equal(insuranceCard.length, 1, page.path + ' insurance card');
  const insurance = text(insuranceCard.text());
  assert.ok(insurance.includes(page.insuranceLabel), page.path + ' insurance label');
  assert.ok(insurance.includes(page.insurance), page.path + ' insurance amount');

  const officialLinks = section.find('a[href="'+officialRecord+'"]');
  assert.equal(officialLinks.length, 2, page.path + ' official ABN links');
  const abn = terms.find(node=>text($(node).text())==='ABN');
  assert.equal($(abn).next('dd').find('a[href="'+officialRecord+'"]').length, 1, page.path + ' official link on ABN row');
  for (const node of officialLinks) {
    const link = $(node);
    assert.ok(text(link.text()), page.path + ' official ABN link label');
    if (link.attr('target') === '_blank') {
      const rel = (link.attr('rel') || '').split(/\s+/);
      assert.ok(rel.includes('noopener') && rel.includes('noreferrer'), page.path + ' official link rel');
    }
  }
}

function webpSize(bytes) {
  assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
  assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
  const format = bytes.toString('ascii', 12, 16);
  if (format === 'VP8X') return [bytes.readUIntLE(24,3)+1,bytes.readUIntLE(27,3)+1];
  if (format === 'VP8 ') return [bytes.readUInt16LE(26)&0x3fff,bytes.readUInt16LE(28)&0x3fff];
  assert.equal(format, 'VP8L');
  const size = bytes.readUInt32LE(21);
  return [(size & 0x3fff)+1, ((size>>>14)&0x3fff)+1];
}

function checkAssets($, page) {
  const pageUrl = new URL($('link[rel="canonical"]').attr('href'));
  const references = new Set();
  const dimensions = new Map();

  function check(reference, base = pageUrl) {
    assert.ok(reference, page.path + ' empty asset reference');
    if (reference.startsWith('data:')) return null;
    const url = new URL(reference, base);
    assert.equal(url.origin, pageUrl.origin, page.path + ' off-site image ' + reference);
    const path = decodeURIComponent(url.pathname);
    const file = new URL('.'+url.pathname, dist);
    assert.ok(file.href.startsWith(dist.href), page.path + ' outside dist ' + reference);
    const extension = extname(path);
    if (!references.has(path)) {
      const bytes = readFileSync(file);
      assert.ok(bytes.length, page.path + ' empty asset ' + reference);
      if (extension === '.webp') {
        const intrinsic = imageDimensions[basename(path, extension)];
        assert.ok(intrinsic, page.path + ' missing image dimensions ' + reference);
        assert.deepEqual(webpSize(bytes), intrinsic, page.path + ' raster size ' + reference);
        dimensions.set(path, intrinsic);
      }
      if (extension === '.svg') {
        const svg = load(bytes.toString('utf8'), {xml:true});
        const box = svg('svg').first().attr('viewBox')?.trim().split(/[\s,]+/).map(Number);
        assert.ok(box?.length === 4 && box.every(Number.isFinite) && box[2]>0 && box[3]>0, page.path + ' SVG dimensions ' + reference);
        dimensions.set(path, box.slice(2));
      }
      references.add(path);
    }
    if (extension === '.svg' && url.hash) {
      const svg = load(readFileSync(file, 'utf8'), {xml:true});
      assert.ok(svg('[id]').toArray().some(node=>svg(node).attr('id')===decodeURIComponent(url.hash.slice(1))),
        page.path + ' missing SVG fragment ' + reference);
    }
    return dimensions.get(path) ?? null;
  }

  const imgNodes = $('img');
  for (const node of imgNodes) {
    const img = $(node);
    const intrinsic = check(img.attr('src'));
    assert.ok(img.attr('alt') !== undefined, page.path + ' missing image alt attribute ' + img.attr('src'));
    const width = Number(img.attr('width'));
    const height = Number(img.attr('height'));
    assert.ok(Number.isInteger(width) && width>0 && Number.isInteger(height) && height>0, page.path + ' image display size ' + img.attr('src'));
    if (intrinsic) {
      assert.ok(Math.abs(width*intrinsic[1]/intrinsic[0]-height) <= 1, page.path + ' image aspect ratio ' + img.attr('src'));
    }
  }
  for (const node of $('[srcset], link[imagesrcset]')) {
    const element = $(node);
    const srcset = element.attr('srcset') ?? element.attr('imagesrcset');
    for (const candidate of srcset.split(',')) check(candidate.trim().split(/\s+/)[0]);
  }
  const iconLinks = $('link[rel~="icon"]');
  assert.ok(iconLinks.length, page.path + ' favicon');
  for (const node of iconLinks) check($(node).attr('href'));
  for (const node of $('link[as="image"][href]')) check($(node).attr('href'));
  for (const node of $('meta[property="og:image"], meta[name="twitter:image"]')) check($(node).attr('content'));
  for (const node of $('svg use')) {
    const fragment = $(node).attr('href') ?? $(node).attr('xlink:href');
    assert.ok(fragment, page.path + ' empty SVG use reference');
    if (fragment.startsWith('#')) {
      assert.ok($('[id]').toArray().some(target=>$(target).attr('id')===fragment.slice(1)),
        page.path + ' missing SVG use target ' + fragment);
    } else {
      check(fragment);
    }
  }
  const stylesheet = $('link[rel="stylesheet"][href$="/about-editorial.css"]');
  assert.equal(stylesheet.length, 1, page.path + ' about stylesheet');
  const cssUrl = new URL(stylesheet.attr('href'), pageUrl);
  const css = readFileSync(new URL('.'+cssUrl.pathname, dist), 'utf8');
  for (const [,quoted,single,plain] of css.matchAll(/url\(\s*(?:"([^"]+)"|'([^']+)'|([^\s)]+))\s*\)/gi)) {
    check(quoted ?? single ?? plain, cssUrl);
  }
  return {images:imgNodes.length, assets:references.size};
}

assert.equal(baseline.algorithm,'sha256');
for (const [locale,page] of Object.entries(locales)) {
  const $ = load(readFileSync(new URL(page.file,root),'utf8'));
  compareProtectedMarkup($, baseline.locales[locale], page);
  checkPageStructure($, page);
  checkCredentials($, page);
  const {images,assets} = checkAssets($, page);
  console.log(page.path + ' — ' + protectedSections.length + ' protected blocks, credentials H1, 6 facts, 2 official links, ' + images + ' images and ' + assets + ' distinct assets verified');
}

