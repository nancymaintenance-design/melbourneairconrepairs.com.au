import { adviceArticles, adviceAudiences, adviceClusters, articlePath } from './advice-data.ts';
import type { AdviceArticle } from './advice-data.ts';
import { brand, img, ownerPath, owners, route, t } from './content.ts';
import type { Locale, Text } from './content.ts';
import { equipment } from './equipment-data.ts';
import { faqForGuide } from './faq-data.ts';
import { imageDimensions } from './image-dimensions.ts';
import { escape, link, ownerCards, value } from './layout.ts';
import type { Page } from './pages.ts';
import { serviceAreaPath, serviceAreas } from './service-areas-data.ts';
import { equipmentDetailPath, equipmentServiceSlugs } from './service-destinations.ts';
import type { AdviceSource } from './advice-research-types.ts';
import { articleRevisionFor, seriesRevisionFor } from './advice-research.ts';

type EditorialSection = { heading: Text; copy: Text };
type Source = AdviceSource;
interface AdviceSeries {
  slug: string;
  title: Text;
  heading: Text;
  summary: Text;
  image: string;
  alt: Text;
  imageSize: readonly [number, number];
  bullets: readonly Text[];
  sections: readonly EditorialSection[];
  ownerSlugs: readonly string[];
  guides: readonly string[];
  sources: readonly Source[];
  updatedAt:string;
}

const section = (heading: Text, copy: Text) => ({ heading, copy });

