import { address, email, img, phone, phoneLink, route, t } from './content.ts';
import type { Locale, Text } from './content.ts';
import { contactAudiences } from './contact-data.ts';
import { enquiryPanel } from './enquiry-form.ts';
import type { EquipmentCategory } from './equipment-data.ts';
import { contactEnquiryIndexes } from './layout.ts';
import { escape, link, value } from './html.ts';
import type { Page } from './pages.ts';

const path = '/contact/';
const banner = 'contact-welcome-interior';

function stage(locale: Locale) {
  return `<section class="contact-stage" data-nav-tone="dark" aria-labelledby="contact-title">
    <div class="contact-hero-visual">
      <img class="contact-scene" src="${img(banner)}" width="1440" height="810" alt="" fetchpriority="high">
    </div>
    <div class="wrap contact-shell">
      <div class="brief-panel">
        <h1 class="display" id="contact-title">${value(['Contact us','联系我们'],locale)}</h1>
        <p class="brief-lead">${value(['We’re happy to talk about your heating and cooling needs. Whether you’re planning an installation, need a repair or want to arrange maintenance, we’ll help you work out the next step.','欢迎与我们聊聊您的空调需求。无论是安装、维修还是保养，我们都愿意先了解您的情况，再和您一起确认下一步。'],locale)}</p>
        <address class="contact-rail">
          <a href="${phoneLink}"><small>${value(['Phone','电话'],locale)}</small><strong>${escape(phone)}</strong></a>
          <a href="mailto:${email}"><small>${value(['Email','邮箱'],locale)}</small><strong>${escape(email)}</strong></a>
          <div class="contact-address"><small>${value(['Address','地址'],locale)}</small><strong>${escape(address)}</strong></div>
        </address>
        <details class="contact-next">
          <summary>${value(['After you send your enquiry','收到您的咨询后'],locale)}</summary>
          <ol>
            <li><strong>${value(['Review your enquiry','了解您的需求'],locale)}</strong><p>${value(['We check your location, equipment and the help you’re looking for.','我们会先了解您所在的区域、设备和需要的服务。'],locale)}</p></li>
            <li><strong>${value(['Check any missing details','核对所需信息'],locale)}</strong><p>${value(['If needed, we ask for a model number, photos or access details.','如需补充，我们会和您确认型号、照片或进场条件。'],locale)}</p></li>
            <li><strong>${value(['Discuss the next step','商定下一步'],locale)}</strong><p>${value(['We’ll discuss an assessment, service options or a quote with you.','我们会和您商量现场评估、服务方案或报价安排。'],locale)}</p></li>
          </ol>
        </details>
      </div>
      ${enquiryPanel(locale)}
    </div>
  </section>`;
}

function resources(locale: Locale) {
  const checklist: Text[] = [
    ['Photos of the nameplate, controller or alarm code','设备铭牌、控制器或报警代码照片'],
    ['Affected room, zone or asset number','受影响的房间、区域或资产编号'],
    ['Level, outdoor unit location, access and possible shutdown times','楼层、室外机位置、进场条件和可停机时段']
  ];
  return `<section class="resources" data-nav-tone="light" aria-labelledby="contact-resources-title"><div class="wrap">
    <div class="resources-head"><div><p class="eyebrow">${value(['Helpful resources','咨询准备'],locale)}</p>
      <h2 class="display" id="contact-resources-title">${value(['Prepare for your enquiry','先准备一点，沟通会更快。'],locale)}</h2></div>
      <p>${value(['You can contact us even if you are unsure which system you have. These guides can help you describe the equipment or problem.','不确定机型也可以直接联系我们。下面的指南可以帮助您描述设备或遇到的问题。'],locale)}</p>
    </div>
    <div class="resource-grid">
      <article class="resource-card">
        <img src="${img('contact-editorial-resource')}" width="1978" height="1320" alt="${value(['Wall-mounted split system in a living room','客厅墙面上的壁挂式分体空调'],locale)}" loading="lazy" decoding="async">
        <div class="copy"><small>${value(['System identification','设备识别'],locale)}</small><h3>${value(['Not sure what system you have?','不确定是哪种空调？'],locale)}</h3>
          <p>${value(['Identify your system by the indoor unit, outdoor equipment, air outlets or plant-room components.','从室内机、室外机、风口或机房设备的特征判断系统类型。'],locale)}</p>
          ${link(['Read the system guides','查看空调系统指南'],'/advice/#systems',locale)}${link(['Browse equipment','浏览空调设备'],'/services/#equipment-systems',locale)}
        </div>
      </article>
      <article class="resource-card light"><div class="copy">
        <small>${value(['Quote preparation','报价准备'],locale)}</small><h3>${value(['What helps before a quote?','报价前可以准备什么？'],locale)}</h3>
        <p>${value(['Send the details you already have so we can check the work and access requirements.','可以提供手头已有的资料，我们会据此了解需要处理的问题和检修条件。'],locale)}</p>
        <div class="check-list">${checklist.map((item,index)=>`<div><b aria-hidden="true">0${index+1}</b><span>${value(item,locale)}</span></div>`).join('')}</div>
      </div></article>
      <article class="resource-card orange"><div class="copy">
        <small>${value(['Quick answers','快速解答'],locale)}</small><h3>${value(['Need an answer first?','有问题想先了解？'],locale)}</h3>
        <p>${value(['Find short answers or read detailed guides on water leaks, loss of cooling, VRF alarms, plant room maintenance and repair versus replacement.','滴水、不制冷、VRF 报警、泵房维保和维修换新等问题，可先看简短问答，再读对应的排查指南。'],locale)}</p>
        ${link(['Browse FAQs','查看常见问题'],'/faq/#faq-library',locale)}${link(['Read HVAC insights','阅读暖通资讯'],'/advice/#latest',locale)}
      </div></article>
    </div>
  </div></section>`;
}

