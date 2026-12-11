import { img, ownerPath, route } from './content.ts';
import type { Locale, Text } from './content.ts';
import { adviceArticles, articlePath } from './advice-data.ts';
import { equipment } from './equipment-data.ts';
import { equipmentServicePath } from './service-destinations.ts';
import { imageDimensions } from './image-dimensions.ts';
import type { Equipment, EquipmentCategory, EquipmentSymptom, ServiceIntent } from './equipment-data.ts';
import { equipmentIssues } from './equipment-enquiry.ts';
import { escape, link, value } from './layout.ts';

const categories: {id:EquipmentCategory; eyebrow:Text; label:Text; heading:Text; description:Text; tone:string}[] = [
  {id:'residential',eyebrow:['Residential HVAC','住宅暖通'],label:['Residential','住宅'],heading:['Residential air conditioning systems','住宅空调设备'],description:['We work on single-room wall splits, multi-head systems, ducted reverse-cycle, floor consoles and evaporative coolers in Melbourne homes and apartments.','我们为墨尔本住宅与公寓提供壁挂分体、多联分体、风管冷暖空调、落地式空调及蒸发式冷风设备服务。'],tone:'light'},
  {id:'commercial',eyebrow:['Commercial HVAC','商业暖通'],label:['Commercial','商业'],heading:['Commercial air conditioning and HVAC equipment','商业空调与暖通设备'],description:['We service ceiling cassettes, VRF, commercial ducted splits, rooftop units, fan coils and building controls, with work coordinated around tenants and operating hours.','我们检修吸顶机、VRF、商用风管分体机、屋顶整体机、FCU及楼控，结合租户与营业时段安排作业。'],tone:'dark'},
  {id:'industrial',eyebrow:['Industrial and central plant','工业与中央机房'],label:['Industrial and central plant','工业与中央机房'],heading:['Industrial HVAC and central plant equipment','工业暖通与中央机房设备'],description:['We service chillers, water pumps, plant rooms, air handling units, cleanroom HVAC and air distribution. Chilled, heating and condenser water are assessed as separate circuits.','我们提供冷水机、水泵、机房维保、AHU、洁净暖通与空气输配服务，分别评估冷冻水、采暖热水及冷却水回路。'],tone:'light'}
];

const serviceTypes: {id:ServiceIntent; label:Text; heading:Text; description:Text}[] = [
  {id:'installation',label:['Installation','安装'],heading:['Installation and commissioning','安装与调试'],description:['We supply and install equipment, connect it to site services and verify operation.','我们提供设备供货安装、现场接驳及运行调试。']},
  {id:'repairs',label:['Repairs','维修'],heading:['Fault diagnosis and repairs','故障诊断与维修'],description:['We locate faults such as poor cooling, leaks or alarms before scoping the repair.','我们定位制冷不足、滴漏或报警原因，再确定维修范围。']},
  {id:'maintenance',label:['Maintenance','保养'],heading:['Routine and planned maintenance','例行与计划保养'],description:['We maintain equipment according to its operating conditions and site schedule.','我们结合设备运行状况和现场时段安排保养。']},
  {id:'replacement',label:['Replacement','更换'],heading:['Replacement and upgrades','更换与升级'],description:['We assess compatibility and coordinate changeovers with the site.','我们评估设备兼容性并协调现场换新。']},
  {id:'optimisation',label:['Optimisation','优化'],heading:['System optimisation','系统优化'],description:['We adjust airflow, zoning or controls based on what we find on site.','我们根据现场检查结果调校送风、分区或控制系统。']}
];

const categorySites: Record<EquipmentCategory, Text[]> = {
  residential:[['Houses','独立屋'],['Apartments','公寓'],['Townhouses','联排住宅'],['Renovations','翻新与扩建']],
  commercial:[['Offices','办公室'],['Retail','零售商铺'],['Hotels & healthcare','酒店与医疗'],['Multi-tenant sites','多租户物业']],
  industrial:[['Factories','工业厂房'],['Cleanrooms','洁净车间'],['Chilled & heating water','冷冻／采暖水系统'],['Central plant','中央机房']]
};

const systemBadges: Record<string, Text> = {
  'wall-split':['Single room','单房间'],'multi-split':['Multiple rooms','多房间'],ducted:['Whole-home zoning','全屋分区'],
  'floor-console':['Floor-mounted','落地布置'],bulkhead:['Concealed installation','暗藏式安装'],evaporative:['Seasonal servicing','季节性保养'],
  cassette:['Recessed ceiling','吊顶嵌入'],vrf:['Multi-zone systems','多区域系统'],'commercial-ducted':['Ducted split','风管分体'],rooftop:['Rooftop plant','屋面设备'],
  ahu:['Central air handling','集中空气处理'],fcu:['Terminal units','楼层末端'],bms:['Building controls','楼宇控制'],
  chiller:['Central plant','中央主机'],pumps:['Hydronic circuits','水系统'], 'plant-room':['Planned maintenance','计划维保'],
  cleanroom:['Controlled environments','受控环境'],'air-distribution':['Air distribution','送排风']
};

