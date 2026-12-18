import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { t } from './content.ts';
import { openEnquiryDraft, prepareEnquiry, validPhone } from './enquiry.ts';
import { getLeadAttributionHeaders } from './enquiry-attribution.ts';
import { findLinkedArea, findLinkedEquipment, initEquipmentServices } from './equipment-client.ts';
import { initHomeBrandScroll } from './home-brands-client.ts';
import { findEquipmentIssue } from './equipment-enquiry.ts';
import { initServiceAreas } from './service-areas-client.ts';
import { initAdvice } from './advice-client.ts';
import { initFaq } from './faq-client.ts';
import { initAbout } from './about-client.ts';
import { appendContactDraftFields, initContactForm } from './contact-client.ts';

const locale = document.documentElement.lang === 'zh-Hans' ? 'zh' : 'en';
const zh = locale === 'zh';
const query = new URLSearchParams(location.search);
const header = document.querySelector<HTMLElement>('#siteHeader');
const transparentNav = document.body.matches('.home-page, .services-page');
const menu = document.querySelector<HTMLElement>('#mobileMenu');
const toggle = document.querySelector<HTMLButtonElement>('#menuToggle');
const switchLanguage = document.querySelector<HTMLAnchorElement>('#langToggle');

function setMenu(open: boolean) {
  if (!menu || !toggle) return;
  menu.hidden = !open;
  menu.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',String(open));
}
toggle?.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown',event=>{
  if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click',event=>{
  if (event.target instanceof Node && !header?.contains(event.target)) setMenu(false);
});
menu?.addEventListener('click',event=>{
  if (event.target instanceof Element && event.target.closest('a')) setMenu(false);
});
matchMedia('(max-width:1100px)').addEventListener('change',()=>setMenu(false));

function syncNavTone() {
  const section = document.elementsFromPoint(Math.floor(innerWidth / 2), document.querySelector('.nav-shell')?.getBoundingClientRect().bottom ?? 75)
    .map(element=>element.closest<HTMLElement>('[data-nav-tone]')).find(Boolean);
  header?.classList.toggle('nav-light',section?.dataset.navTone === 'light');
  if (transparentNav) header?.classList.toggle('nav-scrolled',scrollY > 12);
}
let pending = false;
function scheduleTone() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(()=>{
    pending = false;
    syncNavTone();
  });
}
addEventListener('scroll',scheduleTone,{passive:true});
addEventListener('resize',scheduleTone);
scheduleTone();

let lastPoint = '';
const panels = Array.from(document.querySelectorAll<HTMLElement>('.insight-card[data-system]'));
for (const panel of panels) {
  const details = Array.from(panel.querySelectorAll<HTMLDetailsElement>('details[data-point]'));
  const pins = Array.from(panel.querySelectorAll<HTMLAnchorElement>('.hotspot'));
  const paint = () => pins.forEach((pin,index)=>pin.toggleAttribute('aria-current',details[index].open));
  const saved = query.get(panel.dataset.system ?? '');
  if (saved && /^[0-3]$/.test(saved)) details.forEach(item=>{item.open = item.dataset.point === saved;});
  const openPoint = (point: HTMLDetailsElement) => {
    for (const item of details) item.open = item === point;
    lastPoint = point.id;
    paint();
  };
  pins.forEach((pin,index)=>pin.addEventListener('click',event=>{
    event.preventDefault();
    const point = details[index];
    openPoint(point);
    point.querySelector('summary')?.focus({preventScroll:true});
    if (point.getBoundingClientRect().bottom > innerHeight) {
      point.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth'});
    }
  }));
  details.forEach(point=>point.querySelector('summary')?.addEventListener('click',event=>{
    event.preventDefault();
    if (point.open) {
      point.open = false;
      lastPoint = point.id;
      paint();
    } else openPoint(point);
  }));
  const fragment = details.find(item=>'#' + item.id === location.hash);
  if (fragment && !saved) openPoint(fragment);
  paint();
}

const form = document.querySelector<HTMLFormElement>('#enquiryForm');
const editorial = form?.matches('[data-contact-editorial-form]') ?? false;
const embedded = form?.hasAttribute('data-enquiry-embedded') ?? false;
const select = editorial ? undefined : form?.querySelector<HTMLSelectElement>('#service');
const questionEnquiry = form?.hasAttribute('data-question-enquiry') ?? false;
const issue = query.get('issue');
const selectedIssue = questionEnquiry || editorial ? undefined : findEquipmentIssue(issue);
const requestedService = query.get('service');
const validServiceParam = requestedService && (!select || Array.from(select.options).some(option=>option.value===requestedService));
const service = validServiceParam ? requestedService : selectedIssue?.service;
const enquiryDetails = form?.querySelector<HTMLTextAreaElement>('textarea[name="details"]');
if (enquiryDetails && !enquiryDetails.value && selectedIssue) enquiryDetails.value = t(selectedIssue.detail,locale);
if (select && service && Array.from(select.options).some(option=>option.value===service)) select.value=service;

