import { img, t } from './content.ts';
import type { Locale, Text } from './content.ts';
import { link, value } from './layout.ts';
import type { Page } from './pages.ts';
import { imageDimensions } from './image-dimensions.ts';
import { aboutStory } from './about-story.ts';

const entityLines = ['ELLIS','SERVICES GROUP','PTY LTD'];
const entity = entityLines.join(' ');
const abn = '96 645 821 745';
const acn = '645 821 745';
const abrRecord = 'https://abr.business.gov.au/ABN/View?id=96645821745';

type Photo = { name: string; width: number; height: number; alt: Text };

const photos = {
  home: {name:'residential-scene',width:1100,height:820,alt:['Wall-mounted air conditioner in a residential living room','住宅客厅里的壁挂式空调']},
  commercial: {name:'home-cover-commercial',width:1220,height:813,alt:['Office reception area with a ceiling cassette air conditioner','设有吸顶空调的办公室接待区']},
  industrial: {name:'home-cover-industrial',width:1220,height:813,alt:['Rooftop industrial chillers and associated pipework','屋顶工业冷水机组与相连管路']},
  bridge: {name:'home-scene-industrial',width:1672,height:941,alt:['Central HVAC plant pumps and pipework','中央暖通机房的水泵和管路']}
} satisfies Record<string, Photo>;

const environments: readonly {photo: Photo; label:Text; title:Text; description:Text}[] = [
  {photo:photos.home,label:['Homes and apartments','住宅与公寓'],title:['Spaces people live in','照顾日常生活的空间'],description:['Comfort, noise, appearance and protection of the interior matter alongside the household’s daily routine.','我们把舒适度、噪声、外观、室内保护和家庭作息一起纳入判断。']},
  {photo:photos.commercial,label:['Commercial buildings','商业楼宇'],title:['Buildings that stay open','需要兼顾营业的建筑'],description:['We consider tenant needs, opening hours, zone performance, asset records and site access.','我们考虑租户需求、营业时段、分区表现、资产记录和进场安排。']},
  {photo:photos.industrial,label:['Industry and central plant','工业设施与中央机房'],title:['Sites that rely on continuity','重视连续运行的环境'],description:['Central equipment, water circuits, backup capacity, shutdown windows and control feedback affect dependable operation.','我们关注主机、水路、备用能力、停机窗口及控制反馈对可靠运行的影响。']}
];

const facts: readonly [Text,Text][] = [
  [['Legal entity','注册公司名称'],[entity,entity]],
  [['Entity type','实体类型'],['Australian private company','澳大利亚私人有限公司']],
  [['ABN','ABN'],[abn,abn]],
  [['ACN','ACN'],[acn,acn]],
  [['ABN status','ABN 状态'],['Active from 11 November 2020','自 2020 年 11 月 11 日起有效']],
  [['GST status','GST 状态'],['Registered from 11 November 2020','自 2020 年 11 月 11 日起登记']]
];

