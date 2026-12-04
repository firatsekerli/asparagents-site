import { site, pageHead } from '../layout.mjs';
const splitHero = ({ tag, title, intro, actions }) => pageHead({ tag, title, intro, actions });

// Privacy Policy and Cookie Policy for the static asparagents.com. They keep the URLs of the WordPress pages
// (/privacy-policy/, /cookie-policy-eu/). The shop (shop.asparagents.com) keeps its own policies for orders,
// accounts and payments. DRAFT for Firat's review (20.11.2026): adapted from the asparajans.com texts and the old
// asparagents pages; processors and retention periods are the ones already confirmed for asparajans.com.
const media = '';
const updated = '24 November 2026';
// Session 10 (29.11.2026): the Privacy Policy now also covers the shop's request forms and payment pages and the
// customer records (Cloudflare, Turnstile, Resend, iyzico for card payments, Akbank, Gmail backups, business contacts from public sources). DRAFT for Firat.
const privacyUpdated = '29 November 2026';

const privacy = {
  path: '/privacy-policy/',
  title: 'Privacy Policy | asparagents',
  description: 'How asparagents handles the personal data of visitors, of people who send a request or pay through our shop, and of our customers, and the rights you have under the GDPR, the UK GDPR, the KVKK and the CCPA.',
  crumbs: [{ name: 'Privacy Policy', path: '/privacy-policy/' }],
  body: `
${splitHero({ tag: 'Legal', compact: true, title: 'Privacy [[Policy]]', intro: `<p>How we handle the personal data of visitors of asparagents.com, of people who send us a request or pay through our shop, and of our customers.</p><p>Data controller: ${site.legalName}</p>`, actions: `<div class="btns"><a class="btn" href="mailto:${site.email}">Privacy Request</a></div>`, media })}
<section class="sec"><div class="wrap prose">
<p>This Privacy Policy explains how ${site.legalName}, who runs asparagents (“we”), handles personal data on asparagents.com, in the request forms and payment pages of our <a href="${site.shop}">shop</a>, and in the customer records we keep.</p>

<h2>Who we are</h2>
<p>Name: ${site.legalName}<br>Address: ${site.address.text}<br>Email: <a href="mailto:${site.email}">${site.email}</a><br>WhatsApp: ${site.phone}</p>

<h2>Personal data we process</h2>
<ul>
  <li>Contact details: your name, email address and, if you give them, your phone number and company name.</li>
  <li>Your request: the written or voice message you send through the contact form, by email or on WhatsApp.</li>
  <li>Shop request forms (One-Time WordPress Support and the free small fix): your name, email address, business name, website address, country and the description of the issue.</li>
  <li>Payments: what you pay for, the amount, the currency, the payment method you choose and when you pay. For a bank transfer we see the payer’s name, the amount and the reference on our bank statement. If you pay by card, you enter your card details on the payment form of our payment provider iyzico; we receive only the result and a transaction reference, never your card number.</li>
  <li>Customer records: your company’s name, its contacts, the tax details for invoices (legal name, address and tax ID), and your quotes, payments, invoices and the emails we send you.</li>
  <li>Business contact details from public sources: to tell businesses about our services, we collect business contact details, such as the business name, website, business email address and phone number and the name and role of the person who runs it, from public sources such as the business’s own website and public business directories.</li>
  <li>Security data: IP address, browser and device information in our hosting provider’s security logs.</li>
  <li>Usage data: how the site is used, collected through analytics and advertising cookies, only if you accept them.</li>
</ul>

<h2>Why we use it and on what basis</h2>
<ul>
  <li>To answer your message and prepare a quote, and to perform our services: steps you asked for before a contract, and the contract itself.</li>
  <li>To send you quotes, payment links, payment reminders and payment confirmations, and to take your payment: the contract.</li>
  <li>To contact businesses about our services, with business contact details from public sources: our legitimate interest. You can object at any time by replying to our message or by email to <a href="mailto:${site.email}">${site.email}</a>; we then note your objection and do not contact you again.</li>
  <li>To protect our forms from spam: our legitimate interest. Our shop forms use Cloudflare Turnstile, which checks signals from your browser and your IP address to tell people from bots, and a hidden field that only bots fill in.</li>
  <li>To keep the website secure and prevent misuse: our legitimate interest.</li>
  <li>To measure visits and the effect of our ads: your consent, which you can withdraw at any time through “Cookie Settings”.</li>
  <li>To check which of our Google ads led to an enquiry or a purchase (enhanced conversions): your consent to advertising cookies. If you have given it and you send a form or place an order, your email address, phone number, name and address are converted in your browser into a one-way code (SHA-256 hashing) before they are sent to Google. Google uses the code only to match the enquiry to an ad click and does not receive the readable details from this measurement. Without your consent nothing is sent.</li>
  <li>To meet legal obligations, such as issuing and keeping invoices.</li>
</ul>

<h2>Who receives it</h2>
<ul>
  <li>Hosting, security, our customer records and the Turnstile spam check: Cloudflare, Inc. Our website, shop and customer database run on Cloudflare.</li>
  <li>Email: Uzman Posta (our mailbox provider).</li>
  <li>Delivery of our emails (form confirmations, payment links, reminders and payment confirmations): Resend, Inc. (USA).</li>
  <li>Card payments, if you pay by card: iyzico Ödeme Hizmetleri A.Ş. (Türkiye).</li>
  <li>Bank transfers: our bank, Akbank T.A.Ş. (Türkiye).</li>
  <li>Backup copies of our customer records: Google LLC (Gmail).</li>
  <li>Analytics and ad measurement, only with your consent: Google LLC (Google Analytics, Google Ads, Google Tag Manager), including the hashed contact details used for enhanced conversions.</li>
  <li>Usage analytics, only with your consent: Microsoft Corporation (Microsoft Clarity), which records how pages are used, such as clicks, scrolling and the steps of our forms. What you type into form fields is masked and not recorded.</li>
  <li>Public authorities, where the law requires it.</li>
</ul>
<p>We are based in Türkiye, so your data is processed in Türkiye, and some of these providers process it in other countries, mainly in the USA. Where data leaves the UK, the European Economic Area or Türkiye, the transfer relies on the safeguards the law requires, such as standard contractual clauses.</p>
<p>We do not sell your personal data.</p>

<h2>How long we keep it</h2>
<ul>
  <li>Messages and correspondence: 2 years from the last contact. If your request becomes a contract, it is kept with the contract records.</li>
  <li>Contracts, quotes, payment records and invoices: as long as the law requires (up to 10 years).</li>
  <li>Shop requests: like messages, 2 years from the last contact, or with the contract records if the request becomes an order.</li>
  <li>Business contact details from public sources: 2 years from the last contact, unless the business becomes our client. If you object, we keep only what we need to make sure we do not contact you again.</li>
  <li>Session recordings in Microsoft Clarity: 30 days.</li>
  <li>Analytics data: at most 14 months in Google Analytics. For cookie durations see the <a href="/cookie-policy-eu/">Cookie Policy</a>.</li>
  <li>Security logs: for the period our hosting provider sets.</li>
</ul>

<h2>Your rights</h2>
<p>Under the GDPR and the UK GDPR you have the right to access your personal data, to have it corrected, to have it erased, to restrict or object to its processing, to data portability and to withdraw your consent at any time. You can also complain to your data protection authority, in the UK the Information Commissioner’s Office.</p>
<p>Under the Turkish Personal Data Protection Law No. 6698 (KVKK) you have the same kinds of rights: to learn whether and how your data is processed, to have it corrected or deleted, to know who receives it, and to object to processing that harms you. You can also complain to the Personal Data Protection Authority (KVKK) in Türkiye.</p>
<p>If you live in California, the CCPA gives you the right to know which personal data we collected about you, to ask us to delete it, and to ask us not to sell it; we do not sell personal data.</p>
<p>Send your request to <a href="mailto:${site.email}">${site.email}</a>. We reply within one month.</p>

<h2>Children</h2>
<p>asparagents.com is not meant for children, and we do not knowingly collect personal data from children under 13. If you think a child has sent us personal data, contact us and we will delete it.</p>
<p class="meta">Last updated: ${privacyUpdated}</p>
</div></section>
`,
};