const systemSeries: readonly Omit<AdviceSeries, 'imageSize'|'updatedAt'>[] = [
  {
    slug:'split-systems',
    title:['Residential split systems','住宅分体系统'],
    heading:['How a residential split system works','住宅分体空调怎样制冷、制热和排水？'],
    summary:['A wall-mounted split system moves heat between the indoor and outdoor units through a refrigerant circuit. The indoor fan moves room air across the coil. During cooling, the drain carries away moisture that collects on that coil.','壁挂式分体空调通过冷媒在室内外搬运热量。室内风机让空气经过盘管，制冷时盘管析出的水则由接水盘和排水管导走。理解这三个环节，有助于区分送风弱、制冷差和滴水。'],
    image:'home-detail-residential',
    alt:['Inside a wall-mounted air conditioner showing the filter, coil, fan and drain','壁挂式空调室内机内部的滤网、盘管、风轮与排水口'],
    bullets:[['Follow room air through the filter and coil','从回风滤网看到盘管和风轮'],['Trace where condensate leaves the indoor unit','了解冷凝水从哪里排出'],['Separate airflow, drainage and refrigeration symptoms','区分风量、排水和冷媒回路问题']],
    sections:[
      section(['The indoor and outdoor components','室内机与室外机有哪些部件？'],['Inside, the return-air filter sits ahead of the coil and fan. The coil exchanges heat with the room air. The drain tray captures water dripping off the coil. Outside, the compressor, outdoor coil and fan work together to move heat through the refrigerant circuit.','室内回风先通过滤网，再与盘管换热，由风轮送回房间。接水盘收集盘管上的冷凝水。室外机的压缩机、盘管和风机共同维持冷媒循环与室外换热。']),
      section(['What changes between cooling and heating','制冷与制热时，哪些环节会变化？'],['In cooling mode, the indoor coil absorbs room heat and the outdoor unit rejects it. A reverse-cycle model can reverse that heat transfer in heating mode. In a multi-split system, several indoor units share one outdoor unit. Knowing whether one head or several heads are affected helps define where we look.','制冷时室内盘管吸热，室外机将热量排到室外。冷暖机型切换到制热后会反向搬运热量。多联分体机由多台室内机共用同一台室外机。确认一台还是多台室内机有异常，有助于缩小检查范围。']),
      section(['How symptoms help narrow the search','滴水、风量不足和不制冷分别提示什么？'],['Light airflow, warm discharge air and visible water are different clues. We first confirm the operating mode, affected head and when the issue starts. For water indoors, we trace where it appears and check the drain route and signs of coil icing. For poor cooling, we assess airflow and whether the outdoor unit is operating before evaluating the refrigeration circuit.','风量偏弱、出风不凉和室内滴水提供不同线索。我们先确认运行模式、受影响的室内机，以及问题出现的时点。滴水时检查水迹、排水路径和盘管结冰迹象。制冷差时先评估风量和室外机运行，再检查冷媒回路。']),
      section(['What makes maintenance, repair or replacement worthwhile','清洗、维修和换机怎么判断？'],['Maintenance addresses accessible dirt and helps us identify deteriorating parts. A confirmed drain, fan or sensor fault calls for a targeted repair. For recurring faults on older units, we compare part availability, the condition of both units and the compatibility of the power supply, pipework and drainage before quoting a changeover.','例行保养可处理可及位置的积尘，也能发现部件老化。确认是排水、风机或传感器故障后，再针对故障点维修。老旧设备反复发生故障时，我们会核对零件供应和内外机状态，同时考虑供电、冷媒管和排水能否用于换新方案。']),
      section(['Planning for a floor console split system','低位落地式分体机的安装条件'],['When high wall space is limited, check whether the proposed low position leaves the return and supply grilles clear of furniture. In a shallow recess or an old heater opening, compare the dimensions and clearances with the installation manual. Check filter access, the refrigerant pipe and condensate routes, and the outdoor unit position before selecting a model.','高处墙面空间有限时，可评估低位安装。先确认家具会不会挡住回风和出风。若考虑利用壁龛或旧暖炉位置，应按机型安装手册核对洞口尺寸和所需间距，再确认滤网能否取出、冷媒管和排水怎么走，以及室外机放在哪里。'])
    ],
    ownerSlugs:['residential-hvac','repairs','maintenance'],
    guides:['dripping','split-system-not-cooling','split-system-service-checklist','repair-replace'],
    sources:[
      {label:['Australian Government · Heating and cooling','澳大利亚政府能源指南 · 供暖与制冷'],url:'https://www.energy.gov.au/households/heating-and-cooling'},
      {label:['Mitsubishi Electric Australia · Floor console models','三菱电机澳洲 · 低位落地式机型'],url:'https://www.mitsubishielectric.com.au/products/residential/air-conditioners/floor-console-air-conditioners/'}
    ]
  },
  {
    slug:'commercial-airside',
    title:['Commercial air-side systems','商业空气侧系统'],
    heading:['How commercial air reaches each zone','商业楼宇的空调怎样把空气送到各个区域？'],
    summary:['Commercial air-side equipment conditions and distributes air through shared ducts or local terminals. The layout determines whether a room fault starts at a local unit, a branch damper or a central air handling unit.','商业楼宇可由空气处理机组集中送风，也可由风机盘管、吸顶机等末端调节局部区域。投诉涉及多少房间、这些房间是否共用设备，是区分局部故障与上游问题的起点。'],
    image:'home-detail-commercial',
    alt:['Commercial ceiling cassette, exposed ductwork and insulated connecting pipes','商业场所的天花吸顶机、风管与保温连接管路'],
    bullets:[['Identify the rooms that share a unit or branch','先确认各房间共用哪台机组或风管支路'],['Distinguish a local terminal from a common supply problem','区分局部末端与公共送风问题'],['Assess the air path, fan, dampers and controls together','结合风路、风机、风阀和控制检查']],
    sections:[
      section(['Central air handlers and local terminals','空气处理机组和末端设备怎么区分？'],['An air handling unit (AHU) can filter air, adjust its temperature and send it through ducts. A fan coil unit (FCU) usually serves a local area by moving room air across a coil. A ceiling cassette describes the shape and location of an indoor unit. We use the equipment label and connecting pipework to identify a refrigerant or water-based system.','空气处理机组（AHU）可以过滤、调温，再通过风管向多个区域送风。风机盘管（FCU）通常靠风机让局部房间的空气经过盘管换热。吸顶机描述的是吊顶内的末端形态，我们会按设备铭牌及连接管路确认它属于冷媒系统还是水系统。']),
      section(['How airflow and temperature are controlled','风量与温度如何受控？'],['A fan creates airflow. Filters, coils, ducts and dampers affect resistance along the path. Where zoning controls are fitted, dampers or local fans adjust the flow as room demand changes. Depending on the design, valves or refrigerant controls then govern how much heat the coil adds or removes.','风机提供送风动力，滤网、盘管、风管和风阀都会影响风路阻力。有分区控制的系统会按负荷调整风阀或末端风机。盘管换热量则按设计由水阀或冷媒控制部件调节。']),
      section(['One area or several areas?','单区与多区同时异常，检查重点是什么？'],['When several rooms on one AHU are affected together, we compare the fan command and run status, filter condition and common duct readings. If just one zone is affected, we focus on its terminal, branch damper, controller or sensor. Where there is dripping, we also check the coil’s condensate collection, insulation and drain path.','若同一空气处理机组的多个房间同时异常，我们会核对风机指令和实际运行、滤网状态及公共风管测点。若问题集中在一个分区，则检查该区域的末端、支路风阀、控制器或传感器。出现滴水时还需核对盘管接水、保温和排水路径。']),
      section(['When to clean, repair or recommission','什么情况下该保养、维修或重新调试？'],['Dirty filters or coils can require maintenance. A failed fan, actuator or sensor needs targeted repair and verification. If complaints follow a fit-out or a change to occupancy, we compare the current usage and air distribution with the design before deciding if balancing, commissioning or equipment changes are appropriate.','滤网或盘管脏堵属于维保范围。风机、执行器或传感器损坏后，需要针对性维修并验证运行。装修或使用方式改变后出现投诉，我们会对照设计与当前使用需求、风量分布，再判断是否要做平衡调试或改动设备。'])
    ],
    ownerSlugs:['commercial-hvac','optimisation','maintenance'],
    guides:['packaged-vs-ducted-split','ahu-airflow-troubleshooting','fcu-leaking-water','cassette-leak','office-fitout-hvac-planning'],
    sources:[{label:['U.S. National Renewable Energy Laboratory · Air handling unit checklist','美国国家可再生能源实验室 · 空气处理机组检查参考'],url:'https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/Air%20Handling%20Unit%20Checklist.pdf'}]
  },
  {
    slug:'water-and-controls',
    title:['Water systems and building controls','水系统与楼控'],
    heading:['How chilled water, pumps and building controls work together','冷水机组、水泵与楼控如何协同？'],
    summary:['A chiller cools the water, pumps circulate it to coils and the building management system supervises the sequence. Checking equipment status against water temperature and differential pressure helps the site team distinguish plant faults from distribution or control problems.','冷水机组负责制冷，水泵把冷冻水输送到末端盘管，楼宇管理系统监控设备联动。把实际设备状态与水温、压差对照，有助于判断问题出在主机、输配还是控制。'],
    image:'home-detail-industrial',
    alt:['Two plant-room pumps connected to copper pipework, a coil and a control panel','机房内连接铜管的双泵、换热盘管和控制柜'],
    bullets:[['Follow chilled water from plant to terminal coils','沿冷冻水从机房追踪到末端盘管'],['Compare pump feedback with pressure and temperature readings','把水泵反馈与压差和水温对照'],['Use BMS trends to connect alarms with equipment behaviour','用楼控趋势把报警与设备运行关联起来']],
    sections:[
      section(['Chillers, pumps, valves and coils','主机、水泵、阀门与盘管各负责什么？'],['A chiller removes heat from the circulating water. Pumps maintain flow through the distribution network, and valves regulate flow through terminal coils as demand changes. Those coils pass heat between room air and water. Plant may have separate chilled, heating hot water and condenser loops, each with its own purpose.','冷水机组从循环水中移走热量，水泵维持输配网络循环，阀门按需求调节通过末端盘管的流量。盘管在水与空气之间换热。部分机房另有供暖热水或冷却水回路，各回路用途不同。']),
      section(['What the BMS can tell us','楼控数据能说明哪些问题？'],['The building management system (BMS) can record commands, measured temperatures, pressure readings and equipment feedback. A variable speed drive (VSD) may change a pump’s speed in response to a control signal. A trend helps us compare demand, command and response over time, alongside readings taken at the equipment.','楼宇管理系统（BMS）可记录指令、水温、压力和设备反馈。变频驱动器（VSD）可按控制信号调整泵速。趋势图有助于比较需求、指令与实际响应，我们还会用机组侧的读数核对楼控数据。']),
      section(['Tracing poor cooling or low differential pressure','制冷不足或压差偏低怎么定位？'],['We first establish which areas are affected and which plant is enabled. We compare supply and return water temperatures, pressure at the relevant points and pump command versus actual run status. If the central readings look normal, we look for local valve, coil or airflow issues. A pressure alert or alarm provides a starting point for these checks.','我们先确认受影响区域和当前投入的设备，再对照供回水温度、相关测点压差，以及水泵指令与实际状态。机房读数正常时，可进一步查末端阀门、盘管或风量。压差告警和设备报警是排查线索。']),
      section(['Planning maintenance, repairs and changeovers','维保、维修与换新如何安排？'],['A planned service can track repeat alarms and changes in plant operation. Repairs may focus on a verified pump seal, sensor, valve or drive. For larger replacements we coordinate permitted shutdown periods, temporary service requirements, control interfaces and the commissioning checks needed before handing the system back.','计划维保可跟踪反复报警和运行变化。维修应针对已确认的泵密封件、传感器、阀门或变频驱动设备故障。较大范围换新还要协调允许停机的时段、临时供冷需求、控制接口及交付前的调试和验收。'])
    ],
    ownerSlugs:['industrial-hvac','optimisation','maintenance'],
    guides:['chilled-water','pump-room','bms','chiller-planned-maintenance','heat-pump-chiller-not-heating'],
    sources:[{label:['U.S. Department of Energy · Building energy management and equipment trends','美国能源部 · 楼宇能源管理与设备运行趋势'],url:'https://www.energy.gov/cmei/femp/energy-management-information-system-capabilities'}]
  }
];