function picture(photo: Photo, locale: Locale, eager = false) {
  const [width,height] = imageDimensions[photo.name];
  return `<img src="${img(photo.name)}" width="${width}" height="${height}" alt="${value(photo.alt,locale)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

function eyebrow(label: Text, locale: Locale) {
  return `<p class="eyebrow">${value(label,locale)}</p>`;
}

function chapter(number: string, label: Text, locale: Locale) {
  return `<div class="section-no" aria-hidden="true">${number}</div>${eyebrow(label,locale)}`;
}

const credentialRecordIcons = ['building-estate','layers-intersect','id','file-description','calendar-check','percentage'];

function credentialIcon(name: string, modifier = '') {
  const className = ['credential-icon',modifier].filter(Boolean).join(' ');
  return `<img class="${className}" src="/assets/icons/about-${name}.svg" width="24" height="24" alt="" aria-hidden="true">`;
}

function companyCredentials(locale: Locale) {
  return `<section class="credentials" id="credentials" data-nav-tone="light" aria-labelledby="credentials-title">
    <img class="credentials-architecture" src="${img('about-credentials-architecture')}" width="1672" height="941" alt="" aria-hidden="true" fetchpriority="high" decoding="async">
    <div class="wrap">
      <header class="credentials-head">
        ${eyebrow(['Company information','企业资料'],locale)}
        <h1 id="credentials-title" class="serif">${value(['Company registration & insurance','企业登记与保险保障'],locale)}</h1>
        <p class="credentials-lead">${value(['Company registration details and public liability cover for Ellis Services Group, presented clearly for clients and project partners.','Ellis Services Group 的公司登记与商业责任险资料，为客户及合作伙伴提供清楚的企业信息。'],locale)}</p>
      </header>
      <div class="credentials-card">
        <div class="credential-identity">
          <div class="credential-brand">
            <img class="credential-logo" src="${img('ellis-logo')}" width="56" height="56" loading="lazy" decoding="async" alt="${value(['Ellis Services Group logo','Ellis Services Group 标识'],locale)}">
            <small>${value(['Company registration','企业登记'],locale)}</small>
          </div>
          <h3>${entityLines.map(line=>`<span class="credential-entity-line">${line}</span>`).join(' ')}</h3>
          <div class="credential-status">
            <span>${credentialIcon('check','credential-status-icon')}${value(['ABN active','ABN 有效'],locale)}</span>
            <span>${credentialIcon('check','credential-status-icon')}${value(['GST registered','GST 已登记'],locale)}</span>
          </div>
          <a class="fact-link" href="${abrRecord}" target="_blank" rel="noopener noreferrer" aria-label="${value(['View official ABN record (opens in a new tab)','查看官方 ABN 记录（在新标签页中打开）'],locale)}">${value(['View official ABN record ↗','查看官方 ABN 记录 ↗'],locale)}</a>
        </div>
        <div class="credential-insurance">
          ${credentialIcon('shield-check','credential-insurance-icon')}
          <small>${value(['Public liability insurance','商业责任险'],locale)}</small>
          <strong>${value(['A$20 million','2,000万澳元'],locale)}</strong>
          <span>${value(['Cover amount','保额'],locale)}</span>
        </div>
        <div class="credential-record-stack"><dl class="credential-records">${facts.map(([label,detail],index)=>{
          const text = value(detail,locale);
          const record = label[0] === 'ABN'
            ? `<a href="${abrRecord}" target="_blank" rel="noopener noreferrer" aria-label="${value([`${abn} — official ABN record (opens in a new tab)`,`${abn} — 官方 ABN 记录（在新标签页中打开）`],locale)}">${text}</a>`
            : text;
          return `<div class="credential-record" data-row-index="${index + 1}"><dt>${credentialIcon(credentialRecordIcons[index],'credential-record-icon')}<span>${value(label,locale)}</span></dt><dd>${record}</dd></div>`;
        }).join('')}</dl></div>
      </div>
    </div>
  </section>`;
}

function buildingEnvironments(locale: Locale) {
  return `<section class="environments" id="environments" data-nav-tone="light" aria-labelledby="environments-title">
    <div class="wrap">
      <div class="environments-head"><div>${chapter('03',['Buildings we understand','我们熟悉的建筑环境'],locale)}</div><div>
        <h2 id="environments-title" class="serif">${value(['Different spaces carry','不同空间，意味着'],locale)}<br>${value(['different responsibilities.','不同的责任。'],locale)}</h2>
        <p>${value(['We account for the demands of living, trading and keeping a facility running while work is planned.','我们考虑居住、营业和持续运行带来的实际限制。'],locale)}</p>
      </div></div>
      <div class="environment-grid">${environments.map(item=>`<article class="environment">${picture(item.photo,locale)}<div class="environment-copy"><small>${value(item.label,locale)}</small><h3>${value(item.title,locale)}</h3><p>${value(item.description,locale)}</p></div></article>`).join('')}</div>
    </div>
  </section>`;
}

function footerBridge(locale: Locale) {
  return `<section class="footer-bridge" data-nav-tone="dark" aria-labelledby="about-next-title">
    <div class="wrap"><div class="bridge-panel">
      ${picture(photos.bridge,locale)}
      <div class="bridge-copy"><h2 id="about-next-title" class="serif">${value(['Talk with us about your building.','和我们聊聊您的建筑与设备。'],locale)}</h2>
        <div class="bridge-actions">${link(['View our services →','查看服务范围 →'],'/services/',locale,'btn btn-orange')}${link(['Contact the Ellis team →','联系 Ellis 团队 →'],'/contact/',locale,'btn btn-line')}</div>
      </div>
    </div></div><div class="flow-line" aria-hidden="true"></div>
  </section>`;
}

export function buildAboutPage(locale: Locale): Page {
  return {
    path:'/about/',
    title:t(['About Our Melbourne Air Conditioning & HVAC Team','关于我们｜墨尔本专业空调团队'],locale),
    description:t(['Discover the property-care story behind Ellis Services Group, our approach to Melbourne air conditioning and HVAC services, and our company registration and insurance information.','了解 Ellis Services Group 从墨尔本物业维修走来的品牌故事、空调与暖通服务方式，以及公司登记与保险资料。'],locale),
    image:'about-credentials-architecture',
    html:`<div class="about-editorial">${companyCredentials(locale)}${aboutStory(locale)}${buildingEnvironments(locale)}${footerBridge(locale)}</div>`
  };
}