const enquirySymptoms: EquipmentSymptom[] = ['cooling','leak','airflow','alarm','pump','maintenance'];

function card(item:Equipment,index:number,locale:Locale) {
  const [width,height] = imageDimensions[item.image];
  const guide = adviceArticles.find(article=>article.systemId === item.id);
  const name = locale==='zh' ? `${value(item.name,locale)}<small lang="en-AU">${escape(item.name[0])}</small>` : value(item.name,locale);
  const tags = serviceTypes.filter(service=>item.services.includes(service.id)).map(service=>
    `<li>${link(service.label,ownerPath(service.id),locale)}</li>`
  ).join('');
  const action:Text = ['View ' + item.name[0] + ' services ↗', '查看' + item.name[1] + '服务 ↗'];
  return `<article class="equipment-card" id="${escape(item.id)}" data-equipment-card data-category="${item.category}">
    ${item.id==='ahu' ? '<span id="ahu-fcu" aria-hidden="true"></span>' : ''}
    <figure class="equipment-image" data-image="${escape(item.image)}">
      <img src="${img(item.image)}" srcset="${img(item.image+'-640')} 640w, ${img(item.image+'-960')} 960w, ${img(item.image)} ${width}w" sizes="(min-width:1530px) 480px, (min-width:1280px) calc((100vw - 84px) / 3), (min-width:821px) calc((100vw - 66px) / 2), calc(100vw - 48px)" width="${width}" height="${height}" alt="${value(item.alt,locale)}" loading="lazy" decoding="async">
      <span class="equipment-number" aria-hidden="true">${String(index + 1).padStart(2,'0')}</span>
      <figcaption>${value(item.property,locale)}</figcaption>
    </figure>
    <div class="equipment-card-content">
      <div class="equipment-card-heading"><h3 class="display"><a href="${route(equipmentServicePath(item),locale)}">${name}</a></h3><p class="equipment-property">${value(systemBadges[item.id],locale)}</p></div>
      <ul class="equipment-tags" aria-label="${value(['Our services for this system','我们为此设备提供的服务'],locale)}">${tags}</ul>
      <ul class="equipment-scope">${item.scope.map(point=>`<li>${value(point,locale)}</li>`).join('')}</ul>
      <details class="equipment-detail"><summary>${value(['Our full scope for this system','我们为此设备提供的完整服务'],locale)}</summary><div><p>${value(item.overview,locale)}</p>${guide ? `<a class="equipment-guide-link" href="${route(articlePath(guide),locale)}">${value(guide.title,locale)} <span aria-hidden="true">↗</span></a>` : ''}</div></details>
      <a class="equipment-cta" href="${route(equipmentServicePath(item),locale)}">${value(action,locale)}</a>
    </div>
  </article>`;
}

function sectionNavigation(locale:Locale) {
  const jumps = categories.map(category=>{
    const systems = equipment.filter(item=>item.category===category.id);
    return `<li>
      <a href="#${category.id}">${value(category.label,locale)} <span aria-hidden="true">↓</span></a>
      <ul class="equipment-system-links">${systems.map(item=>`<li><a href="${route(equipmentServicePath(item),locale)}">${value(item.name,locale)}</a></li>`).join('')}</ul>
    </li>`;
  }).join('');
  return `<nav class="equipment-jump" id="equipment-systems" data-nav-tone="light" aria-labelledby="equipment-jump-title">
    <div class="equipment-jump-panel wrap">
      <section id="matched-services" aria-labelledby="equipment-area-title" hidden>
        <h2 id="equipment-area-title"></h2>
        <ul class="equipment-system-links" data-area-equipment></ul>
      </section>
      <h2 id="equipment-jump-title">${value(['Systems by site type','按使用场景浏览'],locale)}</h2>
      <ul class="equipment-jump-links">${jumps}</ul>
      <div class="owner-links"><a class="service-pill" data-area-coverage href="${route('/service-areas/',locale)}">${value(['See our Melbourne service areas →','查看墨尔本服务地区 →'],locale)}</a></div>
    </div>
  </nav>`;
}