export const adviceSeries:readonly AdviceSeries[]=systemSeries.map(series=>{
  const revision=seriesRevisionFor(series.slug);
  return {...series,summary:revision.excerpt,sections:revision.sections,sources:revision.sources,imageSize:imageDimensions[series.image],updatedAt:'2026-12-11'};
});

export const adviceSeriesPath = (slug: string) => `/advice/systems/${slug}/`;

export function adviceReadingTime(article:Pick<AdviceArticle,'excerpt'|'sections'>, locale: Locale) {
  const copy = [article.excerpt,...article.sections.map(item=>item.copy)].map(item=>t(item,locale)).join(' ');
  const characters = copy.match(/\p{Script=Han}/gu)?.length ?? 0;
  const otherWords = copy.replace(/\p{Script=Han}/gu,' ').match(/\p{Letter}+/gu)?.length ?? 0;
  const minutes = Math.max(1, Math.round(otherWords / 220 + characters / 380));
  return locale === 'en' ? `${minutes} min read` : `${minutes} 分钟阅读`;
}

const topicLabel = ['HVAC Insights','暖通资讯'] as const;
const faqLabel = ['Related FAQs','相关常见问题'] as const;
const homepageLink = ['Home','首页'] as const;

function breadcrumbs(locale:Locale) {
  return `<nav class="advice-detail-breadcrumb" aria-label="${value(['Breadcrumb','当前位置'],locale)}"><ol>
    <li>${link(homepageLink,'/',locale)}</li><li>${link(topicLabel,'/advice/',locale)}</li>
  </ol></nav>`;
}