const cookies = {
  path: '/cookie-policy-eu/',
  title: 'Cookie Policy | asparagents',
  description: 'The necessary, analytics and advertising cookies used on asparagents.com, and how you can manage your cookie choices.',
  crumbs: [{ name: 'Cookie Policy', path: '/cookie-policy-eu/' }],
  body: `
${splitHero({ tag: 'Legal', compact: true, title: '[[Cookie]] Policy', intro: '<p>Which cookies we use on asparagents.com, why, and how you can change your choice. Analytics and advertising cookies are used only if you accept them.</p>', actions: '<div class="btns"><button type="button" class="btn" data-consent-open>Cookie Settings</button></div>', media })}
<section class="sec"><div class="wrap prose">
<p>This Cookie Policy explains how asparagents (asparagents.com), run by ${site.legalName}, uses cookies and similar technologies, and how you can control them. Our shop at <a href="${site.shop}">shop.asparagents.com</a> uses its own cookies for the cart, accounts and payments; see its cookie policy.</p>

<h2>What cookies are</h2>
<p>Cookies are small text files a website stores in your browser. They help the site work, remember your choices and, if you agree, measure how the site is used.</p>

<h2>Necessary, no consent needed</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Name</th><th>Provider</th><th>Purpose</th><th>Duration</th></tr></thead>
  <tbody>
    <tr><td>ag-consent</td><td>asparagents.com</td><td>Remembers your cookie choice (kept in the browser’s local storage).</td><td>Until you change or delete your choice</td></tr>
    <tr><td>__cf_bm</td><td>Cloudflare</td><td>Tells malicious bot traffic apart; only created when needed.</td><td>30 minutes</td></tr>
  </tbody>
</table></div>

<h2>Analytics, only with your consent</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Name</th><th>Provider</th><th>Purpose</th><th>Duration</th></tr></thead>
  <tbody>
    <tr><td>_ga</td><td>Google Analytics</td><td>Tells visits apart with a random number to count visitors and sessions.</td><td>2 years</td></tr>
    <tr><td>ag-touch</td><td>asparagents.com</td><td>Remembers the first page of your visit and the site or campaign you came from, so a message you send us shows where you found us (kept in the browser’s session storage; it reaches us only when you send a form or tap WhatsApp).</td><td>Until you close the tab</td></tr>
    <tr><td>_ga_&lt;id&gt;</td><td>Google Analytics</td><td>Stores and counts page views.</td><td>2 years</td></tr>
    <tr><td>_clck</td><td>Microsoft Clarity</td><td>Keeps the same random visitor ID across pages.</td><td>1 year</td></tr>
    <tr><td>_clsk</td><td>Microsoft Clarity</td><td>Joins the page views of one visit into one session.</td><td>1 day</td></tr>
    <tr><td>CLID</td><td>Microsoft Clarity</td><td>Recognises a returning visitor across sites that use Clarity (set on clarity.ms).</td><td>1 year</td></tr>
    <tr><td>MUID</td><td>Microsoft</td><td>Identifies the browser for Microsoft services (set on bing.com).</td><td>1 year</td></tr>
  </tbody>
</table></div>

<h2>Advertising, only with your consent</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Name</th><th>Provider</th><th>Purpose</th><th>Duration</th></tr></thead>
  <tbody>
    <tr><td>_gcl_au</td><td>Google Ads</td><td>Measures whether our Google ads led to a visit or an enquiry.</td><td>90 days</td></tr>
    <tr><td>_gcl_ls</td><td>Google Ads</td><td>Stores information about ad clicks (browser storage).</td><td>Until you clear it</td></tr>
  </tbody>
</table></div>
<p>Analytics and advertising cookies are loaded through Google Tag Manager only after you accept them.</p>

<h2>Managing cookies</h2>
<p>You can accept or reject analytics and advertising cookies in our cookie banner, and change your choice later with “Cookie Settings” at the bottom of every page. You can also delete or block cookies in your browser settings.</p>

<h2>More information</h2>
<p>See our <a href="/privacy-policy/">Privacy Policy</a> for how we handle personal data. Questions about cookies: <a href="mailto:${site.email}">${site.email}</a>, ${site.legalName}, ${site.address.text}.</p>
<p class="meta">Last updated: ${updated}</p>
</div></section>
`,
};

const notFound = {
  path: '/404.html',
  title: 'Page Not Found | asparagents',
  description: 'The page you are looking for could not be found.',
  noindex: true,
  body: `
${splitHero({ tag: '404', compact: true, title: 'Page [[Not Found]]', intro: '<p>The page you are looking for has moved or no longer exists.</p><p>Looking for a plugin? See our <a href="/plugins/">free plugins</a>. For a fix or a quote, send the <a href="/contact/">contact form</a>.</p>', actions: '<div class="btns"><a class="btn" href="/">Home Page</a><a class="btn btn-soft" href="/contact/">Contact Us</a></div>', media })}
`,
};

export default [privacy, cookies, notFound];
