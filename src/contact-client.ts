import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { t } from './content.ts';
import type { Locale, Text } from './content.ts';
import { findEnquiryAudience } from './enquiry.ts';
import type { AdviceEnquiryArticle } from './enquiry.ts';
import { findLinkedArea, findLinkedEquipment } from './equipment-client.ts';
import { findEquipmentIssue } from './equipment-enquiry.ts';
import type { EquipmentCategory } from './equipment-data.ts';
import type { FaqAudience, FaqItem } from './faq-data.ts';

type FaqEnquiryQuestion = Pick<FaqItem,'owner'|'system'|'issue'|'audiences'> & {title:string};
const selectionFields = ['audience','system','service'] as const;
type SelectionField = typeof selectionFields[number];

const draftKey = 'ellis-contact-language-draft';
const editableFields = ['name','phone','email','details','suburb','area','property','asset','timing','article'] as const;
const faqAudiences: Record<FaqAudience,{ audience:EquipmentCategory; label:Text }> = {
  homeowner:{audience:'residential',label:['Homeowner','住宅业主']},
  property:{audience:'commercial',label:['Property manager or agent','物业／中介']},
  business:{audience:'commercial',label:['Business','商业客户']},
  facility:{audience:'industrial',label:['Facilities or engineering','设施／工程']}
};
const audienceAliases: Record<string,EquipmentCategory> = {
  home:'residential', apartment:'residential', 'home-apartment':'residential',
  'commercial-property':'commercial', plant:'industrial', 'plant-room':'industrial', 'industrial-plant-room':'industrial'
};
const systemAliases: Record<string,string> = {
  'split-system':'wall-split', 'single-split':'wall-split', 'floor-standing':'floor-console',
  'concealed-ducted':'bulkhead', 'central-air-conditioning':'ducted',
  vrv:'vrf', rtu:'rooftop', 'rooftop-packaged':'rooftop',
  pumps:'hydronic-pumps', 'chiller-pumps':'chiller', 'cleanroom-bms':'cleanroom', 'ahu-fcu':'ahu',
  vsd:'bms-vsd', unknown:'not-sure', unsure:'not-sure'
};
const serviceAliases: Record<string,string> = {
  install:'installation', repair:'repairs', 'breakdown-repair':'repairs', contract:'maintenance',
  servicing:'maintenance', upgrade:'replacement', replace:'replacement', optimization:'optimisation', optimisation:'optimisation'
};

function field(form: HTMLFormElement, name: string) {
  const item = form.elements.namedItem(name);
  return item instanceof HTMLInputElement || item instanceof HTMLTextAreaElement ? item : undefined;
}

function label(form: HTMLFormElement, name: SelectionField) {
  const select = form.elements.namedItem(name);
  return select instanceof HTMLSelectElement && select.value ? select.selectedOptions[0]?.textContent?.trim() ?? '' : '';
}

function code(value: string | null) {
  return (value ?? '').trim().toLowerCase().slice(0,80).replace(/[\s_/]+/g,'-');
}

function alias<T>(aliases: Record<string,T>, key: string) {
  return Object.hasOwn(aliases,key) ? aliases[key] : undefined;
}

function queryText(params: URLSearchParams, key: string, max: number) {
  return (params.get(key) ?? '').trim().replace(/\s+/g,' ').slice(0,max);
}

function lookup<T>(id: string, key: string | null) {
  const text = document.getElementById(id)?.textContent;
  if (!key || !text) return;
  const entries = JSON.parse(text) as Record<string,T>;
  return Object.hasOwn(entries,key) ? entries[key] : undefined;
}

function takeDraft() {
  try {
    const raw = sessionStorage.getItem(draftKey);
    sessionStorage.removeItem(draftKey);
    if (!raw) return;
    const draft = JSON.parse(raw) as { path:string; at:number; values:Record<string,string> };
    if (draft.path === location.pathname && Date.now() - draft.at < 90_000) return draft.values;
  } catch {
    // The public form still works when browser storage is unavailable.
  }
}

