import assert from 'node:assert/strict';
import { glob, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'cheerio';
import { appendContactDraftFields } from '../src/contact-client.ts';
import { contactAudiences, contactServices, contactSystems } from '../src/contact-data.ts';
import { email, t } from '../src/content.ts';
import { prepareEnquiry } from '../src/enquiry.ts';

const dist = fileURLToPath(new URL('../dist/',import.meta.url));
const locales = ['en','zh'];
const sections = ['', 'contact', 'advice', 'service-areas'];
const required = ['name','phone','email','details'];
const fields = ['name','phone','email','suburb','audience','system','service','details','asset','timing','property','area','article'];
const labels = {
  setting:['Project setting','项目场景'], system:['System','设备或系统'], service:['Service','服务类型'],
  customer:['Customer type','客户类型'], suburb:['Suburb','所在区'], postcode:['Postcode','邮编'],
  property:['Property type','物业类型'], article:['Related guide','相关指南'],
  details:['Project details','项目详情'], question:['Question','问题描述']
};

const htmlPath = (locale,section) => [locale === 'zh' ? 'zh' : '',section,'index.html'].filter(Boolean).join('/');
const readHtml = async path => load(await readFile(join(dist,path),'utf8'));
const ids = elements => elements.map((_,element)=>element.attribs.id).get();
const mailForms = $ => $('form').filter((_,element)=>($(element).attr('action') ?? '').trim().toLowerCase().startsWith('mailto:'));
const stylesheet = '/assets/enquiry-form.css';

function checkOptions($, options, expected, locale, path) {
  const choices = options.toArray().map(element=>[$(element).val(),$(element).text().trim()]);
  assert.deepEqual(choices,expected.map(([id,title])=>[id,t(title,locale)]),path);
}

function normalizePanel(panel, question) {
  const $ = load(panel.toString(),null,false);
  $('[selected]').removeAttr('selected');
  $('#service option[value=""]').remove();
  $('#contact-system-cue, [data-contact-summary]').empty();
  if (question) {
    $('label[for="service"]').text('');
    $('label[for="details"]').contents().filter((_,node)=>node.type === 'text').remove();
    $('#details').removeAttr('placeholder');
    $('button[type="submit"], #copy-draft').empty();
    $('#draft-text').removeAttr('aria-label');
  }
  return $.html().replace(/>\s+</g,'><').trim();
}

function verifyForm($, section, locale, path) {
  const question = section === 'advice';
  const form = $('main form#enquiryForm');
  assert.equal(form.length,1,path+' enquiry ID');
  assert.equal(mailForms($).length,1,path+' mail form count');
  assert.equal(form.attr('action'),'mailto:'+email,path);
  assert.equal(form.attr('method'),'post',path);
  assert.equal(form.attr('enctype'),'text/plain',path);
  assert.ok(form.is('[data-contact-editorial-form]'),path);
  assert.equal(form.is('[data-enquiry-embedded]'),section !== 'contact',path+' host');
  assert.equal(form.is('[data-question-enquiry]'),question,path+' question mode');
  assert.equal($('link[rel="stylesheet"]').filter((_,element)=>$(element).attr('href') === stylesheet).length,1,path+' shared stylesheet');

  const pageIds = ids($('[id]'));
  assert.equal(new Set(pageIds).size,pageIds.length,path+' unique IDs');
  for (const attribute of ['aria-labelledby','aria-describedby']) {
    const references = (form.attr(attribute) ?? '').split(/\s+/).filter(Boolean);
    assert.ok(references.length,path+' '+attribute);
    for (const reference of references) assert.ok(pageIds.includes(reference),path+' '+reference);
  }

  const panel = form.find('.enquiry-form-panel#contact-project');
  assert.equal(panel.length,1,path+' panel');
  const controls = panel.find('input[name],select[name],textarea[name]');
  assert.deepEqual(ids(controls),fields,path+' field order');
  assert.deepEqual(ids(controls.filter('[required]')),required,path+' required fields');
  for (const element of controls.toArray()) {
    const {id,name} = element.attribs;
    assert.equal(name,id,path+' '+id);
    const label = panel.find(`label[for="${id}"]`);
    assert.equal(label.length,1,path+' unique label for '+id);
    assert.ok(label.text().trim(),path+' visible label for '+id);
  }

  const audiences = Object.entries(contactAudiences);
  checkOptions($,panel.find('select#audience option'),audiences,locale,path+' audience options');
  const groups = panel.find('select#system optgroup');
  assert.deepEqual(groups.map((_,element)=>$(element).attr('data-contact-systems')).get(),audiences.map(([key])=>key),path+' system groups');
  for (const [key,groupLabel] of audiences) {
    const group = groups.filter((_,element)=>$(element).attr('data-contact-systems') === key);
    assert.equal(group.attr('label'),t(groupLabel,locale),path+' '+key+' group label');
    checkOptions($,group.find('option'),contactSystems[key].map(item=>[item.id,item.label]),locale,path+' '+key+' system options');
    assert.equal(group.find('option[data-cue]').length,contactSystems[key].length,path+' '+key+' system descriptions');
  }
  const service = panel.find('select#service');
  assert.deepEqual(service.find('option').map((_,element)=>$(element).val()).get(),question ? ['',...Object.keys(contactServices)] : Object.keys(contactServices),path+' service choices');
  checkOptions($,service.find('option:not([value=""])'),Object.entries(contactServices),locale,path+' service labels');
  for (const [field,expected] of [['audience','residential'],['system',question ? 'not-sure' : 'wall-split'],['service',question ? '' : 'repairs']]) {
    const selected = panel.find(`select#${field} option[selected]`);
    assert.equal(selected.length,1,path+' selected '+field);
    assert.equal(selected.val(),expected,path+' default '+field);
  }

  const optional = panel.find('details.contact-options');
  assert.equal(optional.length,1,path+' optional details');
  assert.ok(optional.children('summary').text().trim(),path+' optional details label');
  assert.deepEqual(ids(optional.find('input[name]')),fields.slice(8),path+' optional fields');
  assert.equal(optional.find('[data-advice-source][hidden] #article[disabled]').length,1,path+' related discussion field');
  assert.equal(panel.find('button[type="submit"]').length,1,path+' submit button');
  assert.equal(panel.find('#draft-status[hidden] #copy-draft[type="button"]').length,1,path+' copy draft control');
  assert.equal(panel.find('#draft-status #draft-text[readonly][hidden]').length,1,path+' draft fallback');
  if (section === 'service-areas') {
    const search = $('main form[data-suburb-search]');
    assert.equal(search.length,1,path+' area search');
    assert.equal(search.attr('action'),(locale === 'zh' ? '/zh' : '')+'/contact/#enquiryForm',path+' search destination');
    assert.ok(!search.is('[method]') || search.attr('method').toLowerCase() === 'get',path+' search method');
    assert.equal(search.find('input[type="search"][name="suburb"][list="area-suburbs"]').length,1,path+' suburb search input');
  }
  return panel;
}

function verifyDraft($, locale, {question,audience,system,service,suburb,expectedSuburb,postcode}) {
  const data = new FormData();
  const details = 'Air conditioner is running with weak airflow.';
  const property = 'Ground floor office';
  const article = 'Cooling and airflow guide';
  for (const [key,value] of Object.entries({name:'Sample Person',phone:'0400 000 000',email:'test@example.com',property,article,details,audience,system,service,suburb})) data.set(key,value);
  const choices = new Map([['audience',audience],['system',system],['service',service]].map(([key,value])=>{
    const selected = $(`#enquiryForm select[name="${key}"] option`).filter((_,option)=>$(option).val() === value);
    assert.equal(selected.length,1,key+' draft choice');
    return [key,new DraftSelect(value,selected.text().trim())];
  }));
  const form = {
    dataset:{},
    elements:{namedItem:key=>choices.get(key)}
  };
  const serviceLabel = appendContactDraftFields(form,data);
  const expectedService = service ? choices.get('service').selectedOptions[0].textContent : '';
  assert.equal(serviceLabel,expectedService,locale+' serialized service choice');
  const draft = prepareEnquiry(data,serviceLabel,locale,question);
  const lines = draft.body.split('\r\n');
  const expected = [[labels.setting,choices.get('audience').selectedOptions[0].textContent],
    [labels.system,choices.get('system').selectedOptions[0].textContent],[labels.service,expectedService],
    [labels.suburb,expectedSuburb],[labels.postcode,postcode],[labels.property,property],[labels.article,article],
    [question ? labels.question : labels.details,details]];
  for (const [label,value] of expected) {
    const prefix = t(label,locale)+': ';
    assert.deepEqual(lines.filter(line=>line.startsWith(prefix)),value ? [prefix+value] : [],locale+' draft '+prefix);
  }
  assert.ok(!lines.some(line=>line.startsWith(t(labels.customer,locale)+': ')),locale+' single project setting');
  assert.equal(draft.subject,question ? t(['Ellis HVAC question','Ellis 暖通空调问题'],locale) : t(['Ellis HVAC enquiry - ','Ellis 暖通空调询盘：'],locale)+expectedService);
}

// Only the select values and labels are needed to exercise the draft serializer in Node.
class DraftSelect {
  constructor(value,text) {
    this.value = value;
    this.selectedOptions = [{textContent:text}];
  }
}

await readFile(join(dist,stylesheet.slice(1)));
const expectedPaths = new Set(locales.flatMap(locale=>sections.map(section=>htmlPath(locale,section))));
const actualPaths = new Set();
for await (const file of glob('**/*.html',{cwd:dist})) {
  const path = file.replaceAll('\\','/');
  const $ = await readHtml(path);
  const count = mailForms($).length;
  assert.equal(count,expectedPaths.has(path) ? 1 : 0,path+' legacy or missing mail form');
  if (count) actualPaths.add(path);
}
assert.deepEqual(actualPaths,expectedPaths);

const originalSelect = Object.getOwnPropertyDescriptor(globalThis,'HTMLSelectElement');
Object.defineProperty(globalThis,'HTMLSelectElement',{value:DraftSelect,configurable:true});
try {
  for (const locale of locales) {
    const contact = verifyForm(await readHtml(htmlPath(locale,'contact')),'contact',locale,htmlPath(locale,'contact'));
    for (const section of sections.filter(section=>section !== 'contact')) {
      const path = htmlPath(locale,section);
      const $ = await readHtml(path);
      const panel = verifyForm($,section,locale,path);
      const question = section === 'advice';
      assert.equal(normalizePanel(panel,question),normalizePanel(contact,question),path+' shared panel structure');
      if (section === 'service-areas') verifyDraft($,locale,{question:false,audience:'commercial',system:'vrf',service:'repairs',suburb:'Box Hill 3128',expectedSuburb:'Box Hill',postcode:'3128'});
      if (question) {
        verifyDraft($,locale,{question:true,audience:'industrial',system:'chiller',service:'',suburb:'3000',expectedSuburb:'',postcode:'3000'});
        verifyDraft($,locale,{question:true,audience:'residential',system:'wall-split',service:'maintenance',suburb:'Brighton',expectedSuburb:'Brighton',postcode:''});
      }
    }
  }
} finally {
  if (originalSelect) Object.defineProperty(globalThis,'HTMLSelectElement',originalSelect);
  else delete globalThis.HTMLSelectElement;
}

console.log('Verified eight enquiry forms across English and Chinese, including shared structure, equipment choices and draft fields.');
