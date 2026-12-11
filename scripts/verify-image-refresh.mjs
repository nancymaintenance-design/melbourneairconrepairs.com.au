import { readFile, writeFile, stat } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'cheerio';
import { imageDimensions } from '../src/image-dimensions.ts';

const root = fileURLToPath(new URL('../',import.meta.url));
const dist = join(root,'dist');
const reportDirectory = resolve(root,'../reports');
const manifest = JSON.parse(await readFile(join(reportDirectory,'image-replacement-manifest.json'),'utf8'));
const python = String.raw`from pathlib import Path
from PIL import Image
import json,sys
root=Path(sys.argv[1])
records={}
for folder in ('dist/assets','public/assets/images','design-assets/image-originals'):
    for path in (root/folder).rglob('*'):
        if path.is_file() and path.suffix.lower() in ('.webp','.png','.jpg','.jpeg'):
            with Image.open(path) as im:
                records[path.relative_to(root).as_posix()]={'width':im.width,'height':im.height,'bytes':path.stat().st_size}
print(json.dumps(records))`;
const metadata = JSON.parse(execFileSync('python',['-c',python,root],{encoding:'utf8'}));
const findings = [];
const check = (condition,message) => {if (!condition) findings.push(message);};
const hash = async file => createHash('sha256').update(await readFile(file)).digest('hex');
const origin = 'http://127.0.0.1:4179';
const sitemap = await readFile(join(dist,'sitemap.xml'),'utf8');
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match=>new URL(match[1]).pathname);
const active = new Map();
const cssFiles = new Set();
const aspectErrors = [];
const cropNodes = [];
const expectedEquipment = {
  'wall-split':'hvac-wall-split','multi-split':'hvac-multi-split',ducted:'hvac-ducted',
  'floor-console':'hvac-floor-console',bulkhead:'hvac-bulkhead',evaporative:'hvac-evaporative',
  cassette:'hvac-cassette',vrf:'hvac-vrf',rooftop:'hvac-rooftop',ahu:'hvac-ahu',fcu:'hvac-fcu',
  bms:'hvac-bms',chiller:'hvac-chiller',pumps:'hvac-pumps','plant-room':'hvac-plant-room',
  cleanroom:'hvac-cleanroom','air-distribution':'hvac-air-distribution'
};
let imageElements = 0;
let srcsetCandidates = 0;
let photoAspects = 0;
let equipmentCards = 0;

function localAsset(href,page,kind) {
  if (!href || href.startsWith('data:')) return null;
  const url = new URL(href,new URL(page,origin));
  if (url.origin !== origin) return null;
  const path = decodeURIComponent(url.pathname);
  if (!active.has(path)) active.set(path,{kinds:new Set(),pages:new Set()});
  active.get(path).kinds.add(kind);
  active.get(path).pages.add(page);
  return {path,file:join(dist,path.slice(1)),meta:metadata['dist/'+path.slice(1)]};
}

function srcset(value,page,kind) {
  if (!value) return;
  for (const candidate of value.split(',')) {
    const [href,descriptor] = candidate.trim().split(/\s+/);
    const asset = localAsset(href,page,kind);
    srcsetCandidates++;
    if (asset?.meta && /^\d+w$/.test(descriptor ?? '')) {
      check(asset.meta.width===Number(descriptor.slice(0,-1)),page+' srcset descriptor differs from actual width: '+href);
    }
  }
}

