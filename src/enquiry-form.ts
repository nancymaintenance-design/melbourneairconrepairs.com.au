import { t } from './content.ts';
import type { Locale, Text } from './content.ts';
import { contactAudiences, contactServices, contactSystems } from './contact-data.ts';
import type { ContactSystem } from './contact-data.ts';
import type { EquipmentCategory } from './equipment-data.ts';
import { escape, value } from './html.ts';

type Service = keyof typeof contactServices;
type EnquirySelection = { audience: EquipmentCategory; system: ContactSystem; service: Service | '' };
type EnquiryPanelOptions = { selected?: string; variant?: 'service' | 'question' };

function option(key: string, label: Text, locale: Locale, selected: boolean, cue?: Text) {
  return `<option value="${escape(key)}"${selected ? ' selected' : ''}${cue ? ` data-cue="${value(cue,locale)}"` : ''}>${value(label,locale)}</option>`;
}

function field(name: string, label: Text, locale: Locale, options: string, placeholder?: Text, required = false) {
  return `<div class="field"><label for="${name}">${value(label,locale)}${required ? ' <i aria-hidden="true">*</i>' : ''}</label>
    <input id="${name}" name="${name}" ${options}${required ? ' required' : ''}${placeholder ? ` placeholder="${value(placeholder,locale)}"` : ''}></div>`;
}

function initialSelection(selected: string, question: boolean): EnquirySelection {
  const category = selected.replace(/-hvac$/,'');
  const audience = Object.hasOwn(contactAudiences,category) ? category as EquipmentCategory : 'residential';
  const systems = contactSystems[audience];
  const system = question ? systems.find(item=>item.id==='not-sure') ?? systems[0] : systems[0];
  const service = Object.hasOwn(contactServices,selected) ? selected as Service : question || selected === 'general' ? '' : 'repairs';
  return {audience,system,service};
}

function formChoices(locale: Locale, selection: EnquirySelection, optionalService: boolean) {
  const settings = Object.entries(contactAudiences) as [EquipmentCategory,Text][];
  return `<div class="project-fields">
      <div class="field"><label for="audience">${value(['Project setting','项目场景'],locale)}</label>
        <select id="audience" name="audience">
          ${settings.map(([key,label])=>option(key,label,locale,key===selection.audience)).join('')}
        </select>
      </div>
      <div class="field"><label for="system">${value(['Equipment or system','设备或系统'],locale)}</label>
        <select id="system" name="system" aria-describedby="contact-system-cue">
          ${settings.map(([key,label])=>`<optgroup data-contact-systems="${key}" label="${value(label,locale)}">
            ${contactSystems[key].map(item=>option(item.id,item.label,locale,key===selection.audience && item.id===selection.system.id,item.cue)).join('')}
          </optgroup>`).join('')}
        </select>
        <p class="system-cue" id="contact-system-cue" data-contact-system-cue>${value(selection.system.cue,locale)}</p>
      </div>
      <div class="field"><label for="service">${value(optionalService ? ['Service (optional)','需要的服务（选填）'] : ['Service required','需要的服务'],locale)}</label>
        <select id="service" name="service">${optionalService ? option('', ['Select a service if known','如已确定，可选择服务'],locale,selection.service==='') : ''}
          ${Object.entries(contactServices).map(([key,label])=>option(key,label,locale,key===selection.service)).join('')}
        </select>
      </div>
    </div>`;
}

function extraFields(locale: Locale) {
  return `<details class="contact-options">
    <summary>${value(['Additional project information (optional)','补充项目资料（选填）'],locale)}</summary>
    <div class="form-grid">
      ${field('asset',['Equipment model or asset number','设备型号或资产编号'],locale,'maxlength="100"')}
      ${field('timing',['Preferred timing','期望安排时间'],locale,'maxlength="80"')}
      ${field('property',['Property details','物业情况'],locale,'maxlength="80"')}
      ${field('area',['Melbourne region','墨尔本服务区域'],locale,'maxlength="80"')}
      <div class="field wide" data-advice-source hidden><label for="article">${value(['Related guide','相关指南'],locale)}</label><input id="article" name="article" maxlength="160" disabled></div>
    </div>
  </details>`;
}