const settingsPaths: readonly {
  audience: EquipmentCategory; title: Text; description: Text;
  links: readonly [Text,Record<string,string>][];
}[] = [
  {audience:'residential',title:['Homes and apartments','住宅与公寓'],description:['Installation, repairs, servicing and replacement for split systems, ducted units and evaporative cooling.','分体机、多联机、风管机、落地式和蒸发式冷风设备的安装、维修、保养与换新。'],
    links:[[['Wall split','挂壁分体'],{system:'wall-split'}],[['Ducted','住宅风管式'],{system:'ducted'}],[['Replacement','拆旧换新'],{service:'replacement'}]]},
  {audience:'commercial',title:['Commercial and property','商业与物业'],description:['Ceiling cassettes, VRF, ducted systems, AHUs, FCUs and maintenance agreements for occupied sites.','吸顶机、VRF、商用风管系统、AHU、FCU，以及在用楼宇的维保合同。'],
    links:[[['VRF / VRV','VRF／VRV'],{system:'vrf'}],[['Fan coil (FCU)','风机盘管'],{system:'fcu'}],[['Maintenance agreement','维保合同'],{service:'maintenance'}]]},
  {audience:'industrial',title:['Industrial and central plant','工业与中央机房'],description:['Chillers, circulating pumps, condenser water circuits, plant room equipment and building controls.','冷水机组、冷热水泵、冷却水回路、机房设备、洁净环境及楼宇控制。'],
    links:[[['Chiller','冷水机组'],{system:'chiller'}],[['CHW / HHW pumps','冷热水泵'],{system:'hydronic-pumps'}],[['BMS / VSD','BMS／VSD'],{system:'bms-vsd'}]]}
];

function enquiryPaths(locale: Locale) {
  return `<section class="paths" data-nav-tone="dark" aria-labelledby="contact-paths-title"><div class="wrap">
    <div class="paths-head"><div><p class="eyebrow">${value(['Common enquiries','常见咨询项目'],locale)}</p>
      <h2 class="display" id="contact-paths-title">${value(['Start with your project type.','从您的项目类型开始。'],locale)}</h2></div>
      <p>${value(['Choose an equipment type or a service to start your enquiry with those details.','选择设备或服务，表单会带入相应项目资料。'],locale)}</p>
    </div>
    <div class="path-list">${settingsPaths.map(item=>`<article class="path-card">
      <small>${value(contactAudiences[item.audience],locale)}</small><h3>${value(item.title,locale)}</h3><p>${value(item.description,locale)}</p>
      <div class="path-links">${item.links.map(([text,params])=>{
        const query = new URLSearchParams({audience:item.audience,...params});
        return `<a href="${escape(route(path,locale)+'?'+query+'#enquiryForm')}" data-contact-route>${value(text,locale)}</a>`;
      }).join('')}</div></article>`).join('')}</div>
  </div></section>`;
}

export function buildContactPage(locale: Locale): Page {
  const title = t(['Contact Us for Melbourne Air Conditioning & HVAC','联系我们｜墨尔本空调与暖通服务'],locale);
  const description = t(['Contact our Melbourne team to discuss air conditioning installation, repairs, maintenance or replacement. Call, email or use our enquiry form.','欢迎联系墨尔本暖通团队，咨询空调安装、维修、保养或更换。您可以来电、发送邮件或填写联系表单。'],locale);
  return {
    path,title,description,image:banner,
    html:`<div class="contact-editorial">
      <form class="form-body contact-page-form enquiry-form" id="enquiryForm" tabindex="-1" data-contact-editorial-form action="mailto:${email}" method="post" enctype="text/plain" aria-labelledby="contact-title" aria-describedby="form-note">
        ${stage(locale)}
      </form>${contactEnquiryIndexes(locale)}${resources(locale)}${enquiryPaths(locale)}
    </div>`
  };
}
