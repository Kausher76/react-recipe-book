import assert from 'node:assert/strict';
import test from 'node:test';
import { POST } from '../api/visit.js';

const visit = ({ page = '/53322', ...headers } = {}) =>
  POST(
    new Request('https://recipes.test/api/visit', {
      method: 'POST',
      headers: { host: 'recipes.test', origin: 'https://recipes.test', 'user-agent': 'Mozilla iPhone Mobile', ...headers },
      body: JSON.stringify({ page }),
    })
  ).then((r) => r.status);

test('visit alerts', async (t) => {
  const calls = [];
  let ok = true;
  t.mock.method(console, 'error', () => {});
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    calls.push({ url, body: JSON.parse(init.body) });
    return new Response('{}', { status: ok ? 200 : 401 });
  });

  assert.equal(await visit(), 503, 'not set up yet');
  process.env.TELEGRAM_BOT_TOKEN = 'TOKEN';
  process.env.TELEGRAM_CHAT_ID = '42';

  assert.equal(await visit({ origin: 'https://evil.test' }), 403);
  assert.equal(await visit({ origin: 'null' }), 403);
  assert.equal(await visit({ 'user-agent': 'Googlebot/2.1' }), 204);
  assert.equal(await visit({ page: 'not a path' }), 400);
  assert.equal(calls.length, 0, 'none of those reach Telegram');

  assert.equal(await visit({ 'x-vercel-ip-country': 'IN' }), 204);
  assert.equal(calls[0].url, 'https://api.telegram.org/botTOKEN/sendMessage');
  assert.equal(calls[0].body.chat_id, '42');
  assert.match(calls[0].body.text, /Page: \/53322\nCountry: IN\nDevice: mobile/);

  ok = false;
  assert.equal(await visit(), 502, 'Telegram error is reported');

  for (let i = 0; i < 18; i++) await visit();
  assert.equal(await visit(), 429, 'flood is capped');
  assert.equal(calls.length, 20);
});
