import test from 'node:test';
import assert from 'node:assert/strict';
import { POST, GET } from '../api/enquiry.ts';

process.env.RESEND_API_KEY = 'mock-not-a-real-key';
process.env.RESEND_FROM_EMAIL = 'Melbourne Aircon Repairs <enquiries@example.test>';
const origin = 'https://www.melbourneairconrepairs.com.au';
const requestId = '11111111-2222-3333-4444-555555555555';
const base = { name: 'Jimmy', phone: '0400 000 000', email: 'customer@example.test', details: 'Mock enquiry only' };
const calls = [];
const outcomes = [];
globalThis.fetch = async (url, opts) => {
  assert.equal(url, 'https://api.resend.com/emails');
  calls.push({ body: JSON.parse(opts.body), headers: opts.headers });
  const result = outcomes.shift();
  if (result instanceof Error) throw result;
  return new Response(JSON.stringify(result && result.body || { id: 'mock-receipt' }), { status: result && result.status || 200 });
};
const build = (fields, locale='en', id=requestId) => new Request(origin + '/api/enquiry', { method:'POST', headers:{ origin, 'content-type':'application/json', 'x-enquiry-source':'direct' }, body:JSON.stringify({ fields, locale, requestId:id, serviceLabel:'Repair' }) });
function reset() { calls.length=0; outcomes.length=0; }
test('enabled API and EN acknowledgement', async () => {
  reset(); assert.equal((await GET().json()).enabled, true);
  const res = await POST(build(base)); assert.equal(res.status, 202);
  assert.deepEqual(await res.json(), {accepted:true});
  assert.equal(calls.length, 2);
  assert.deepEqual(calls[0].body.to, ['handyman.lyric@gmail.com']);
  assert.equal(calls[0].body.reply_to, base.email);
  assert.deepEqual(calls[1].body.to, [base.email]);
  assert.equal(calls[1].body.reply_to,'handyman.lyric@gmail.com');
  assert.match(calls[1].body.text,/Hi Jimmy,/);
  assert.match(calls[1].body.text,/0425 170 688/);
  assert.match(calls[1].body.text,/does not confirm a booking or attendance time/);
  assert.ok(!calls[1].body.text.includes(base.details));
  assert.ok(!calls[1].body.tags.some(tag=>tag.name==='lead_id'));
  assert.notEqual(calls[0].headers['Idempotency-Key'],calls[1].headers['Idempotency-Key']);
});
test('Chinese acknowledgement and duplicate-recipient guard', async () => {
  reset();
  await POST(build(base,'en')); const key=calls[1].headers['Idempotency-Key'];
  reset();
  const r=await POST(build({...base,name:'张先生'},'zh','22222222-3333-4444-5555-666666666666'));
  assert.equal(r.status,202); assert.match(calls[1].body.text,/张先生，您好/);
  assert.match(calls[1].body.text,/0425 170 688/);
  assert.match(calls[1].body.text,/不代表预约或到访时间已确认/);
  assert.equal(calls[1].headers['Idempotency-Key'],key);
});
test('no customer email means only a business enquiry', async () => {
  reset(); assert.equal((await POST(build({...base,email:''}))).status,202); assert.equal(calls.length,1);
});
test('invalid email is rejected before either send', async () => {
  reset(); assert.equal((await POST(build({...base,email:'bad'}))).status,400); assert.equal(calls.length,0);
});
test('failed primary delivery never sends acknowledgement', async () => {
  reset(); outcomes.push({status:403}); assert.equal((await POST(build(base))).status,502); assert.equal(calls.length,1);
});
test('failed primary receipt prevents acknowledgement', async () => {
  reset(); outcomes.push({body:{}}); assert.equal((await POST(build(base))).status,502); assert.equal(calls.length,1);
});
test('acknowledgement failure never changes successful primary status', async () => {
  reset(); outcomes.push({status:200},{status:429}); assert.equal((await POST(build(base))).status,202); assert.equal(calls.length,2);
  reset(); outcomes.push({status:200},new Error('mock timeout')); assert.equal((await POST(build(base))).status,202); assert.equal(calls.length,2);
});
test('untrusted name cannot inject a link into acknowledgement', async () => {
  reset(); await POST(build({...base,name:'https://example.test'})); assert.match(calls[1].body.text,/^Hello,/); assert.ok(!calls[1].body.text.includes('https://example.test'));
});
