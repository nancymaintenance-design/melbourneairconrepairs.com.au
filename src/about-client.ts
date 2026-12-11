import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initAbout() {
  const page = document.querySelector('.about-editorial');
  if (!page) return;

  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
    const card = page.querySelector('.credentials-card');
    if (card) {
      gsap.from(card,{
        y:10,duration:.52,ease:'power2.out',clearProps:'transform',
        scrollTrigger:{trigger:card,start:'top 84%',once:true}
      });
    }

    const bridge = page.querySelector('.footer-bridge');
    if (bridge) {
      gsap.from(bridge.querySelectorAll('.flow-line'),{
        scaleX:.35,opacity:.45,transformOrigin:'left center',duration:.9,ease:'power2.out',clearProps:'transform,opacity',
        scrollTrigger:{trigger:bridge,start:'top 87%',once:true}
      });
    }
  });
}