function cover(image:string, alt:Text, size:readonly [number,number], locale:Locale) {
  const [width,height] = size;
  return `<figure class="advice-detail-cover"><img src="${img(image)}" alt="${value(alt,locale)}" width="${width}" height="${height}" fetchpriority="high" decoding="async"></figure>`;
}

interface HeaderActions {servicePath:string;serviceLabel:Text;enquiry:string;enquiryLabel:Text}

function editorialTitle(heading:Text,locale:Locale) {
  const title=t(heading,locale);
  const comma=locale==='zh'?title.indexOf('，'):-1;
  return comma>0?`<span>${escape(title.slice(0,comma+1))}</span><span>${escape(title.slice(comma+1))}</span>`:escape(title);
}

function contentHeader(locale:Locale, heading:Text, summary:Text, category:string, metadata:string, visual:string, actions:HeaderActions) {
  const longTitle=t(heading,locale).length>(locale==='zh'?32:76);
  return `<header class="advice-detail-hero" data-nav-tone="dark"><div class="wrap">
    ${breadcrumbs(locale)}<div class="advice-detail-hero-inner"><div class="advice-detail-lead"><p class="eyebrow advice-detail-category">${category}</p>
      <h1 class="display" data-title-length="${longTitle?'long':'regular'}">${editorialTitle(heading,locale)}</h1><p class="advice-detail-answer">${value(summary,locale)}</p>
    </div>${visual}</div>
    <div class="advice-detail-information">${metadata}${link(actions.serviceLabel,actions.servicePath,locale,'advice-detail-service-context')}${link(actions.enquiryLabel,actions.enquiry,locale,'btn-primary advice-detail-enquiry')}</div>
  </div></header>`;
}