function contactFields(locale: Locale) {
  return `<fieldset class="form-section" id="contact-details" tabindex="-1">
    <legend>${value(['Contact details','联系方式'],locale)}</legend>
    <div class="form-grid">
      ${field('name',['Name','姓名'],locale,'autocomplete="name" maxlength="100"',['Full name','您的姓名'],true)}
      ${field('phone',['Phone','电话'],locale,'type="tel" autocomplete="tel" maxlength="40"',['e.g. 0400 000 000','例如 0400 000 000'],true)}
      ${field('email',['Email','邮箱'],locale,'type="email" autocomplete="email" maxlength="160"',['name@example.com','name@example.com'],true)}
      ${field('suburb',['Suburb or postcode','郊区或邮编'],locale,'autocomplete="address-level2" maxlength="80"',['e.g. Box Hill 3128','例如 Box Hill 3128'])}
    </div>
  </fieldset>`;
}

export function enquiryDraftStatus(locale: Locale, question = false) {
  const copyLabel: Text = question ? ['Copy question','复制问题内容'] : ['Copy enquiry','复制询盘内容'];
  const draftLabel: Text = question ? ['Question draft','问题草稿'] : ['Enquiry draft','询盘草稿'];
  return `<div id="draft-status" class="draft-status" hidden><p role="status"></p><button type="button" class="btn-ghost" id="copy-draft">${value(copyLabel,locale)}</button><textarea id="draft-text" aria-label="${value(draftLabel,locale)}" readonly hidden></textarea></div>`;
}

export function enquiryPanel(locale: Locale, {selected = '', variant = 'service'}: EnquiryPanelOptions = {}) {
  const question = variant === 'question';
  const selection = initialSelection(selected,question);
  const selectedLabels = [contactAudiences[selection.audience],selection.system.label];
  if (selection.service) selectedLabels.push(contactServices[selection.service]);
  const initial = selectedLabels.map(label=>t(label,locale)).join(' · ');
  const detailsLabel:Text = question ? ['Your question','问题描述'] : ['How can we help?','您希望我们提供什么帮助？'];
  const detailsPrompt:Text = question ? ['Tell us the system, what you noticed and when it began.','请描述设备、出现的问题和发生时间。'] : ['For example, the air conditioner is running but one room stays warm.','例如 空调在运行，但有一个房间不制冷。'];
  const submitLabel:Text = question ? ['Open question draft','打开问题邮件草稿'] : ['Open enquiry draft','打开咨询邮件草稿'];
  return `<div class="intake-panel enquiry-form-panel" id="contact-project" tabindex="-1">
    <div class="form-head">
      <h2 class="display" id="contact-form-title">${value(['Enquiry form','联系表单'],locale)}</h2>
    </div>
    <div class="project-fields-body">
      ${contactFields(locale)}
      <fieldset class="form-section">
        <legend>${value(['Equipment and service','设备与服务'],locale)}</legend>
        ${formChoices(locale,selection,question || !selection.service)}
        <div class="field project-detail"><label for="details">${value(detailsLabel,locale)} <i aria-hidden="true">*</i></label>
          <textarea id="details" name="details" maxlength="1400" required placeholder="${value(detailsPrompt,locale)}"></textarea>
        </div>
      </fieldset>
      <div class="form-footer">
        <div><div class="selection-summary" id="selectionSummary" aria-live="polite">${value(['Current selection ','当前选择 '],locale)}<span data-contact-summary>${escape(initial)}</span></div>
          <p class="form-note" id="form-note">${value(['You can review and send the draft in your email app.','您可以在邮件应用中检查草稿并发送。'],locale)}</p></div>
        <button class="submit-btn" type="submit">${value(submitLabel,locale)}</button>
      </div>
      ${extraFields(locale)}
      ${enquiryDraftStatus(locale,question)}
    </div>
  </div>`;
}
