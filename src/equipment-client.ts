import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { route, t } from './content.ts';
import type { Locale } from './content.ts';
import { equipment } from './equipment-data.ts';
import { equipmentServicePath } from './service-destinations.ts';
import { serviceAreas } from './service-areas-data.ts';

const systemGroups: Record<string, readonly string[]> = {
  'chiller-pumps':['chiller','pumps'],
  'cleanroom-bms':['cleanroom','bms'],
  'ahu-fcu':['ahu','fcu']
};

export function findLinkedArea(value: string | null) {
  return serviceAreas.find(area=>area.slug === value || area.id === value);
}

export function findLinkedEquipment(value: string | null) {
  if (!value) return [];
  const ids = Object.hasOwn(systemGroups,value) ? systemGroups[value] : [value];
  return ids.flatMap(id=>equipment.find(item=>item.id === id) ?? []);
}

function showAreaMatches(query: URLSearchParams, locale: Locale) {
  const match = document.querySelector<HTMLElement>('#matched-services');
  const title = match?.querySelector<HTMLElement>('#equipment-area-title');
  const links = match?.querySelector<HTMLElement>('[data-area-equipment]');
  if (!match || !title || !links) return;

  const area = findLinkedArea(query.get('area'));
  const selectedSystems = findLinkedEquipment(query.get('system'));
  const systems = selectedSystems.length ? selectedSystems : equipment.filter(item=>area?.equipmentIds.includes(item.id));
  if (!systems.length) return;

  title.textContent = area
    ? t([`HVAC systems in ${area.name[0]}`,`${area.name[1]}常见空调系统`],locale)
    : t(['Explore these HVAC systems','查看相关空调系统'],locale);
  const items = systems.map(system=>{
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = route(equipmentServicePath(system),locale);
    link.textContent = t(system.name,locale);
    item.append(link);
    return item;
  });
  links.replaceChildren(...items);
  const browse = document.querySelector<HTMLAnchorElement>('[data-equipment-browse]');
  if (browse) {
    browse.href = '#matched-services';
    browse.textContent = t(['View matching systems ↓','查看匹配设备 ↓'],locale);
  }
  if (area) {
    const coverage = document.querySelector<HTMLAnchorElement>('[data-area-coverage]');
    if (coverage) {
      coverage.href = route('/service-areas/#' + area.id,locale);
      coverage.textContent = t([`See ${area.name[0]} service coverage →`,`查看${area.name[1]}的服务范围 →`],locale);
    }
  }
  match.hidden = false;
}

function sizeEquipmentCards(cards: HTMLElement[]) {
  const page = document.body;
  let frame = 0;
  const measure = () => {
    frame = 0;
    page.dataset.equipmentSizing = 'measuring';
    const heights = cards.map(card=>parseFloat(getComputedStyle(card).height));
    const height = Math.ceil(Math.max(...heights));
    page.style.setProperty('--equipment-card-height',height + 'px');
    page.dataset.equipmentSizing = 'ready';
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(measure);
  };
  measure();
  window.addEventListener('resize',schedule);
  void document.fonts.ready.then(schedule);
}

function equipmentMotion(cards: HTMLElement[], groups: HTMLElement[]) {
  gsap.registerPlugin(ScrollTrigger);
  const motion = gsap.matchMedia();
  const entered = new WeakSet<HTMLElement>();
  let frame = 0;
  const refresh = () => {
    if (frame) return;
    frame = requestAnimationFrame(()=>{
      frame = 0;
      ScrollTrigger.refresh();
    });
  };

  let showDetail = (_content: HTMLElement, _open: boolean) => refresh();

  motion.add({motion:'(prefers-reduced-motion: no-preference)',desktop:'(min-width: 900px)'}, context=>{
    if (!context.conditions?.motion) return;
    const desktop = context.conditions.desktop;
    const hero = document.querySelector<HTMLElement>('.equipment-hero');
    const heroCopy = hero?.querySelector('.equipment-hero-copy')?.children;
    const heroImage = hero?.querySelector('.equipment-hero-media img');
    const track = hero?.querySelector('.equipment-hero-track');
    const jumpPanel = document.querySelector('.equipment-jump-panel');

    if (heroCopy?.length) gsap.from(heroCopy,{y:desktop ? 28 : 10,opacity:.4,
      stagger:.105,duration:.64,ease:'power2.out',clearProps:'transform,opacity'});
    if (track && desktop) gsap.from(track,{scaleX:.3,transformOrigin:'left center',opacity:.4,
      duration:.95,ease:'power2.out',clearProps:'transform,opacity'});
    if (hero && heroImage && desktop) gsap.to(heroImage,{scale:1.035,yPercent:2,
      scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:.75}});
    if (jumpPanel) gsap.from(jumpPanel,{y:desktop ? 20 : 8,opacity:.65,duration:.46,
      ease:'power2.out',clearProps:'transform,opacity',
      scrollTrigger:{trigger:jumpPanel,start:'top 94%',once:true}});

    const showGroup = context.add('showGroup',(group:HTMLElement)=>{
      const intro = group.querySelector('.equipment-section-intro');
      if (!intro) return;
      const category = group.dataset.equipmentGroup;
      const origin = category === 'residential' ? {x:desktop ? -24 : -7}
        : category === 'commercial' ? {x:desktop ? 29 : 7} : {scale:desktop ? .975 : .99};
      gsap.from(intro,{...origin,opacity:.57,duration:category === 'industrial' ? .63 : .46,
        ease:'power2.out',clearProps:'transform,opacity'});
    });
    for (const group of groups) {
      ScrollTrigger.create({trigger:group,start:'top 86%',once:true,onEnter:()=>showGroup(group)});
    }

    const reveal = context.add('revealCards',(items:HTMLElement[])=>{
      if (!items.length) return;
      gsap.fromTo(items,{opacity:.46,y:desktop ? 13 : 5},
        {opacity:1,y:0,duration:.30,stagger:{amount:desktop ? .12 : .07},
          ease:'power2.out',overwrite:'auto',clearProps:'transform,opacity'});
    });
    ScrollTrigger.batch(cards,{start:'top 94%',once:true,onEnter:items=>{
      const initial = (items as HTMLElement[]).filter(card=>!entered.has(card));
      initial.forEach(card=>entered.add(card));
      reveal(initial);
    }});
    showDetail = context.add('showDetail',(content:HTMLElement,open:boolean)=>{
      gsap.killTweensOf(content);
      if (!open) {
        gsap.set(content,{clearProps:'height,opacity,overflow'});
        refresh();
        return;
      }
      gsap.fromTo(content,{height:0,opacity:.65,overflow:'hidden'},
        {height:'auto',opacity:1,duration:desktop ? .25 : .18,ease:'power2.out',
          clearProps:'height,opacity,overflow',onComplete:refresh});
    }) as typeof showDetail;

    return ()=>{
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      showDetail = () => refresh();
    };
  });

  for (const details of document.querySelectorAll<HTMLDetailsElement>('.equipment-detail')) {
    const content = details.querySelector<HTMLDivElement>(':scope > div');
    if (content) details.addEventListener('toggle',()=>showDetail(content,details.open));
  }
}

export function initEquipmentServices(query: URLSearchParams, locale: Locale): void {
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-equipment-card]'));
  if (!cards.length) return;
  const groups = Array.from(document.querySelectorAll<HTMLElement>('[data-equipment-group]'));
  showAreaMatches(query,locale);
  sizeEquipmentCards(cards);
  equipmentMotion(cards,groups);
}
