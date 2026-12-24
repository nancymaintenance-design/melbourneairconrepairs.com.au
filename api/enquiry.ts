import { createHash, randomUUID } from 'node:crypto';
import { email } from '../src/content.ts';
import { prepareEnquiry, validPhone } from '../src/enquiry.ts';

const allowedFields = [
  'name', 'phone', 'email', 'project-setting', 'system-selection', 'service', 'property',
  'area', 'suburb', 'postcode', 'timing', 'asset', 'article', 'details', 'source', 'audience',
];

const json = (status: number, accepted = false) => Response.json({ accepted }, { status });

export function GET() {
  return Response.json({ enabled: Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL) }, {
    headers: { 'Cache-Control': 'no-store' },
  });
}

export async function POST(request: Request) {
  if (request.method !== 'POST') return json(405);
  const origin = request.headers.get('origin');
  if (origin !== new URL(request.url).origin) return json(403);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return json(415);

  const raw = await request.text();
  if (raw.length > 14000) return json(413);
  let value: Record<string, unknown>;
  try { value = JSON.parse(raw); } catch { return json(400); }
  if (!value || typeof value !== 'object' || !value.fields || typeof value.fields !== 'object') return json(400);
  const fields = new FormData();
  const input = value.fields as Record<string, unknown>;
  for (const key of allowedFields) {
    const item = input[key];
    if (item == null) continue;
    if (typeof item !== 'string' || item.length > (key === 'details' ? 4000 : 500)) return json(400);
    fields.set(key, item.trim());
  }
  const name = String(fields.get('name') || '');
  const phone = String(fields.get('phone') || '');
  const replyTo = String(fields.get('email') || '');
  if (!name || !validPhone(phone) || !String(fields.get('details') || '')) return json(400);
  if (replyTo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyTo)) return json(400);

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) return json(503);

  const service = typeof value.serviceLabel === 'string'
    ? value.serviceLabel.trim().replace(/[\r\n]+/g, ' ').slice(0, 130)
    : '';
  const locale = value.locale === 'zh' ? 'zh' : 'en';
  const draft = prepareEnquiry(fields, service, locale, value.question === true);
  const id = typeof value.requestId === 'string' && /^[a-f0-9-]{36}$/i.test(value.requestId)
    ? value.requestId : randomUUID();
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + apiKey,
        'Content-Type': 'application/json',
        'Idempotency-Key': 'melbourne-hvac-enquiry-' + id,
      },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        from, to: [email], ...(replyTo ? { reply_to: replyTo } : {}),
        subject: draft.subject, text: draft.body,
        tags: resendLeadTags(request.headers, id),
      }),
    });
    if (!response.ok) return json(502);
    const receipt = await response.json();
    if (typeof receipt?.id !== 'string' || receipt.id.length === 0) return json(502);
    // The business enquiry is already accepted. A failed customer acknowledgement
    // must never make the visitor resubmit or duplicate the business enquiry.
    if (replyTo) await acknowledgeCustomer(apiKey, from, replyTo, name, locale);
    return json(202, true);
  } catch { return json(502); }
}

// Plain-text acknowledgement; do not echo project details or user-supplied links.
async function acknowledgeCustomer(apiKey: string, from: string, recipient: string, name: string, locale: 'en' | 'zh') {
  const cleanedName = name.trim().replace(/[\r\n\t]+/g, ' ').slice(0, 60);
  const safeName = /^[\p{L}\p{M} .’'-]+$/u.test(cleanedName) && /\p{L}/u.test(cleanedName) ? cleanedName : '';
  const subject = locale === 'zh' ? '已收到您的空调维修服务咨询 | Ellis Services Group' : 'We have received your air conditioning enquiry | Ellis Services Group';
  const text = locale === 'zh'
    ? [
      safeName ? safeName + '，您好：' : '您好：',
      '我们已收到您的空调维修、安装或维护咨询。',
      '团队可能正在现场施工，无法及时查看邮件。',
      '如需紧急帮助，请直接致电 0425 170 688，不要等待邮件回复。',
      '我们会通过您提供的联系方式与您联系。此回执不代表预约或到访时间已确认。',
      'Ellis Services Group | 墨尔本空调服务团队',
    ].join('\r\n\r\n')
    : [
      safeName ? 'Hi ' + safeName + ',' : 'Hello,',
      'Thank you for your enquiry about air conditioning services. We have received your message.',
      'Our team may be on site and unable to check emails immediately.',
      'If you need urgent assistance, please call 0425 170 688 directly rather than waiting for an email reply.',
      'We will contact you using the details you provided. This acknowledgement does not confirm a booking or attendance time.',
      'Ellis Services Group | Melbourne Air Conditioning Team',
    ].join('\r\n\r\n');
  // At most one acknowledgement per recipient in an hourly bucket, including retries.
  // Separate it from the lead email to avoid double-counting enquiries.
  const bucket = Math.floor(Date.now() / 3_600_000);
  const recipientHash = createHash('sha256').update(recipient.toLowerCase() + ':' + bucket).digest('hex');
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + apiKey,
        'Content-Type': 'application/json',
        'Idempotency-Key': 'melbourne-hvac-ack-' + recipientHash,
      },
      signal: AbortSignal.timeout(2500),
      body: JSON.stringify({
        from, to: [recipient], reply_to: email, subject, text,
        tags: [{ name: 'message_type', value: 'enquiry_acknowledgement' }, { name: 'site', value: 'melbourneairconrepairs-com-au' }],
      }),
    });
    // An idempotency conflict is expected when a recipient already received an
    // acknowledgement with a different name or language in this hour.
    if (!response.ok && response.status !== 409) console.warn('HVAC acknowledgement not accepted:', response.status);
  } catch {
    console.warn('HVAC acknowledgement request failed');
  }
}

// Keep attribution on the Resend request, separate from the visible message.
function resendLeadTags(headers: Headers, reference: unknown) {
  const read = (name: string) => {
    if (!headers) return '';
    if (typeof globalThis.Headers !== 'undefined' && headers instanceof globalThis.Headers) return headers.get(name) || '';
    const value = (headers as unknown as Record<string, string | undefined>)[name];
    return typeof value === 'string' ? value : '';
  };
  const label = (value: unknown) => typeof value === 'string' && /^[a-z0-9][a-z0-9_-]{0,69}$/i.test(value)
    && !/\d{7}/.test(value) ? value.toLowerCase() : 'unknown';

  const tags = [
    { name: 'lead_site', value: 'melbourneairconrepairs-com-au' },
    { name: 'lead_source', value: label(read('x-enquiry-source')) },
    { name: 'lead_medium', value: label(read('x-enquiry-medium')) }
  ];
  if (typeof reference === 'string' && /^[a-z0-9_-]{8,80}$/i.test(reference)) {
    tags.push({ name: 'lead_id', value: reference });
  }
  return tags;
}
