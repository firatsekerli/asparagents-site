// asparagents.com: WooCommerce links that carry their meaning in the query string (?download_file= in order emails,
// ?add-to-cart=, ?wc-api= payment callbacks) cannot be matched by _redirects, so they are sent to the shop here.
// It also shows prices in the visitor's currency for the main markets (Firat 22.11.2026: the same number, "447 dollars
// becomes 447 euro"): amounts in <span class="m"> get the local sign and <span class="cur-note"> sentences are replaced.
// Everyone else (South Africa, Canada, Australia and New Zealand included: they are charged in US dollars, plan
// decision) and the structured data stay in US dollars. UK monthly services are charged in US dollars too, so in the UK
// only one-time amounts change; monthly amounts are marked <span class="m mo">. ?cc=GB etc.
// previews a country. public/_routes.json limits this function to the pages that show prices and "/api/*".
// The shop is retired (04.12.2026): old shop links go to the free plugins, old WordPress query links to the page itself.
const SHOP_KEYS = ['download_file', 'add-to-cart', 'wc-api', 'wc-ajax', 'order', 'key'];
const KEYS = [...SHOP_KEYS, 'p', 'page_id', 'post_type', 's'];

const EURO = ['AT', 'BE', 'HR', 'CY', 'EE', 'FI', 'FR', 'DE', 'GR', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PT', 'SK', 'SI', 'ES'];
// [sign, name, monthly too]
const CURRENCIES = {
  GB: ['£', 'pounds sterling', false],
  ...Object.fromEntries(EURO.map((c) => [c, ['€', 'euros', true]])),
};

// Google Ads landing pages (Firat 23.11.2026): one page per ad group, so the old shared pages with ?trade= and ?need=
// headline variants now redirect to the matching page. The query string (gclid and the rest) is kept.
const OLD_LANDING = {
  '/websites-for-tradesmen/': { param: 'trade', fallback: '/website-design-for-tradesmen/', to: { plumbers: '/website-for-plumbers/', electricians: '/website-for-electricians/' } },
  '/website-help/': { param: 'need', to: { wordpress: '/wordpress-help/', fix: '/wordpress-help/', developer: '/wordpress-help/', maintenance: '/wordpress-help/' } },
};
function oldLanding(url) {
  const path = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;
  const o = OLD_LANDING[path];
  if (!o) return null;
  const v = (url.searchParams.get(o.param) || '').toLowerCase();
  const to = o.to[v] || o.fallback;
  if (!to) return null;
  const q = new URLSearchParams(url.search); q.delete(o.param);
  const qs = q.toString();
  return `${url.origin}${to}${qs ? `?${qs}` : ''}`;
}

function localPrices(response, [sign, name, monthly]) {
  const note = monthly
    ? `Prices are shown in ${name} for your country, and your quote lists the exact amount before we start.`
    : `One-time prices are shown in ${name} for your country; monthly services are charged in US dollars. Your quote lists the exact amount before we start.`;
  return new HTMLRewriter()
    .on(monthly ? 'span.m' : 'span.m:not(.mo)', { text: (t) => { if (t.text.includes('$')) t.replace(t.text.replace('$', sign)); } })
    .on('span.cur-note', { element: (el) => el.setInnerContent(note) })
    .transform(response);
}

// IndexNow key (search engine recrawl requests, 22.11.2026), served here because build.mjs copies a fixed file list.
const INDEXNOW_KEY = 'f41f2651db5847bc866ec4cee45457d3';

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  const moved = oldLanding(url);
  if (moved) return Response.redirect(moved, 301);
  if (url.pathname === `/${INDEXNOW_KEY}.txt`) return new Response(INDEXNOW_KEY, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
  if (!url.pathname.startsWith('/api/') && KEYS.some((k) => url.searchParams.has(k))) {
    return Response.redirect(SHOP_KEYS.some((k) => url.searchParams.has(k)) ? `${url.origin}/plugins/` : `${url.origin}${url.pathname}`, 301);
  }
  const res = await next();
  if (url.pathname.startsWith('/api/') || request.method !== 'GET' || !(res.headers.get('content-type') || '').includes('text/html')) return res;
  const pick = (url.searchParams.get('cc') || '').toUpperCase();
  const country = /^[A-Z]{2}$/.test(pick) ? pick : (request.cf && request.cf.country) || '';
  const cur = CURRENCIES[country];
  // The multi-step quote form starts the phone field with the visitor's country code (data-cc, read by site.js).
  const hasStepForm = /^\/(website-design-for-tradesmen|website-for-plumbers|website-for-electricians|wordpress-help|website-help|web-design-cork)\/$/.test(url.pathname);
  if (!cur && !(hasStepForm && country)) return res;
  let out = cur ? localPrices(res, cur) : res;
  if (hasStepForm && country) out = new HTMLRewriter().on('form[data-steps]', { element: (el) => el.setAttribute('data-cc', country) }).transform(out);
  const headers = new Headers(out.headers);
  headers.set('cache-control', 'private, max-age=0, must-revalidate');
  headers.set('vary', 'CF-IPCountry');
  headers.delete('etag');
  return new Response(out.body, { status: out.status, headers });
}
