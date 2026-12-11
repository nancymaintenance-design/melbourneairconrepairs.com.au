import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { serviceAreas } from './service-areas-data.ts';

const normalise = (name: string) => name.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');

export function initServiceAreas() {
  const rows = [...document.querySelectorAll<HTMLElement>('.area-region')];
  if (!rows.length) return;

  const links = document.querySelectorAll<HTMLAnchorElement>('[data-area-link]');
  let previous = '';
  function updateIndex() {
    const line = Math.max(140,innerHeight * .32);
    const current = rows.find(row=>row.getBoundingClientRect().bottom > line);
    const id = current && current.getBoundingClientRect().top <= line ? current.id : '';
    if (id === previous) return;
    previous = id;
    links.forEach(link=>{
      if (id && link.dataset.areaLink === id) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  let frame = 0;
  function scheduleIndex() {
    if (frame) return;
    frame = requestAnimationFrame(()=>{
      frame = 0;
      updateIndex();
    });
  }
  window.addEventListener('scroll',scheduleIndex,{passive:true});
  window.addEventListener('resize',scheduleIndex);
  updateIndex();

  gsap.registerPlugin(ScrollTrigger);
  const motion = gsap.matchMedia();
  motion.add('(prefers-reduced-motion: no-preference)',()=>{
    if (!location.hash && scrollY < 100) {
      gsap.from('.area-hero-copy > *, .area-quick',{
        y:12,opacity:.45,duration:.52,stagger:.06,ease:'power2.out',clearProps:'transform,opacity'
      });
    }
    rows.forEach(row=>{
      gsap.timeline({scrollTrigger:{trigger:row,start:'top 92%',once:true}})
        .from(row.querySelector('.area-region-content'),{y:9,opacity:.65,duration:.4,clearProps:'transform,opacity'},0)
        .from(row.querySelector('.area-region-image img'),{scale:.987,duration:.5,clearProps:'transform'},0);
    });
  });

  const search = document.querySelector<HTMLFormElement>('[data-suburb-search]');
  search?.addEventListener('submit',event=>{
    const suburb = normalise(new FormData(search).get('suburb')?.toString() ?? '');
    if (!suburb) return;
    const matches = serviceAreas.map(area=>({area, names:[...area.suburbs,...area.name,...area.shortName].map(normalise)}));
    const exact = matches.find(({names})=>names.includes(suburb));
    const partial = matches.filter(({names})=>suburb.length >= 3 && names.some(name=>name.startsWith(suburb)));
    const match = exact ?? (partial.length === 1 ? partial[0] : undefined);
    const row = match && document.getElementById(match.area.id);
    if (!row) return;
    event.preventDefault();
    if (location.hash !== '#' + row.id) history.pushState(null,'','#' + row.id);
    row.focus({preventScroll:true});
    row.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  });
}