function tableOfContents(items: readonly {id:string; heading:Text}[], locale: Locale) {
  const title = value(['In this guide','本文目录'],locale);
  const chapters=items.filter(item=>item.id.startsWith('section-'));
  const further=items.filter(item=>!item.id.startsWith('section-'));
  const contents = `<nav aria-label="${title}"><ol>${chapters.map((item,index)=>`<li><a href="#${item.id}"${index===0?' aria-current="location"':''}><span class="advice-detail-toc-number" aria-hidden="true">${String(index+1).padStart(2,'0')}</span><span>${value(item.heading,locale)}</span></a></li>`).join('')}</ol>${further.length?`<p class="advice-detail-toc-extra-label">${value(['Further reading','延伸阅读'],locale)}</p><ul class="advice-detail-toc-extra">${further.map(item=>`<li><a href="#${item.id}">${value(item.heading,locale)}</a></li>`).join('')}</ul>`:''}</nav>`;
  return `<aside class="advice-detail-toc"><p class="advice-detail-toc-title">${title}</p>${contents}</aside>
    <details class="advice-detail-toc-mobile"><summary>${title}</summary>${contents}</details>`;
}

function contentSections(sections: readonly EditorialSection[], extra:readonly {id:string;heading:Text}[], tail:string, locale:Locale) {
  const segments = sections.map((item,index)=>({ ...item,id:`section-${index + 1}` }));
  return `<div class="advice-detail-reading" data-nav-tone="light"><div class="wrap advice-detail-grid">${tableOfContents([...segments,...extra],locale)}
    <div class="advice-detail-copy">${segments.map(item=>`<section class="advice-detail-chapter" id="${item.id}"><h2>${value(item.heading,locale)}</h2>${t(item.copy,locale).split(/\n\s*\n/).map(paragraph=>`<p>${escape(paragraph)}</p>`).join('')}</section>`).join('')}${tail}</div>
  </div></div>`;
}

function relatedArticles(articles:readonly AdviceArticle[], locale:Locale) {
  if (!articles.length) return '';
  return `<ul class="advice-detail-related-list">${articles.map(article=>`<li>
    <a href="${route(articlePath(article),locale)}"><span>${value(article.title,locale)}</span><span aria-hidden="true">↗</span></a>
    <small>${value(adviceClusters[article.cluster],locale)} <span aria-hidden="true">·</span> ${escape(adviceReadingTime(article,locale))}</small>
  </li>`).join('')}</ul>`;
}

function relatedQuestions(questions: ReturnType<typeof faqForGuide>, locale: Locale) {
  if (!questions.length) return '';
  return `<section id="article-questions"><h2>${value(faqLabel,locale)}</h2>
    <ul class="advice-detail-related-list">${questions.map(item=>`<li>${link(item.question,'/faq/#' + item.id,locale)}</li>`).join('')}</ul>
    ${link(['See all FAQs ↗','查看全部常见问题 ↗'],'/faq/',locale,'advice-detail-text-link')}
  </section>`;
}

function selectRelated(article: AdviceArticle) {
  const affinity = (item: AdviceArticle) => Number(item.audience === article.audience) * 2 + Number(item.cluster === article.cluster) + Number(item.owner === article.owner) + Number(item.systems.some(system=>article.systems.some(own=>t(own,'en') === t(system,'en')))) * 4;
  return adviceArticles.filter(item=>item.slug !== article.slug).sort((a,b)=>affinity(b) - affinity(a)).slice(0,3);
}

function enquiryPath(article:AdviceArticle) {
  const service=article.owner.endsWith('-hvac')?(article.issue==='airflow'?'optimisation':article.issue?'repairs':'installation'):article.owner;
  const params = new URLSearchParams({article:article.slug,audience:article.audience,service});
  const system = equipment.find(item=>item.id === article.systemId);
  if (system) params.set('system',system.id);
  else params.set('system','not-sure');
  if (article.issue) params.set('issue',article.issue);
  return `/contact/?${params.toString()}#enquiryForm`;
}

