// Vercel function: sends the site owner a Telegram message when someone visits.
// Needs TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in the Vercel project settings.

const BOT = /bot|crawl|spider|preview|headless|lighthouse/i;
const MAX_PER_MINUTE = 20;

// ponytail: counted per server instance, so it is a soft limit; use a shared store if abused
let windowStart = 0;
let sent = 0;

const reply = (status) => new Response(null, { status });

export async function POST(request) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chatId } = process.env;
  if (!token || !chatId) {
    console.error('Visit alerts are off: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is missing');
    return reply(503);
  }

  // Only accept visits reported by this site's own pages
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  const origin = request.headers.get('origin');
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return reply(403);

  const agent = request.headers.get('user-agent') || '';
  if (BOT.test(agent)) return reply(204);

  const page = (await request.json().catch(() => null))?.page;
  if (typeof page !== 'string' || !page.startsWith('/')) return reply(400);

  if (Date.now() - windowStart > 60_000) {
    windowStart = Date.now();
    sent = 0;
  }
  if (++sent > MAX_PER_MINUTE) return reply(429);

  const text = [
    'New visitor on Recipe Book',
    `Page: ${page.slice(0, 200)}`,
    `Country: ${request.headers.get('x-vercel-ip-country') || 'unknown'}`,
    `Device: ${/mobi|android/i.test(agent) ? 'mobile' : 'desktop'}`,
  ].join('\n');

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, link_preview_options: { is_disabled: true } }),
      signal: AbortSignal.timeout(5000),
    });
    if (res.ok) return reply(204);
    console.error('Telegram refused the message:', res.status, await res.text());
  } catch (error) {
    console.error('Could not reach Telegram:', error.name);
  }
  return reply(502);
}
