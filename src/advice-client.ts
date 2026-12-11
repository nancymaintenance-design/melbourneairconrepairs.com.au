import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const chunkSize = 7;
const tidy = (value: string) => value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();

function initArchive(archive: HTMLElement) {
  const rows = [...archive.querySelectorAll<HTMLElement>('[data-advice-row]')].map(row=>({row,terms:tidy(row.dataset.search ?? '')}));
  const topics = [...document.querySelectorAll<HTMLAnchorElement>('[data-advice-topics] a[data-topic]')];
  const query = new URL(location.href);
  const search = archive.querySelector<HTMLInputElement>('#advice-archive-search')!;
  const audience = archive.querySelector<HTMLSelectElement>('#advice-audience')!;
  const finder = document.querySelector<HTMLFormElement>('[data-advice-search]')!;
  const finderSearch = finder.querySelector<HTMLInputElement>('input')!;
  const more = archive.querySelector<HTMLButtonElement>('[data-advice-more]')!;
  const empty = archive.querySelector<HTMLElement>('[data-advice-empty]')!;
  const count = archive.querySelector<HTMLElement>('[data-advice-count]')!;
  let topic = topics.find(link=>link.dataset.topic === query.searchParams.get('topic'))?.dataset.topic ?? '';
  let limit = chunkSize;

  search.value = (query.searchParams.get('q') ?? '').slice(0,120);
  finderSearch.value = search.value;
  audience.value = query.searchParams.get('audience') ?? '';
  finder.hidden = false;
  archive.querySelector<HTMLElement>('[data-advice-controls]')!.hidden = false;

  function draw() {
    const words = tidy(search.value).split(' ').filter(Boolean);
    let matches = 0;
    rows.forEach(({row,terms})=>{
      const selected = (!topic || row.dataset.topic === topic) && (!audience.value || row.dataset.audience === audience.value);
      row.hidden = !(selected && words.every(word=>terms.includes(word)) && ++matches <= limit);
    });
    count.textContent = String(matches);
    more.hidden = matches <= limit;
    empty.hidden = matches > 0;
    topics.forEach(link=>{
      if (link.dataset.topic === topic) link.setAttribute('aria-current','true');
      else link.removeAttribute('aria-current');
    });
  }

  function update(jump = false) {
    limit = chunkSize;
    draw();
    const destination = new URL(location.href);
    const filters = {q:search.value.trim(),topic,audience:audience.value};
    Object.entries(filters).forEach(([key,term])=>{
      if (term) destination.searchParams.set(key,term);
      else destination.searchParams.delete(key);
    });
    if (jump) destination.hash = archive.id;
    history.replaceState(null,'',destination);
    if (jump) archive.scrollIntoView({block:'start'});
  }

  topics.forEach(link=>link.addEventListener('click',event=>{
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    topic = link.dataset.topic ?? '';
    update(true);
  }));
  finder.addEventListener('submit',event=>{
    event.preventDefault();
    topic = '';
    audience.value = '';
    search.value = finderSearch.value;
    update(true);
    search.focus({preventScroll:true});
  });
  search.addEventListener('input',()=>{
    finderSearch.value = search.value;
    update();
  });
  audience.addEventListener('change',()=>update());
  archive.querySelector('[data-advice-clear]')?.addEventListener('click',()=>{
    topic = '';
    search.value = finderSearch.value = audience.value = '';
    update();
    search.focus({preventScroll:true});
  });
  more.addEventListener('click',()=>{
    const index = limit;
    limit += chunkSize;
    draw();
    archive.querySelectorAll<HTMLElement>('[data-advice-row]:not([hidden])')[index]?.querySelector('a')?.focus();
  });
  draw();
}

function initSeries(section: HTMLElement) {
  const tabList = section.querySelector('[data-series-tabs]')!;
  const tabs = [...tabList.querySelectorAll<HTMLAnchorElement>('[data-series-tab]')];
  const panels = [...section.querySelectorAll<HTMLElement>('[data-series-panel]')];
  const images = [...section.querySelectorAll<HTMLElement>('[data-series-image]')];
  tabList.setAttribute('role','tablist');
  tabs.forEach((tab,index)=>{
    tab.setAttribute('role','tab');
    tab.setAttribute('aria-controls',panels[index].id);
    panels[index].setAttribute('role','tabpanel');
    panels[index].setAttribute('aria-labelledby',tab.id);
    panels[index].tabIndex = 0;
    tab.addEventListener('click',event=>{
      if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      select(index);
    });
    tab.addEventListener('keydown',event=>{
      if (event.key === ' ') {
        event.preventDefault();
        select(index);
        return;
      }
      const last = tabs.length - 1;
      const moves: Record<string,number> = {ArrowLeft:index ? index - 1 : last,ArrowRight:index === last ? 0 : index + 1,Home:0,End:last};
      if (!Object.hasOwn(moves,event.key)) return;
      event.preventDefault();
      select(moves[event.key]);
      tabs[moves[event.key]].focus();
    });
  });
  function select(index: number) {
    tabs.forEach((tab,current)=>{
      const selected = index === current;
      tab.setAttribute('aria-selected',String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[current].hidden = !selected;
      images[current].hidden = !selected;
    });
  }
  select(0);
}

export function initAdvice() {
  initAdviceDetails();
  const archive = document.querySelector<HTMLElement>('[data-advice-archive]');
  if (!archive) return;
  initArchive(archive);
  const series = document.querySelector<HTMLElement>('[data-advice-series]');
  if (series) initSeries(series);

  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
    if (!location.hash && scrollY < 100) gsap.from('.insights-hero-copy > *, .insights-finder',{
      y:14,opacity:.65,stagger:.07,duration:.55,clearProps:'transform,opacity',ease:'power2.out'
    });
    const desktop = matchMedia('(min-width:1025px)').matches;
    if (desktop) gsap.to('.insights-hero-media',{
      yPercent:3,scale:1.04,scrollTrigger:{trigger:'.insights-hero',start:'top top',end:'bottom top',scrub:.45}
    });
    gsap.utils.toArray<HTMLElement>('.insights-feature-visual, .insights-feature-copy, .insights-path-list > li').forEach(item=>{
      gsap.from(item,{y:desktop ? 16 : 7,opacity:.72,duration:.44,clearProps:'transform,opacity',
        scrollTrigger:{trigger:item,start:'top 91%',once:true}});
    });
  });
}
import { initAdviceDetails } from './advice-detail-client.ts';