function articlePage(article:AdviceArticle, locale:Locale): Page {
  const opening = articleRevisionFor(article.slug).opening ?? article.excerpt;
  const {title,excerpt,owner,image,alt,sections,updatedAt} = article;
  const displayDate = new Intl.DateTimeFormat(locale === 'en' ? 'en-AU' : 'zh-CN',{dateStyle:'long',timeZone:'UTC'}).format(new Date(`${updatedAt}T00:00:00Z`));
  const path = articlePath(article);
  const provider = owners.find(item=>item.slug === owner);
  const servicePath = article.systemId && equipmentServiceSlugs[article.systemId] ? equipmentDetailPath(article.systemId) : provider ? ownerPath(owner) : '/services/';
  const serviceActions = article.slug==='packaged-vs-ducted-split'
    ? link(['Commercial ducted split services ↗','商用风管分体服务 ↗'],equipmentDetailPath('commercial-ducted'),locale,'btn-primary')+link(['Rooftop packaged services ↗','屋顶整体机服务 ↗'],equipmentDetailPath('rooftop'),locale,'btn-ghost')
    : link(['View the service ↗','查看对应服务 ↗'],servicePath,locale,'btn-primary');
  const areas = serviceAreas.filter(area=>article.areaIds.includes(area.id) || article.areaIds.includes(area.slug));
  const metadata = `<ul class="advice-detail-meta">
    <li>${escape(brand)}</li><li>${escape(adviceReadingTime(article,locale))}</li><li>${value(['Updated','更新于'],locale)} <time datetime="${escape(updatedAt)}">${escape(displayDate)}</time></li>
  </ul>`;
  const audienceLabel:Text=article.audience==='residential'?['Residential HVAC','住宅空调']:adviceAudiences[article.audience];
  const category = `${value(adviceClusters[article.cluster],locale)} <span aria-hidden="true">/</span> ${value(audienceLabel,locale)}`;
  const questions = relatedQuestions(faqForGuide(path),locale);
  const relatedLabel = ['Related guides','相关阅读'] as const;
  const related = `<section id="related-guides"><h2>${value(relatedLabel,locale)}</h2>${relatedArticles(selectRelated(article),locale)}</section>`;
  const cta = `<section class="advice-detail-cta" aria-labelledby="advice-next-step"><p class="eyebrow">${value(['Local HVAC services','墨尔本暖通服务'],locale)}</p>
    <h2 id="advice-next-step">${value(provider?.name ?? ['Our HVAC services','我们的暖通服务'],locale)}</h2>
    ${provider ? `<p>${value(provider.intro,locale)}</p>` : ''}
    <div class="advice-detail-actions">${serviceActions}
      <a class="btn-ghost" href="${escape(route(enquiryPath(article),locale))}">${value(['Ask about your equipment ↗','询问我的设备问题 ↗'],locale)}</a></div>
  </section>`;
  const areaLabel = ['Local service areas','相关服务区域'] as const;
  const coverage = `<section id="local-coverage"><h2>${value(areaLabel,locale)}</h2><ul class="advice-detail-area-list">${areas.map(area=>`<li>${link(area.name,serviceAreaPath(area),locale)}</li>`).join('')}<li>${link(['All Melbourne areas ↗','查看全部墨尔本服务区域 ↗'],'/service-areas/',locale)}</li></ul></section>`;
  const tocTail = [
    ...(questions ? [{id:'article-questions',heading:faqLabel}] : []),
    {id:'related-guides',heading:relatedLabel},{id:'local-coverage',heading:areaLabel}
  ];
  const enquiryLabels:Partial<Record<NonNullable<AdviceArticle['issue']>,Text>>={leak:['Discuss a water leak','咨询滴水维修'],cooling:['Discuss a cooling fault','咨询制冷故障'],alarm:['Discuss an equipment alarm','咨询设备报警'],airflow:['Discuss airflow','咨询风量问题'],pump:['Discuss pump services','咨询水泵服务'],maintenance:['Discuss maintenance','咨询保养安排'],upgrade:['Discuss replacement','咨询换新方案']};
  const device=equipment.find(item=>item.id===article.systemId);
  const serviceLabel:Text=device?['View '+t(device.name,'en')+' services','查看'+t(device.name,'zh')+'服务']:['View the related service','查看对应服务'];
  const enquiryLabel:Text=article.slug==='heat-pump-chiller-not-heating'?['Discuss a heating fault','咨询供暖故障']:article.issue&&enquiryLabels[article.issue]||['Discuss your equipment','咨询设备服务'];
  const actions:HeaderActions={servicePath,serviceLabel,enquiry:enquiryPath(article),enquiryLabel};
  const html = `<article class="advice-detail advice-detail-article" data-advice-slug="${escape(article.slug)}">${contentHeader(locale,title,opening,category,metadata,cover(image,alt,imageDimensions[image],locale),actions)}${contentSections(sections,tocTail,questions + cta + related + coverage,locale)}</article>`;
  return {path,title:t(title,locale),description:t(excerpt,locale),image,html,parent:'/advice/',schema:{
    '@type':'Article',headline:t(title,locale),description:t(excerpt,locale),dateModified:updatedAt,
    articleSection:t(adviceClusters[article.cluster],locale),author:{'@type':'Organization',name:brand},publisher:{'@type':'Organization',name:brand}
  }};
}

