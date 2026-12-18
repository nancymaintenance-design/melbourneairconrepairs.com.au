import { randomUUID } from 'node:crypto';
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
  const draft = prepareEnquiry(fields, service, value.locale === 'zh' ? 'zh' : 'en', value.question === true);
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
    return typeof receipt?.id === 'string' && receipt.id.length > 0 ? json(202, true) : json(502);
  } catch { return json(502); }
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
