// Checks a contact request and saves it. Reports success only after the database confirms.
const topics = ['cle', 'faculty', 'ready', 'manage', 'sponsors', 'general'];

export function validate(input) {
  const topic = typeof input?.topic === 'string' ? input.topic : '';
  const email = typeof input?.email === 'string' ? input.email.trim() : '';
  if (!topics.includes(topic)) return { error: 'Choose a topic.' };
  if (email.length > 254 || !/^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/.test(email)) return { error: 'Enter a full email address, like name@example.org.' };
  if (input.consent !== true) return { error: 'Tick the consent box so we can reply to you.' };
  return { topic, email };
}

export function createHandler({ url, key, extraOrigin = '', send = fetch }) {
  const allowed = ['https://restitutioned.com', extraOrigin].filter(Boolean);
  return async (req) => {
    const origin = req.headers.get('origin') ?? '';
    const headers = {
      'Access-Control-Allow-Origin': allowed.includes(origin) ? origin : allowed[0],
      'Access-Control-Allow-Methods': 'POST',
      'Access-Control-Allow-Headers': 'content-type',
      Vary: 'Origin',
      'Cache-Control': 'no-store',
    };
    const answer = (status, result, message) => Response.json({ result, message }, { status, headers });

    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (req.method !== 'POST') return answer(405, 'error', 'Please use the form on the website.');
    if (!allowed.includes(origin)) return answer(403, 'error', 'Please send the form from restitutioned.com.');

    let input;
    try {
      const text = await req.text();
      if (text.length > 4096) return answer(413, 'error', 'That request is too long. It was not sent.');
      input = JSON.parse(text);
    } catch {
      return answer(400, 'error', 'We could not read the form. Your request was not sent.');
    }
    const clean = validate(input);
    if (clean.error) return answer(422, 'error', clean.error);

    try {
      const res = await send(`${url}/rest/v1/rpc/submit_contact_request`, {
        method: 'POST',
        headers: { apikey: key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_topic: clean.topic, p_email: clean.email }),
        signal: AbortSignal.timeout(10000),
      });
      const result = res.ok ? await res.json() : null;
      if (result === 'saved') return answer(200, 'saved', 'We received your request.');
      if (result === 'busy') return answer(429, 'error', 'The form is busy. Your request was not sent. Please try again later.');
      console.error('Contact request not saved. Database status:', res.status);
    } catch (e) {
      console.error('Contact request not saved:', e.name);
    }
    return answer(502, 'error', 'We could not confirm that your request was saved. Please try again later.');
  };
}