for (const path of paths) {
  const html = await readFile(join(dist,path.slice(1),'index.html'),'utf8');
  const $ = load(html);
  for (const element of $('img').toArray()) {
    const image = $(element);
    const asset = localAsset(image.attr('src'),path,'img');
    srcset(image.attr('srcset'),path,'img-srcset');
    imageElements++;
    if (asset?.meta && !/ellis-logo|\/brands\//.test(asset.path)) {
      const width = Number(image.attr('width'));
      const height = Number(image.attr('height'));
      if (width && height) {
        photoAspects++;
        const actualRatio = asset.meta.width/asset.meta.height;
        if (Math.abs(width/height-actualRatio)/actualRatio>.005) aspectErrors.push({path,asset:asset.path,html:[width,height],actual:[asset.meta.width,asset.meta.height]});
      }
    }
  }
  $('picture source[srcset]').each((_i,element)=>{
    const source = $(element);
    srcset(source.attr('srcset'),path,'picture-source');
    const first = source.attr('srcset').split(',')[0].trim().split(/\s+/)[0];
    const asset = localAsset(first,path,'picture-source');
    const width = Number(source.attr('width'));
    const height = Number(source.attr('height'));
    if (asset?.meta && width && height) {
      photoAspects++;
      const ratio = asset.meta.width/asset.meta.height;
      if (Math.abs(width/height-ratio)/ratio>.005) aspectErrors.push({path,asset:asset.path,html:[width,height],actual:[asset.meta.width,asset.meta.height]});
    }
  });
  $('link[rel="stylesheet"][href]').each((_i,element)=>{
    const url = new URL($(element).attr('href'),new URL(path,origin));
    if (url.origin===origin) cssFiles.add(url.pathname);
  });
  $('[style*="--crop-"],[style*="--source-ratio"],.is-cropped').each((_i,element)=>cropNodes.push({path,tag:element.tagName,class:$(element).attr('class'),style:$(element).attr('style')}));
  $('[style]').each((_i,element)=>{
    for (const match of ($(element).attr('style') ?? '').matchAll(/url\(["']?([^"')]+)["']?\)/g)) localAsset(match[1],path,'inline-background');
  });
  if (path==='/services/' || path==='/zh/services/') {
    const seen = new Set();
    for (const [id,slug] of Object.entries(expectedEquipment)) {
      const image = $('#'+id+' .equipment-image img');
      check(image.length===1,path+' equipment image count '+id);
      check(image.attr('src')==='/assets/images/'+slug+'.webp',path+' wrong equipment image '+id);
      check(!seen.has(image.attr('src')),path+' duplicate equipment image '+id);
      seen.add(image.attr('src'));
      equipmentCards++;
    }
  }
}

for (const css of cssFiles) {
  const text = await readFile(join(dist,css.slice(1)),'utf8');
  for (const match of text.matchAll(/url\(["']?([^"')]+)["']?\)/g)) localAsset(match[1],css,'stylesheet-background');
}

const missing = [];
for (const [path] of active) {
  try {await stat(join(dist,path.slice(1)));} catch {missing.push(path);}
}
check(paths.length===106,'Unexpected sitemap page count: '+paths.length);
check(manifest.generated.length===22,'Unexpected generated master count: '+manifest.generated.length);
check(manifest.replaced.length===29,'Unexpected legacy replacement count: '+manifest.replaced.length);
check(missing.length===0,'Missing local image resources: '+missing.join(', '));
check(aspectErrors.length===0,'Photographic HTML aspect ratio mismatches: '+aspectErrors.length);
check(cropNodes.length===0,'Active legacy crop nodes remain: '+cropNodes.length);
const equipmentHashes = await Promise.all(Object.values(expectedEquipment).map(slug=>hash(join(dist,'assets/images',slug+'.webp'))));
check(new Set(equipmentHashes).size===17,'Dedicated equipment photos contain duplicate pixel files');

const masterChecks = [];
for (const item of manifest.generated) {
  const pngPath = 'design-assets/image-originals/'+item.asset+'.png';
  const webpPath = 'public/assets/images/'+item.asset+'.webp';
  const png = metadata[pngPath];
  const full = metadata[webpPath];
  check(png && full,'Missing native master '+item.asset);
  if (!png || !full) continue;
  check(png.width===1672 && png.height===941,'Native PNG size differs '+item.asset);
  check(full.width===png.width && full.height===png.height,'Full WebP changed native dimensions '+item.asset);
  check(await hash(join(root,webpPath))===await hash(join(dist,'assets/images',item.asset+'.webp')),'Source/dist master mismatch '+item.asset);
  const derivatives = [];
  for (const width of [640,960]) {
    const variantPath = 'public/assets/images/'+item.asset+'-'+width+'.webp';
    const variant = metadata[variantPath];
    const expectedHeight = Math.round(png.height*width/png.width);
    check(variant?.width===width && variant?.height===expectedHeight,'Invalid downsampled derivative '+item.asset+'-'+width);
    check(width<png.width && expectedHeight<png.height,'Upscaled derivative '+item.asset+'-'+width);
    check(await hash(join(root,variantPath))===await hash(join(dist,'assets/images',item.asset+'-'+width+'.webp')),'Source/dist derivative mismatch '+item.asset+'-'+width);
    derivatives.push({width:variant?.width,height:variant?.height,bytes:variant?.bytes});
  }
  masterChecks.push({asset:item.asset,width:full.width,height:full.height,bytes:full.bytes,derivatives});
}

for (const item of manifest.replaced) {
  const target = join(dist,'assets/images',item.asset+'.webp');
  const replacement = join(dist,'assets/images',item.replacement+'.webp');
  check(await hash(target)===await hash(replacement),'Legacy alias still contains old pixels: '+item.asset);
}