export function equipmentServices(locale:Locale) {
  const categoryCards = categories.map(category=>{
    const cards = equipment.map((item,index)=>item.category===category.id ? card(item,index,locale) : '').join('');
    return `<section id="${category.id}" class="equipment-group" data-equipment-group="${category.id}" data-nav-tone="${category.tone}">
      <div class="wrap">
        <div class="equipment-section-intro"><div><p class="eyebrow">${value(category.eyebrow,locale)}</p><h2 class="section-title display">${value(category.heading,locale)}</h2>
        <ul class="equipment-chapter-sites">${categorySites[category.id].map(site=>`<li>${value(site,locale)}</li>`).join('')}</ul></div><p>${value(category.description,locale)}</p></div>
        <div class="equipment-grid">${cards}</div>
      </div>
    </section>`;
  }).join('');
  return `<section class="equipment-hero" data-nav-tone="dark">
    <div class="equipment-hero-media" aria-hidden="true"><img src="${img('hero-fusion')}" alt="" width="1672" height="941" fetchpriority="high"></div>
    <div class="equipment-hero-track" aria-hidden="true"></div>
    <div class="equipment-hero-content wrap">
      <div class="equipment-hero-copy">
        <p class="eyebrow">${value(['Melbourne HVAC services','墨尔本暖通服务'],locale)}</p>
        <h1 class="display">${locale==='zh' ? '墨尔本空调与暖通服务<br><em>安装、维修与维保</em>' : 'Melbourne air conditioning<br><em>& HVAC services</em>'}</h1>
        <p class="subhead">${value(['We install, repair, maintain, replace and optimise HVAC equipment for homes, businesses and industrial facilities. We work on split, ducted and evaporative systems, commercial cassettes, VRF, air handlers, fan coils, chillers, pumps and building controls.','我们为住宅、商业楼宇和工业设施提供空调安装、维修、保养、换新与系统优化。我们服务分体机、风管式与蒸发式空调、商用吸顶机、VRF、空气处理机组、风机盘管、冷水机组、水泵及楼宇控制系统。'],locale)}</p>
        <div class="equipment-hero-actions">
          <a class="btn-primary" data-equipment-browse href="#equipment-systems">${value(['Browse systems ↓','浏览设备 ↓'],locale)}</a>
          <a class="btn-ghost" href="#equipment-enquire">${value(['Enquire by symptom →','按故障咨询 →'],locale)}</a>
        </div>
        <dl class="equipment-stats">
          <div><dt>${categories.length}</dt><dd>${value(['Site types','服务场景'],locale)}<small>${value(['Residential · Commercial · Industrial','住宅 · 商业 · 工业'],locale)}</small></dd></div>
          <div><dt>${equipment.length}</dt><dd>${value(['HVAC systems','类暖通设备'],locale)}<small>${value(['Organised by equipment','按设备分类'],locale)}</small></dd></div>
          <div><dt>${serviceTypes.length}</dt><dd>${value(['Service types','服务类型'],locale)}<small>${value(['Installation to optimisation','从安装到系统优化'],locale)}</small></dd></div>
        </dl>
      </div>
    </div>
  </section>
  ${sectionNavigation(locale)}
  <section class="equipment-legend" data-nav-tone="light">
    <div class="wrap">
      <div class="equipment-legend-head">
        <div><p class="eyebrow">${value(['One system, five service paths','五种服务类型'],locale)}</p>
        <h2 class="section-title display">${value(['What we do for each system','同一类设备，我们能做哪些服务'],locale)}</h2></div>
        <p>${value(['We assess the equipment and site to plan the work, from installation and fault diagnosis to maintenance, replacement or system adjustments.','我们根据设备和现场条件确定工作范围，包括安装、故障排查、保养、设备换新或系统调校。'],locale)}</p>
      </div>
      <ul class="equipment-legend-list">${serviceTypes.map((service,index)=>`<li id="${service.id}">
        <span class="equipment-step" aria-hidden="true">${String(index + 1).padStart(2,'0')}</span>
        <strong>${link(service.heading,ownerPath(service.id),locale)}</strong><p>${value(service.description,locale)}</p>
      </li>`).join('')}</ul>
    </div>
  </section>
  ${categoryCards}
  <section class="equipment-enquire" id="equipment-enquire" data-nav-tone="dark">
    <div class="wrap"><div class="equipment-support-panel"><div class="equipment-enquire-grid">
      <div>
        <p class="eyebrow">${value(['Not sure what system you have?','暂不清楚设备类型？'],locale)}</p>
        <h2 class="section-title display">${value(['We can start with the symptom','我们可以从故障现象着手'],locale)}</h2>
        <p>${value(['We assess the symptoms and site conditions to determine whether the equipment needs repair, maintenance or replacement.','我们结合故障现象和现场条件，判断设备需要维修、保养还是换新。'],locale)}</p>
      </div>
      <div class="equipment-enquire-options">${enquirySymptoms.map(id=>{
        const issue=equipmentIssues[id];
        const path='/contact/?service='+issue.service+'&issue='+id+'#enquiryForm';
        return `<a ${id==='leak' ? 'id="condensate" ' : ''}href="${escape(route(path,locale))}">${value(issue.label,locale)} <span aria-hidden="true">↗</span></a>`;
      }).join('')}</div>
    </div></div></div>
  </section>`;
}