function storeDraft(form: HTMLFormElement, baseline: Map<string,string>, path: string) {
  const values: Record<string,string> = {};
  for (const name of editableFields) {
    const input = field(form,name);
    if (input && input.value !== (baseline.get(name) ?? '')) values[name] = input.value;
  }
  try {
    if (Object.keys(values).length) sessionStorage.setItem(draftKey,JSON.stringify({path,at:Date.now(),values}));
    else sessionStorage.removeItem(draftKey);
  } catch {
    // Cross-language selection still travels in the URL when storage is unavailable.
  }
}

export function appendContactDraftFields(form: HTMLFormElement, data: FormData) {
  data.set('project-setting',label(form,'audience'));
  data.set('system-selection',label(form,'system'));
  if (form.dataset.enquirySource) data.set('source',form.dataset.enquirySource);
  const suburb = String(data.get('suburb') ?? '').trim();
  const postcode = /^(?:(.*?)\s+)?(\d{4})$/.exec(suburb);
  if (postcode) {
    data.set('suburb',postcode[1] ?? '');
    data.set('postcode',postcode[2]);
  }
  return label(form,'service');
}

function motion(form: HTMLFormElement) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add({motion:'(prefers-reduced-motion: no-preference)',desktop:'(min-width:900px)'},context=>{
    if (!context.conditions?.motion) return;
    const intro = form.querySelectorAll('.brief-panel h1, .intake-panel');
    gsap.from(intro,{y:12,opacity:.68,stagger:.07,duration:.48,ease:'power2.out',clearProps:'transform,opacity'});
    for (const card of document.querySelectorAll<HTMLElement>('.resource-card')) {
      gsap.from(card,{y:13,opacity:.68,duration:.42,ease:'power2.out',clearProps:'transform,opacity',
        scrollTrigger:{trigger:card,start:'top 94%',once:true}});
      const image = card.querySelector('img');
      if (image && context.conditions.desktop) {
        gsap.fromTo(image,{yPercent:-3,scale:1.07},{yPercent:3,scale:1.07,ease:'none',
          scrollTrigger:{trigger:card,start:'top bottom',end:'bottom top',scrub:.7}});
      }
    }
  });
}