if (form && editorial) initContactForm(form,locale,switchLanguage);

if (switchLanguage && document.body.matches('.services-page')) {
  const area = findLinkedArea(query.get('area'));
  const system = query.get('system');
  const destination = new URL(switchLanguage.href);
  if (area) destination.searchParams.set('area',area.slug);
  if (system && findLinkedEquipment(system).length) destination.searchParams.set('system',system);
  for (const [key,max] of [['suburb',80],['postcode',4],['equipment',100]] as const) {
    const value = (query.get(key) ?? '').replace(/\s+/g,' ').trim();
    if (value && (key !== 'postcode' || /^\d{4}$/.test(value))) destination.searchParams.set(key,value.slice(0,max));
  }
  switchLanguage.href = destination.href;
}

switchLanguage?.addEventListener('click',()=>{
  if (editorial && !embedded) return;
  const destination = new URL(switchLanguage.href);
  const insideEquipment = panels.some(panel=>{
    const box = panel.getBoundingClientRect();
    return box.top < innerHeight && box.bottom > 0;
  });
  destination.hash = lastPoint && insideEquipment ? lastPoint : location.hash;
  if (!editorial && service) destination.searchParams.set('service',service);
  if (issue && selectedIssue) destination.searchParams.set('issue',issue);
  if (!editorial && document.querySelector('[data-advice-archive]')) {
    const current = new URLSearchParams(location.search);
    for (const key of ['topic','audience','q']) {
      const value = current.get(key);
      if (value) destination.searchParams.set(key,value.slice(0,120));
    }
  }
  for (const panel of panels) {
    const open = panel.querySelector<HTMLDetailsElement>('details[open]');
    if (panel.dataset.system) destination.searchParams.set(panel.dataset.system,open?.dataset.point ?? '0');
  }
  switchLanguage.href = destination.href;
});

let directEnquiryAvailable = false;
if (form) {
  void fetch('/api/enquiry', { cache: 'no-store' })
    .then(async response => {
      if (response.ok) directEnquiryAvailable = (await response.json()).enabled === true;
    })
    .catch(() => { /* Preserve the mail draft if delivery status is unknown. */ });
}

let pendingRequest = { fingerprint: '', id: '' };
let sendingEnquiry = false;
form?.addEventListener('submit',async event=>{
  event.preventDefault();
  if (sendingEnquiry) return;
  const data = new FormData(form);
  const input = form.querySelector<HTMLInputElement>('#phone')!;
  const cleaned = String(data.get('phone') ?? '').trim();
  input.setCustomValidity(validPhone(cleaned) ? '' : zh ? '请输入有效的电话号码。' : 'Enter a valid phone number.');
  if (!form.reportValidity()) return;
  const serviceLabel = editorial ? appendContactDraftFields(form,data) : select?.selectedOptions[0]?.textContent?.trim() ?? '';
  const draft = prepareEnquiry(data,serviceLabel,locale,questionEnquiry);
  const status = document.querySelector<HTMLElement>('#draft-status')!;
  const text = document.querySelector<HTMLTextAreaElement>('#draft-text')!;
  text.value = draft.body;
  status.hidden = false;
  const line = status.querySelector('p')!;
  if (!directEnquiryAvailable) {
    line.textContent = questionEnquiry
      ? t(['Draft ready. You can also copy your question below.','邮件草稿已准备好。您也可以复制下方的问题内容。'],locale)
      : t(['Draft ready. If your email app did not open, copy the enquiry below.','草稿已准备好。若邮件应用未打开，可以复制询盘内容。'],locale);
    openEnquiryDraft(draft);
    return;
  }
  const payload = { fields: Object.fromEntries(data), locale, serviceLabel, question: questionEnquiry };
  const fingerprint = JSON.stringify(payload);
  if (fingerprint !== pendingRequest.fingerprint) pendingRequest = { fingerprint, id: crypto.randomUUID() };
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  sendingEnquiry = true;
  if (submit) submit.disabled = true;
  form.setAttribute('aria-busy', 'true');
  line.textContent = t(['Sending your enquiry…','正在提交咨询……'],locale);
  try {
    const response = await fetch('/api/enquiry', {
      method: 'POST',
      headers: { ...getLeadAttributionHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, requestId: pendingRequest.id }),
      signal: AbortSignal.timeout(12000),
    });
    const result = await response.json();
    if (!response.ok || result.accepted !== true) throw new Error('Enquiry delivery was not accepted');
    line.textContent = t(['Thank you. We received your enquiry.','感谢您的咨询，我们已收到。'],locale);
    pendingRequest = { fingerprint: '', id: '' };
  } catch {
    line.textContent = t(['We could not send your enquiry. Try again or copy it below to email us.','暂时无法提交咨询。请重试，或复制下方内容后通过电邮联系。'],locale);
  } finally {
    sendingEnquiry = false;
    form.removeAttribute('aria-busy');
    if (submit) submit.disabled = false;
  }
});
form?.addEventListener('input',event=>{
  if (event.target instanceof HTMLInputElement && event.target.type === 'tel') event.target.setCustomValidity('');
});
document.querySelector('#copy-draft')?.addEventListener('click',async ()=>{
  const text = document.querySelector<HTMLTextAreaElement>('#draft-text')!;
  const status = document.querySelector<HTMLElement>('#draft-status p')!;
  try {
    await navigator.clipboard.writeText(text.value);
    status.textContent = questionEnquiry ? t(['Question copied.','问题内容已复制。'],locale) : t(['Enquiry copied.','询盘内容已复制。'],locale);
  } catch {
    text.hidden = false;
    text.focus();
    text.select();
    status.textContent = t(['Select and copy the text below.','请选择并复制下方内容。'],locale);
  }
});

