// Cloudflare Pages Function: POST /api/wa
// A visitor tapped a WhatsApp button; assets/js/site.js put a short code in the pre-filled message, "(ref AB3CD)".
// This tells the CRM what the code stands for (page, first page of the visit, referrer, utm tags, ad click), so the
// chat counts as a lead with its source once Firat logs it in the CRM (Firat 04.12.2026).
// Needs the Service Binding CRM (asparagents CRM Worker, entrypoint SiteLeads), production only; without it the
// request is accepted and nothing is stored. No personal data: the visitor has not written anything yet.

const ALLOWED_HOSTS = /^(www\.)?asparagents\.com$|^([a-z0-9-]+\.)?asparagents-site\.pages\.dev$/;
const CODE = /^[A-HJ-NP-Z2-9]{5}$/;
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
const hostOf = (url) => {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
};
const done = (status) => new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });

export async function onRequestPost({ request, env, waitUntil }) {
  if (!ALLOWED_HOSTS.test(hostOf(request.headers.get('Origin') || request.headers.get('Referer') || ''))) return done(403);
  if (Number(request.headers.get('Content-Length') || 0) > 2000) return done(413);
  let d;
  try {
    const raw = await request.text();
    if (raw.length > 2000) return done(413);
    d = JSON.parse(raw);
  } catch {
    return done(400);
  }
  if (!d || typeof d !== 'object' || !CODE.test(String(d.code || ''))) return done(400);
  if (!env.CRM) return done(204);
  const work = Promise.resolve()
    .then(() =>
      env.CRM.whatsappRef({
        brand: 'asparagents',
        code: d.code,
        page: clean(d.page, 300),
        landing: clean(d.landing, 300),
        referrer: clean(d.referrer, 200),
        utmSource: clean(d.utmSource, 100),
        utmMedium: clean(d.utmMedium, 100),
        utmCampaign: clean(d.utmCampaign, 150),
        fromAd: d.fromAd === true,
      }),
    )
    .catch(() => null);
  if (typeof waitUntil === 'function') waitUntil(work);
  else await work;
  return done(204);
}

export const onRequest = () => done(405);
