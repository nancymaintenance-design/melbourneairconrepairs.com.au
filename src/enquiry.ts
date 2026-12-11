import { email, t } from './content.ts';
import type { Locale, Text } from './content.ts';
import type { EquipmentCategory } from './equipment-data.ts';

export interface AdviceEnquiryArticle {
  title: string;
  owner: string;
  audience: EquipmentCategory;
}

export const enquiryAudiences: Record<EquipmentCategory,Text> = {
  residential:['Residential','住宅'],
  commercial:['Commercial','商业'],
  industrial:['Industrial and facilities','工业与设施']
};

export function findEnquiryAudience(value: string | null) {
  if (value && Object.hasOwn(enquiryAudiences,value)) return value as EquipmentCategory;
}

const fields: [string,Text][] = [
  ['name',['Name','姓名']],['phone',['Phone','电话']],['email',['Email','邮箱']],
  ['project-setting',['Project setting','项目场景']],['system-selection',['System','设备或系统']],
  ['service',['Service','服务类型']],['property',['Property type','物业类型']],
  ['area',['Melbourne region','墨尔本服务区域']],['suburb',['Suburb','所在区']],['postcode',['Postcode','邮编']],
  ['timing',['Preferred timing','期望时间']],
  ['asset',['Equipment or asset number','设备或资产编号']],['article',['Related guide','相关指南']],
  ['details',['Project details','项目详情']],['source',['Enquiry source','咨询来源']]
];

export function validPhone(input: string) {
  const digits = input.replace(/\D/g,'').length;
  return /^\+?[\d ()-]+$/.test(input) && digits >= 8 && digits <= 15;
}

export function prepareEnquiry(data: FormData, serviceLabel: string, locale: Locale, question = false) {
  const audience = findEnquiryAudience(String(data.get('audience') ?? ''));
  const showCustomerType = question && audience && !String(data.get('project-setting') ?? '').trim();
  const selectedService = question && !data.get('service') ? '' : serviceLabel;
  const body = fields.flatMap(([field,label])=>{
    const answer = field === 'service' ? selectedService : String(data.get(field) ?? '').trim();
    if (field === 'property' && showCustomerType) return [t(['Customer type','客户类型'],locale) + ': ' + t(enquiryAudiences[audience],locale)];
    const heading = question && field === 'details' ? ['Question','问题描述'] as const : label;
    return answer ? [t(heading,locale) + ': ' + answer] : [];
  }).join('\r\n');
  return {
    subject:question ? t(['Ellis HVAC question','Ellis 暖通空调问题'],locale) : t(['Ellis HVAC enquiry - ','Ellis 暖通空调询盘：'],locale) + serviceLabel,
    body
  };
}

export function openEnquiryDraft(draft: ReturnType<typeof prepareEnquiry>) {
  // Delivery boundary. An approved enquiry API can receive the validated fields here.
  window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(draft.subject) + '&body=' + encodeURIComponent(draft.body);
}