if (document.querySelector('.hero')) {
  gsap.registerPlugin(ScrollTrigger);
  const conditions = gsap.matchMedia();
  conditions.add({ desktop:'(min-width:1101px)', mobile:'(max-width:1100px)', reduced:'(prefers-reduced-motion: reduce)' }, context=>{
    const desktop = context.conditions?.desktop;
    if (context.conditions?.reduced) return;
    const amount = desktop ? 34 : 12;
    gsap.from('.hero-copy > *',{y:amount,opacity:0,stagger:.085,duration:.68,ease:'power2.out',clearProps:'transform,opacity'});
    if (desktop) gsap.to('.hero-media img',{yPercent:8,scale:1.05,scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.8}});
    const residential = gsap.timeline({scrollTrigger:{trigger:'.scene-section.residential',start:'top 78%',end:'center center',scrub:.65}});
    residential.from('.residential .scene-copy h2, .residential .scene-copy p, .residential .scene-actions',{x:-amount,opacity:.32,stagger:.15});
    residential.from('.sequence-residential .sequence-track i',{scaleX:0,transformOrigin:'left center'},0);
    residential.from('.sequence-residential li',{autoAlpha:.4,scale:.95,stagger:.18},.1);
    gsap.timeline({scrollTrigger:{trigger:'.scene-section.commercial',start:'top 75%',end:'bottom 52%',scrub:.6}})
      .from('.sequence-commercial .sequence-track i',{scaleX:0,transformOrigin:'center center'})
      .from('.sequence-commercial .sequence-track b',{scaleY:0,transformOrigin:'top center'},0)
      .from('.sequence-commercial li',{autoAlpha:.32,stagger:.2},.1)
      .from('.commercial .scene-panel',{x:amount,opacity:.46},.12);
    const industrial = document.querySelector<HTMLElement>('.scene-section.industrial');
    if (industrial) {
      const steps = Array.from(industrial.querySelectorAll<HTMLLIElement>('.scene-sequence li'));
      const sequence = industrial.querySelector<HTMLElement>('.process-indicator span')!;
      const labels = steps.map(step=>Array.from(step.childNodes).filter(node=>node.nodeType===3).map(node=>node.textContent).join('').trim());
      ScrollTrigger.create({trigger:industrial,start:'top 70%',end:'bottom 38%',
        onUpdate:state=>{
          const current=Math.min(steps.length - 1,Math.floor(state.progress * steps.length));
          steps.forEach((step,index)=>step.classList.toggle('sequence-active',index===current));
          industrial.style.setProperty('--circuit-progress', String(state.progress));
          sequence.textContent=labels[current];
        }
      });
      context.add(()=>()=>{
        steps.forEach(step=>step.classList.remove('sequence-active'));
        industrial.style.removeProperty('--circuit-progress');
        sequence.textContent = labels[0];
      });
    }
    const areas = gsap.timeline({scrollTrigger:{trigger:'.areas',start:'top 85%',once:true}});
    areas.from('.area-node',{y:amount / 2,opacity:.32,stagger:.12,duration:.4});
    const brands = document.getElementById('brands');
    if (brands) {
      gsap.from(brands.querySelector('.home-brands-heading'),{
        y:amount / 2,duration:.48,ease:'power2.out',clearProps:'transform',
        scrollTrigger:{trigger:brands,start:'top 83%',once:true}
      });
      gsap.from(brands.querySelectorAll('.home-brands-lane'),{
        y:amount / 3,stagger:.12,duration:.45,ease:'power2.out',clearProps:'transform',
        scrollTrigger:{trigger:brands.querySelector('.home-brands-stage'),start:'top 86%',once:true}
      });
    }
    const homeContactForm = document.querySelector('.contact-form');
    if (homeContactForm) gsap.from(homeContactForm,{opacity:.55,scale:.985,duration:.75,ease:'power2.out',
      scrollTrigger:{trigger:homeContactForm,start:'top 90%',once:true}});
  });
}



initEquipmentServices(query,locale);
initHomeBrandScroll();
initServiceAreas();
initAdvice();
initFaq();
initAbout();