export function initContactForm(form: HTMLFormElement, locale: Locale, languageLink: HTMLAnchorElement | null) {
  const audienceField = form.querySelector<HTMLSelectElement>('#audience');
  const systemField = form.querySelector<HTMLSelectElement>('#system');
  const serviceField = form.querySelector<HTMLSelectElement>('#service');
  if (!audienceField || !systemField || !serviceField) return;
  const fields = {audience:audienceField,system:systemField,service:serviceField};
  const firstField = form.querySelector<HTMLInputElement>('#name') ?? form;
  const systemGroups = Array.from(systemField.querySelectorAll<HTMLOptGroupElement>('optgroup[data-contact-systems]'));
  const cue = form.querySelector<HTMLElement>('[data-contact-system-cue]');
  const summary = form.querySelector<HTMLElement>('[data-contact-summary]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const defaultAudience = findEnquiryAudience(audienceField.value) ?? 'residential';
  const defaultSystem = systemField.value;
  const defaultService = serviceField.value;
  const validServices = new Set(Array.from(serviceField.options,item=>item.value));
  const rememberedSystems = new Map<string,string>();
  const embedded = form.hasAttribute('data-enquiry-embedded');
  const parameterFor = (key: SelectionField) => embedded ? 'enquiry-' + key : key;

  function readEnquiryParams() {
    const query = new URLSearchParams(location.search);
    if (!embedded) return query;
    const enquiry = new URLSearchParams();
    for (const key of selectionFields) {
      const value = query.get(parameterFor(key));
      if (value !== null) enquiry.set(key,value);
    }
    return enquiry;
  }

  let contextParams = readEnquiryParams();

  function showSystems(audience: EquipmentCategory, requested?: string) {
    const group = systemGroups.find(item=>item.dataset.contactSystems === audience);
    if (!group) return;
    const choices = Array.from(group.querySelectorAll('option'),item=>item.value);
    const candidates = [requested ?? rememberedSystems.get(audience), requested ? 'not-sure' : defaultSystem, choices[0]];
    const next = candidates.find(value=>value && choices.includes(value)) ?? '';
    fields.system.replaceChildren(group);
    fields.system.value = next;
    rememberedSystems.set(audience,next);
  }

  function linkState() {
    if (!languageLink) return;
    const target = new URL(languageLink.href);
    target.search = embedded ? location.search : '';
    if (!embedded) {
      for (const key of ['article','question','source','area','issue']) {
        const value = contextParams.get(key);
        if (value && /^[a-z0-9-]{1,80}$/i.test(value)) target.searchParams.set(key,value);
      }
      const customer = code(contextParams.get('customer') || contextParams.get('audience'));
      if (code(contextParams.get('source')) === 'faq' && alias(faqAudiences,customer)) {
        target.searchParams.set('customer',customer);
      }
    }
    for (const key of selectionFields) {
      const value = fields[key].value;
      if (value) target.searchParams.set(parameterFor(key),value);
      else target.searchParams.delete(parameterFor(key));
    }
    target.hash = location.hash;
    languageLink.href = target.href;
  }

  function updateSummary() {
    if (cue) cue.textContent = fields.system.selectedOptions[0]?.dataset.cue ?? '';
    if (summary) summary.textContent = selectionFields.map(name=>label(form,name)).filter(Boolean).join(' · ');
    linkState();
  }

  function applySelection(params: URLSearchParams) {
    const source = code(params.get('source'));
    const article = lookup<AdviceEnquiryArticle>('advice-enquiry-articles',params.get('article'));
    const faq = source === 'faq' && !article ? lookup<FaqEnquiryQuestion>('faq-enquiry-questions',params.get('question')) : undefined;
    const area = findLinkedArea(params.get('area'));
    const requestedAudience = code(params.get('audience'));
    const customerType = source === 'faq' ? alias(faqAudiences,code(params.get('customer')) || requestedAudience) : undefined;
    const explicitAudience = findEnquiryAudience(requestedAudience) ?? alias(audienceAliases,requestedAudience);
    const servicesKey = code(params.get('service'));
    const serviceAudience = servicesKey.endsWith('-hvac') ? findEnquiryAudience(servicesKey.slice(0,-5)) : undefined;
    const owner = article?.owner ?? faq?.owner;
    const ownerAudience = owner?.endsWith('-hvac') ? findEnquiryAudience(owner.slice(0,-5)) : undefined;
    const audienceHint = explicitAudience ?? article?.audience ?? serviceAudience ?? customerType?.audience ?? ownerAudience;
    const rawSystem = code(params.get('system') || faq?.system || area?.matchSystem || null);
    const system = rawSystem === 'bms' ? (audienceHint === 'industrial' ? 'bms-vsd' : 'controls-bms') :
      rawSystem === 'ducted' && audienceHint === 'commercial' ? 'commercial-ducted' :
      alias(systemAliases,rawSystem) ?? rawSystem;
    const matchGroup = system && system !== 'not-sure' ? systemGroups.find(group=>
      Array.from(group.querySelectorAll('option')).some(item=>item.value === system)) : undefined;
    const matchedAudience = findEnquiryAudience(matchGroup?.dataset.contactSystems ?? null);
    const audience = (system === 'ahu' ? matchedAudience : undefined) ?? explicitAudience ?? matchedAudience ?? audienceHint ??
      (faq?.audiences[0] ? faqAudiences[faq.audiences[0]].audience : undefined) ?? defaultAudience;
    fields.audience.value = audience;
    showSystems(audience,system || undefined);
    const rawIssue = code(params.get('issue') || faq?.issue || null);
    const issue = findEquipmentIssue(rawIssue);
    const service = [alias(serviceAliases,servicesKey) ?? servicesKey,owner,issue?.service]
      .find(key=>key && validServices.has(key));
    fields.service.value = service ?? defaultService;
    if (!embedded) {
      form.dataset.enquirySource = (/^[a-z0-9-]{1,48}$/.test(source) ? source : '') ||
        (article ? 'advice' : area ? 'service-areas' : '');
    }
    updateSummary();
    return {article,faq,area,issue,rawSystem,customerType};
  }

  const initial = applySelection(contextParams);
  const postcode = (contextParams.get('postcode') ?? '').trim();
  const suburb = queryText(contextParams,'suburb',80);
  const suburbWithPostcode = /^\d{4}$/.test(postcode) && !suburb.endsWith(postcode) ? [suburb,postcode].filter(Boolean).join(' ') : suburb;
  const originalSystems = findLinkedEquipment(initial.rawSystem);
  const values = {
    area:initial.area ? t(initial.area.name,locale) : '',
    suburb:suburbWithPostcode,
    asset:queryText(contextParams,'equipment',100) || originalSystems.map(item=>t(item.name,locale)).join(' · '),
    property:initial.customerType ? t(initial.customerType.label,locale) : '',
    article:initial.article?.title ?? '',
    details:queryText(contextParams,'symptom',1400) || initial.faq?.title || (initial.issue ? t(initial.issue.detail,locale) : '')
  };
  function setField(name: string, value: string) {
    const input = field(form,name);
    if (!input) return;
    input.value = input.maxLength > 0 ? value.slice(0,input.maxLength) : value;
    if (value) {
      const reveal = input.closest<HTMLElement>('[data-advice-source]');
      if (reveal) {
        reveal.hidden = false;
        input.disabled = false;
      }
      const details = input.closest('details');
      if (details) details.open = true;
    }
  }
  for (const [name,value] of Object.entries(values)) {
    if (value && !field(form,name)?.value) setField(name,value);
  }
  const baseline = new Map(editableFields.map(name=>[name,field(form,name)?.value ?? '']));
  baseline.delete('suburb');
  if (queryText(contextParams,'symptom',1400)) baseline.delete('details');
  if (queryText(contextParams,'equipment',100) || originalSystems.length) baseline.delete('asset');
  const restored = takeDraft();
  for (const name of editableFields) {
    if (typeof restored?.[name] === 'string') setField(name,restored[name]);
  }

  form.addEventListener('change',event=>{
    const target = event.target;
    if (target !== fields.audience && target !== fields.system && target !== fields.service) return;
    const audience = findEnquiryAudience(fields.audience.value);
    if (target === fields.audience && audience) showSystems(audience);
    if (target === fields.system && audience) rememberedSystems.set(audience,fields.system.value);
    updateSummary();
  });

  languageLink?.addEventListener('click',event=>{
    linkState();
    if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      storeDraft(form,baseline,new URL(languageLink.href).pathname);
    }
  });

  const projectLinks = embedded ? [] : document.querySelectorAll<HTMLAnchorElement>('[data-contact-route]');
  for (const link of projectLinks) {
    link.addEventListener('click',event=>{
      const target = new URL(link.href);
      if (target.origin !== location.origin || target.pathname !== location.pathname || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const url = new URL(location.href);
      if (target.searchParams.get('audience') !== fields.audience.value) url.searchParams.delete('system');
      for (const [key,value] of target.searchParams) url.searchParams.set(key,value);
      url.hash = target.hash;
      history.pushState(null,'',url);
      contextParams = url.searchParams;
      applySelection(contextParams);
      firstField.scrollIntoView({block:'center',behavior:reducedMotion.matches ? 'instant' : 'smooth'});
      firstField.focus({preventScroll:true});
    });
  }
  window.addEventListener('popstate',()=>{
    contextParams = readEnquiryParams();
    applySelection(contextParams);
  });
  window.addEventListener('hashchange',linkState);
  if (!embedded) motion(form);
}
