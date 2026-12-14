import type { Locale, Text } from './content.ts';
import { link, value } from './layout.ts';

// 2011 describes the brand's service history on its original About page,
// not the incorporation or ABN/GST date of the current legal entity.
const paragraphs: readonly Text[] = [
  [
    'Our service story began in Melbourne in 2011, with home repairs and property maintenance. We start by listening: what is affecting the way a property is used, what constraints exist on site, and what the work needs to resolve.',
    '我们的服务历程始于2011年的墨尔本房屋维修与物业维护。服务从听清客户的问题开始：哪里影响了生活或使用，现场有哪些限制，这次工作需要解决到什么程度。'
  ],
  [
    'That property-care background keeps the people using a building in view. A home holds family routines and time to rest. A rental property brings together a resident’s needs and an owner’s maintenance responsibilities. A commercial space has opening hours, tenants and access arrangements. These everyday considerations belong in the work plan alongside the equipment.',
    '物业维修让我们一直把建筑和里面的人放在一起考虑。住宅承载着家人的生活与休息；出租物业关系着住户的日常和业主的维护安排；商业空间则需要兼顾营业、租户和进场条件。我们关注设备，也把施工对这些日常活动的影响纳入安排。'
  ],
  [
    'Honest communication and fair pricing have been part of our approach from the outset. We explain the confirmed problem, the work we recommend and the practical options. When further investigation is needed, we say so; when additional work is identified, we discuss it before proceeding. We follow up after completion and make room for feedback, so the next steps are clear.',
    '诚信沟通与合理报价，是我们一直坚持的服务原则。我们会讲清已确认的问题、建议的处理方法和其他可行做法；需要进一步检查的部分如实说明，涉及额外工作时先沟通。完工后继续跟进，也认真听取反馈，让客户清楚完成了什么、后续还有哪些事项。'
  ],
  [
    'We carry that approach into our air conditioning and HVAC work today. We consider the unit, its connected systems and the property around it when planning installation, repairs or replacement. We coordinate access and isolation, check operation after the work, and explain what was checked at handover. Ongoing maintenance is then planned around the equipment, its use and the site’s access conditions.',
    '这份做事方式，也延续到今天的空调与暖通服务。安排安装、维修或换新时，我们把设备、关联系统和物业条件一起考虑，协调进场与隔离，并在完工后复核运行、说明检查情况。后续维护再结合设备状态、使用环境和现场条件安排，让这次施工与往后的保养衔接起来。'
  ]
];

const practices: readonly {title: Text; copy: Text}[] = [
  {
    title:['Start by listening','先听清您的需求'],
    copy:[
      'We understand how the problem affects the people using the space so we can plan the inspection and work around their needs.',
      '我们先了解问题怎样影响您的日常使用，再安排检查和施工。'
    ]
  },
  {
    title:['Make the arrangements clear','开工前，说清安排'],
    copy:[
      'We discuss access, isolation and working hours, including the arrangements needed from the property team.',
      '我们沟通进场、隔离、使用时段及需要现场配合的事项。'
    ]
  },
  {
    title:['Explain what comes next','完工后，说清后续事项'],
    copy:[
      'We explain the completed work and follow-up items, with a clear path into equipment care and maintenance.',
      '我们说明已完成的工作与后续事项，让您了解后续怎样保养设备、跟进问题。'
    ]
  }
];

export function aboutStory(locale: Locale) {
  return `<section class="our-story" id="our-story" data-nav-tone="light" aria-labelledby="our-story-title">
    <div class="wrap">
      <div class="our-story-layout">
        <header class="our-story-heading">
          <p class="eyebrow">${value(['Our story','Our Story · 我们的故事'],locale)}</p>
          <h2 id="our-story-title" class="serif">${value(['Rooted in property care.','从物业维修走来，'],locale)} <em>${value(['Mindful of everyday life.','更懂空间里的日常。'],locale)}</em></h2>
          <p class="our-story-intention">${value(['The way we look after a building begins with understanding the people who use it.','照顾一栋建筑，从理解使用它的人开始。'],locale)}</p>
          ${link(['Explore our HVAC services →','了解我们的空调与暖通服务 →'],'/services/',locale,'our-story-link')}
        </header>
        <div class="our-story-copy">${paragraphs.map((copy,index)=>`<p${index===0?' class="our-story-lead"':''}>${value(copy,locale)}</p>`).join('')}</div>
      </div>
      <div class="our-story-practices" aria-labelledby="our-story-practices-title">
        <h3 id="our-story-practices-title" class="our-story-practices-label">${value(['What this means on site','把这些原则，落实在每次服务里'],locale)}</h3>
        <ul>${practices.map(item=>`<li><h4>${value(item.title,locale)}</h4><p>${value(item.copy,locale)}</p></li>`).join('')}</ul>
      </div>
    </div>
  </section>`;
}