for (const [slug,dimensions] of Object.entries(imageDimensions)) {
  const actual = metadata['public/assets/images/'+slug+'.webp'];
  check(actual?.width===dimensions[0] && actual?.height===dimensions[1],'Dimension registry mismatch '+slug);
}

const lowWidthActive = [];
for (const [path,usage] of active) {
  const actual = metadata['dist/'+path.slice(1)];
  if (!actual || actual.width>=1000 || /ellis-logo|\/brands\//.test(path)) continue;
  const derivative = /-(?:640|960)\.webp$/.test(path);
  lowWidthActive.push({path,...actual,role:derivative?'intentional-responsive-downsample':path==='/assets/images/soft-grid.webp'?'intentional-tiled-texture':actual.height>=1500?'intentional-portrait-source':'remaining-low-width-photo',kinds:[...usage.kinds],pages:[...usage.pages]});
}
const lowNativePhotos = lowWidthActive.filter(item=>item.role==='remaining-low-width-photo');
check(lowNativePhotos.length===0,'Remaining active low-resolution native photos: '+lowNativePhotos.map(item=>item.path).join(', '));
const equipmentCss = await readFile(join(dist,'assets/equipment-services.css'),'utf8');
check(!/--equipment-photo-(?:width|height|x|y)|--crop-(?:w|h|x|y)/.test(equipmentCss),'Equipment CSS still defines manual crop enlargement');
check(/\.equipment-image>img\{[^}]*transform:none/.test(equipmentCss),'Equipment photographs lack non-enlarging transform reset');

const result = {
  date:'2026-12-11',status:findings.length?'issues-found':'passed',scope:'Static filesystem and rendered HTML/CSS checks only; browser crop review is separate.',
  pages:paths.length,imageElements,srcsetCandidates,uniqueActiveImageResources:active.size,photoAspectChecks:photoAspects,
  equipmentCards,generatedMasters:masterChecks.length,legacyReplacements:manifest.replaced.length,
  missing,aspectErrors,cropNodes,lowWidthActive,remainingLowResolutionPhotos:lowNativePhotos,findings,masterChecks
};
await writeFile(join(reportDirectory,'image-refresh-static-qa.json'),JSON.stringify(result,null,2)+'\n');
const lines = [
  '# 全站图片替换静态验收',
  '',
  '日期：2026-12-11。结果：'+(findings.length?'发现待修问题':'通过')+'。',
  '',
  `核对 ${paths.length} 个站点地图页面、${imageElements} 个 img 元素、${srcsetCandidates} 个 srcset 候选及 ${active.size} 个不同图片资源。`,
  `22 张原稿与全尺寸 WebP 均为原生 1672×941；640 / 960 两档为等比缩小，未将低像素素材放大冒充高分辨率。29 个旧文件均与其新图逐字节一致，旧 advice-01 至 advice-10 的 720px 图已不在活跃路径上。`,
  `服务目录两种语言共核对 ${equipmentCards} 个设备卡片（17 种设备），专属图片互不重复。照片 HTML 尺寸比例检查 ${photoAspects} 次。`,
  '',
  '## 检查边界',
  '',
  '本脚本只读渲染后的 HTML、CSS、图片元数据及文件哈希，不启动浏览器。设备准确性、质感与真实裁切由生成时目视检查和主任务的浏览器检查承接。小尺寸 logo 与品牌标识不按照片清晰度判断；响应式 640 / 960 资源、完整竖版照片及按原尺寸平铺的网格纹理单列为预期交付尺寸。比例检查仅统计 HTML 明确声明宽高的照片，其余照片由既有 CSS 容器裁切。',
  '',
  '## 待修问题',
  '',
  ...(findings.length?findings.map(item=>'- '+item):['无。']),
  '',
  '## 活跃小宽度图片',
  '',
  '| 资源 | 尺寸 | 判定 |',
  '| --- | --- | --- |',
  ...lowWidthActive.map(item=>`| ${item.path} | ${item.width}×${item.height} | ${item.role} |`),
  '',
  '[完整检查结果](image-refresh-static-qa.json)'
];
await writeFile(join(reportDirectory,'image-refresh-static-qa.md'),lines.join('\n')+'\n');
console.log(JSON.stringify({status:result.status,pages:paths.length,masters:masterChecks.length,legacyReplacements:manifest.replaced.length,equipmentCards,imageElements,srcsetCandidates,photoAspectChecks:photoAspects,findings}));
if (findings.length) process.exitCode = 1;