function seriesPage(series: AdviceSeries, locale:Locale): Page {
  const path = adviceSeriesPath(series.slug);
  const related = series.guides.flatMap(slug=>adviceArticles.filter(article=>article.slug === slug));
  const guideLabel = ['Guides in this series','专题文章'] as const;
  const serviceLabel = ['Services for these systems','相关系统服务'] as const;
  const questions = relatedQuestions(faqForGuide(path),locale);
  const tail = `<section id="series-guides"><h2>${value(guideLabel,locale)}</h2>${relatedArticles(related,locale)}</section>
    <section id="series-services"><h2>${value(serviceLabel,locale)}</h2><div class="advice-detail-service-links">${ownerCards(locale,[...series.ownerSlugs])}</div></section>
    ${questions}`;
  const extra = [
    {id:'series-guides',heading:guideLabel},{id:'series-services',heading:serviceLabel},
    ...(questions ? [{id:'article-questions',heading:faqLabel}] : [])
  ];
  const seriesEquipment:Record<string,{audience:string;system:string}>={'split-systems':{audience:'residential',system:'wall-split'},'commercial-airside':{audience:'commercial',system:'vrf'},'water-and-controls':{audience:'industrial',system:'chiller'}};
  const setting=seriesEquipment[series.slug]??{audience:'commercial',system:'not-sure'};
  const seriesQuery=new URLSearchParams({...setting,source:'advice-system-'+series.slug,service:'maintenance'});
  const displayDate=new Intl.DateTimeFormat(locale==='en'?'en-AU':'zh-CN',{dateStyle:'long',timeZone:'UTC'}).format(new Date(series.updatedAt+'T00:00:00Z'));
  const metadata=`<ul class="advice-detail-meta"><li>${escape(brand)}</li><li>${escape(adviceReadingTime({excerpt:series.summary,sections:series.sections},locale))}</li><li>${value(['Updated','更新于'],locale)} <time datetime="${series.updatedAt}">${escape(displayDate)}</time></li></ul>`;
  const actions:HeaderActions={servicePath:ownerPath(series.ownerSlugs[0]),serviceLabel:['View system services','查看相关系统服务'],enquiry:'/contact/?'+seriesQuery+'#enquiryForm',enquiryLabel:['Discuss your system','咨询系统服务']};
  const hero = contentHeader(locale,series.heading,series.summary,value(['System series','系统专题'],locale),metadata,cover(series.image,series.alt,series.imageSize,locale),actions);
  const allSeries = `<aside class="advice-detail-other-series" data-nav-tone="light"><div class="wrap"><h2>${value(['Explore the other systems','了解其他空调系统'],locale)}</h2>
    <ul class="advice-detail-area-list">${adviceSeries.filter(item=>item.slug !== series.slug).map(item=>`<li>${link(item.title,adviceSeriesPath(item.slug),locale)}</li>`).join('')}</ul></div></aside>`;
  const html = `<article class="advice-detail advice-detail-series">${hero}${contentSections(series.sections,extra,tail,locale)}${allSeries}</article>`;
  return {path,title:t(series.heading,locale),description:t(series.summary,locale),image:series.image,html,parent:'/advice/',schema:{
    '@type':'CollectionPage',name:t(series.title,locale),description:t(series.summary,locale),dateModified:series.updatedAt,mainEntity:{'@type':'ItemList',itemListElement:related.map((article,index)=>({
      '@type':'ListItem',position:index + 1,name:t(article.title,locale),url:route(articlePath(article),locale)
    }))}
  }};
}

export function buildAdviceDetails(locale:Locale): Page[] {
  return [...adviceArticles.map(article=>articlePage(article,locale)),...adviceSeries.map(series=>seriesPage(series,locale))];
}
