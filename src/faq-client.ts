import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Filters = { q: string; category: string; audience: string };

const clean = (value: string) => value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const queryLimit = 120;
const visiblePerCategory = 6;
const searchAliases = [
  ['不冷','不制冷','not cooling','blowing warm air'],
  ['不热','不制热','not heating'],
  ['不启动','不开机','空调打不开','空调无法启动','not starting','not turning on','won t start'],
  ['漏水','滴水','water leak','leaking water'],
  ['冷媒管道','冷媒管路','冷媒铜管','refrigerant line','refrigerant pipework'],
  ['电控板','控制主板','control board','pcb'],
  ['vrf','vrv','多联机'],
  ['维保合同','保养合同','maintenance agreement','service contract'],
  ['风机盘管保养','风机盘管维保','风机盘管清洗','fcu servicing','fan coil unit maintenance'],
  ['bms','楼控','building management system']
];

function questionFromHash(hash: string) {
  try { return decodeURIComponent(hash.slice(1)); } catch { return ''; }
}

export function initFaq() {
  const faqLibrary = document.querySelector<HTMLElement>('#faq-library');
  if (!faqLibrary) return;
  const library = faqLibrary;
  const rows = [...library.querySelectorAll<HTMLDetailsElement>('details[data-faq-item]')].map(node=>({
    node,
    category:node.dataset.category ?? '',
    audiences:(node.dataset.audiences ?? '').split(/\s+/),
    terms:clean(node.dataset.search ?? '')
  }));
  if (!rows.length) return;
  const byId = new Map(rows.map(row=>[row.node.id,row]));
  const categoryButtons = [...library.querySelectorAll<HTMLButtonElement>('[data-faq-category]')];
  const audienceButtons = [...library.querySelectorAll<HTMLButtonElement>('[data-faq-audience]')];
  const categories = new Set(categoryButtons.map(button=>button.dataset.faqCategory));
  const audiences = new Set(audienceButtons.map(button=>button.dataset.faqAudience));
  const groups = [...library.querySelectorAll<HTMLElement>('[data-faq-group]')].map(node=>({
    node,
    category:node.dataset.faqGroup ?? '',
    rows:rows.filter(row=>row.category===node.dataset.faqGroup),
    more:node.querySelector<HTMLButtonElement>('[data-faq-more]')
  }));
  const forms = [...document.querySelectorAll<HTMLFormElement>('form[data-faq-search]')];
  const inputs = forms.flatMap(form=>[...form.querySelectorAll<HTMLInputElement>('input[name="q"]')]);
  const sidebarInput = library.querySelector<HTMLInputElement>('form[data-faq-search] input[name="q"]');
  const count = library.querySelector<HTMLElement>('[data-faq-count]');
  const empty = library.querySelector<HTMLElement>('[data-faq-empty]');
  const contactLinks = [...document.querySelectorAll<HTMLAnchorElement>('a[data-faq-contact]')];
  const languageLink = document.querySelector<HTMLAnchorElement>('#langToggle');
  let filters:Filters = {q:'',category:'all',audience:'all'};
  let open = new Set<string>();
  let expanded = new Set<string>();
  let currentQuestion = '';
  let typing = false;

  function matches(row: typeof rows[number], conditions = filters) {
    if (conditions.category !== 'all' && row.category !== conditions.category) return false;
    if (conditions.audience !== 'all' && !row.audiences.includes(conditions.audience)) return false;
    const term = clean(conditions.q);
    if (!term) return true;
    const aliases = searchAliases.find(options=>options.includes(term));
    return aliases
      ? aliases.some(option=>row.terms.includes(option))
      : term.split(' ').every(word=>row.terms.includes(word));
  }

  function writeFilters(url: URL) {
    for (const [key,value] of Object.entries(filters)) {
      if (!value || value === 'all') url.searchParams.delete(key);
      else url.searchParams.set(key,value);
    }
  }

  function updateLinks() {
    const selected = byId.get(currentQuestion) ?? rows.find(row=>row.node.open && !row.node.hidden);
    for (const link of contactLinks) {
      const url = new URL(link.href);
      url.searchParams.set('source','faq');
      for (const [key,value] of Object.entries({
        question:selected?.node.id,
        system:selected?.node.dataset.system,
        audience:filters.audience === 'all' ? '' : filters.audience
      })) {
        if (value) url.searchParams.set(key,value);
        else url.searchParams.delete(key);
      }
      link.href = url.href;
    }
    if (languageLink) {
      const url = new URL(languageLink.href);
      writeFilters(url);
      url.hash = location.hash;
      languageLink.href = url.href;
    }
  }

  function draw() {
    let total = 0;
    for (const group of groups) {
      const matching = group.rows.filter(row=>matches(row));
      const extra = matching.slice(visiblePerCategory);
      const showAll = expanded.has(group.category);
      const visible = new Set(showAll ? matching : matching.slice(0,visiblePerCategory));
      for (const row of group.rows) {
        row.node.hidden = !visible.has(row);
        row.node.open = open.has(row.node.id);
      }
      group.node.hidden = !matching.length;
      total += matching.length;
      if (group.more) {
        group.more.hidden = !extra.length;
        group.more.setAttribute('aria-expanded',String(showAll && extra.length>0));
        const label = group.more.firstElementChild;
        if (label) label.textContent = showAll ? group.more.dataset.lessLabel ?? '' :
          (group.more.dataset.moreLabel ?? '').replace('{count}',String(extra.length));
      }
    }
    categoryButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.faqCategory === filters.category)));
    audienceButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.faqAudience === filters.audience)));
    inputs.forEach(input=>{if (input !== document.activeElement) input.value = filters.q;});
    if (count) count.textContent = String(total);
    if (empty) empty.hidden = total !== 0;
    updateLinks();
  }

  function move(target: HTMLElement, focus = false) {
    target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    if (focus) target.querySelector<HTMLElement>('summary')?.focus({preventScroll:true});
  }

  function revealSelection(id: string) {
    const row = byId.get(id);
    if (!row) return;
    if (filters.category !== 'all' && filters.category !== row.category) filters.category = 'all';
    if (filters.audience !== 'all' && !row.audiences.includes(filters.audience)) filters.audience = 'all';
    if (!matches(row)) filters.q = '';
    const group = groups.find(group=>group.category===row.category);
    const index = group?.rows.filter(candidate=>matches(candidate)).indexOf(row) ?? -1;
    if (index >= visiblePerCategory) expanded.add(row.category);
    open.add(id);
    return row.node;
  }

  function useLocation(scroll = false) {
    const params = new URLSearchParams(location.search);
    const category = params.get('category') ?? 'all';
    const audience = params.get('audience') ?? 'all';
    filters = {
      q:(params.get('q') ?? '').trim().slice(0,queryLimit),
      category:categories.has(category) ? category : 'all',
      audience:audiences.has(audience) ? audience : 'all'
    };
    inputs.forEach(input=>{input.value = filters.q;});
    typing = false;
    const saved: unknown = history.state?.faqOpen;
    open = new Set(Array.isArray(saved) ? saved.filter((id):id is string=>typeof id === 'string' && byId.has(id)) : []);
    const savedGroups: unknown = history.state?.faqExpanded;
    expanded = new Set(Array.isArray(savedGroups)
      ? savedGroups.filter((id):id is string=>typeof id === 'string' && categories.has(id)) : []);
    currentQuestion = questionFromHash(location.hash);
    const target = revealSelection(currentQuestion);
    draw();
    if (scroll && target) requestAnimationFrame(()=>move(target));
  }

  function update(hash: string, replace = false) {
    const url = new URL(location.href);
    writeFilters(url);
    url.hash = hash;
    const state = {...history.state,faqOpen:[...open],faqExpanded:[...expanded]};
    if (replace || url.href === location.href) history.replaceState(state,'',url);
    else history.pushState(state,'',url);
    currentQuestion = questionFromHash(url.hash);
    draw();
  }

  function apply(conditions: Partial<Filters>, jump = false, replace = false) {
    const next = {...filters,...conditions};
    if (next.q !== filters.q || next.category !== filters.category || next.audience !== filters.audience) expanded.clear();
    filters = next;
    if (Object.hasOwn(conditions,'q')) inputs.forEach(input=>{if (input !== document.activeElement || jump) input.value = filters.q;});
    update(library.id,replace);
    if (jump) move(library);
  }

  for (const group of groups) {
    const button = group.more;
    if (!button) continue;
    button.addEventListener('click',()=>{
      const extra = group.rows.filter(row=>matches(row)).slice(visiblePerCategory);
      if (button.getAttribute('aria-expanded') === 'true') {
        expanded.delete(group.category);
        const selectedWillHide = extra.some(row=>row.node.id===currentQuestion);
        update(selectedWillHide ? library.id : location.hash,true);
        button.scrollIntoView({block:'nearest',behavior:'instant'});
        return;
      }
      expanded.add(group.category);
      update(location.hash,true);
      extra[0]?.node.querySelector('summary')?.focus();
    });
  }

  categoryButtons.forEach(button=>button.addEventListener('click',()=>{
    typing = false;
    apply({category:button.dataset.faqCategory ?? 'all'});
  }));
  audienceButtons.forEach(button=>button.addEventListener('click',()=>{
    typing = false;
    apply({audience:button.dataset.faqAudience ?? 'all'});
  }));
  for (const form of forms) {
    const input = form.querySelector<HTMLInputElement>('input[name="q"]');
    if (!input) continue;
    input.addEventListener('input',()=>{
      apply({q:input.value.trim().slice(0,queryLimit)},false,typing);
      typing = true;
    });
    input.addEventListener('blur',()=>{typing = false;});
    form.addEventListener('submit',event=>{
      event.preventDefault();
      typing = false;
      apply({q:input.value.trim().slice(0,queryLimit)},true);
    });
  }
  for (const button of document.querySelectorAll('[data-faq-clear]')) button.addEventListener('click',()=>{
    typing = false;
    expanded.clear();
    apply({q:'',category:'all',audience:'all'},true);
    sidebarInput?.focus({preventScroll:true});
  });

  for (const row of rows) row.node.addEventListener('toggle',()=>{
    if (row.node.open === open.has(row.node.id)) return;
    if (row.node.open) {
      open.add(row.node.id);
      update(row.node.id);
    } else {
      open.delete(row.node.id);
      const latest = [...open].reverse().find(id=>!byId.get(id)?.node.hidden);
      update(currentQuestion === row.node.id ? latest ?? library.id : location.hash);
    }
  });
  document.addEventListener('click',event=>{
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
    if (!link || link.origin !== location.origin || link.pathname !== location.pathname || !link.hash) return;
    if (link.hasAttribute('data-faq-query')) {
      event.preventDefault();
      typing = false;
      apply({q:link.dataset.faqQuery ?? '',category:'all',audience:'all'},true);
      return;
    }
    const id = questionFromHash(link.hash);
    const row = revealSelection(id);
    if (!row) return;
    event.preventDefault();
    typing = false;
    update(id);
    move(row,true);
  });

  useLocation(true);
  window.addEventListener('popstate',()=>useLocation(true));
  window.addEventListener('hashchange',()=>useLocation(true));

  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
    if (!location.hash && scrollY < 100) gsap.from('.faq-hero-copy > *', {
      y:12,opacity:.68,stagger:.06,duration:.55,clearProps:'transform,opacity',ease:'power2.out'
    });
    gsap.utils.toArray<HTMLElement>('.faq-intent-card,.faq-category-banner,.faq-scenario,.faq-prepare-list > *').forEach(block=>{
      gsap.from(block,{y:10,opacity:.76,duration:.42,immediateRender:false,scrollTrigger:{trigger:block,start:'top 92%',once:true},clearProps:'transform,opacity'});
    });
  });
}
