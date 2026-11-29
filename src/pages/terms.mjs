import { site, pageHead } from '../layout.mjs';
import { byId } from '../prices.mjs';
import { facts } from '../facts.mjs';

// Terms and Conditions, Delivery and Refund, and the Distance Selling Contract (Session 10, 29.11.2026). They replace
// the WooCommerce pages on shop.asparagents.com (same URLs, which used to redirect there). They describe how the new
// shop and CRM work: quotes, payment links by email, bank transfer (SWIFT) in USD and EUR, card payment through
// iyzico once it is offered, 50% deposits for websites, pay after approval for One-Time WordPress Support, and the
// 14-day right to cancel of consumers in the UK and the EU (Firat's answers, 29.11.2026).
// DRAFT for Firat's review: not live until he approves.
const updated = '29 November 2026';
const freeFix = facts.find((f) => f.id === 'free-fix-minutes').value;
const example = byId('wordpress-website').usd;
const mail = `<a href="mailto:${site.email}">${site.email}</a>`;
const head = (title, intro) => pageHead({ tag: 'Legal', title, intro });
if (!site.taxOffice) console.warn('PENDING Firat: the tax office (site.taxOffice) for the seller details on the legal pages');
const taxOffice = site.taxOffice || '[tax office: to be added]';
const seller = `<p>${site.legalName}, sole proprietorship registered in Türkiye<br>Tax office: ${taxOffice}, tax number: ${site.taxNumber}<br>Address: ${site.address.text}<br>Email: ${mail}<br>Phone and WhatsApp: ${site.phone}</p>`;
const consumerWho = 'a consumer, buying for yourself and not for a business, who lives in the United Kingdom or the European Union';

const terms = {
  path: '/terms-and-conditions/',
  title: 'Terms and Conditions | asparagents',
  description: 'The terms for asparagents services: quotes, prices and currencies, payment links, bank transfer and card payment, deposits, monthly services, refunds and the right to cancel.',
  crumbs: [{ name: 'Terms and Conditions', path: '/terms-and-conditions/' }],
  body: `
${head('Terms and [[Conditions]]', '<p>The terms for our services and for the use of asparagents.com.</p>')}
<section class="sec"><div class="wrap prose">
<h2>Who we are</h2>
<p>asparagents is a brand of ${site.legalName}, a sole proprietorship registered in Türkiye. asparajans is our brand for clients in Türkiye. Both brands belong to the same business. In these terms “we” and “us” mean ${site.legalName}, and “you” means our customer or a visitor of asparagents.com.</p>
${seller}

<h2>What these terms cover</h2>
<p>These terms apply to our services (websites and online shops, SEO, local SEO and GEO, social media management, One-Time WordPress Support and the free small fix), to the request forms and payment pages in our <a href="${site.shop}">shop</a>, and to the use of asparagents.com. For work we quote, the quote is part of our contract with you. If the quote and these terms say different things, the quote applies.</p>
<p>Also part of these terms: the <a href="/delivery-and-refund/">Delivery and Refund</a> page, the <a href="/distance-selling-contract/">Distance Selling Contract</a> and the <a href="/privacy-policy/">Privacy Policy</a>.</p>

<h2>Quotes and contracts</h2>
<p>For websites, shops, tools and monthly services we send you a written quote by email. It lists the work, the price, the currency and how it is paid. A quote is valid until the date shown on it. The contract starts when you accept the quote, for example by replying that you accept it or by paying the deposit.</p>
<p>For One-Time WordPress Support and the free small fix, the contract starts when you send the request form and we confirm by email that we will take the work on.</p>

<h2>Prices, currencies and VAT</h2>
<p>Our prices are in US dollars (USD). One-time services for customers in the United Kingdom are charged in pounds sterling (GBP), and for customers in the euro countries in euros (EUR), with the same number: a service listed at $${example} costs £${example} in the UK and €${example} in the euro countries. Customers in all other countries, including Canada, Australia and New Zealand, are charged in USD. Monthly services are charged in USD, or in EUR for customers in the euro countries.</p>
<p>The amount and currency in your quote or on your payment page are the ones you pay.</p>
<p>We invoice from Türkiye and add no VAT to our prices, so the amount you pay is the amount on the invoice. If the law of your country requires you to account for VAT, GST or another tax on services bought from abroad, for example through the reverse charge, you do that yourself.</p>

<h2>How you pay</h2>
<p>We ask for each payment with a payment link, sent by email from ${site.email}. The link opens a payment page in our shop that shows what you are paying for, the amount, the currency and a payment reference. The page shows the payment methods available for your payment:</p>
<ul>
  <li>Bank transfer (SWIFT) to our account in US dollars or in euros. When you choose it, the page shows our bank details and we also email them to you. Please write the payment reference on your transfer. You pay your own bank’s charges and any charges of intermediary banks, so that the full amount arrives.</li>
  <li>Card payment through iyzico, our payment provider, where the payment page offers it. You enter your card details on iyzico’s secure payment form; we never see or store your card number. Your card issuer may charge a fee for paying in a foreign currency.</li>
</ul>
<p>If the payment page shows no method you can use, reply to our email and we will arrange the payment with you.</p>
<p>A payment link is valid for 30 days. While a payment is open, we send a reminder once a week, at most 4 reminders. An unused link expires after 30 days, and we can send you a new one at any time. Once you have chosen a bank transfer, the bank details stay valid until your money arrives. We confirm by email when your payment has arrived.</p>

<h2>Websites and online shops</h2>
<p>Websites and online shops are paid in two parts: a deposit of 50% of the price after you accept the quote, and the remaining 50% on delivery, before we hand over the logins to the finished website or shop. We start the build when the deposit has arrived. The time the work takes is agreed in the quote.</p>

<h2>One-Time WordPress Support</h2>
<p>One-Time WordPress Support fixes one issue on your website, for the price shown on our <a href="/prices/">prices page</a>. You describe the issue in the request form. We back up your website before we change anything and record our screen while we work. When the fix is done, you check it, and you pay only after you have approved the fix, through the payment link we send you. If we cannot fix the issue, you pay nothing.</p>
<p>To work on your website we need access. Create a separate user account for us and remove it when the work is done; never send us your own password by email.</p>

<h2>Free small fix</h2>
<p>We offer one free small fix per business: up to ${freeFix} of work on one issue, at no cost. A business has used its free small fix once it has sent a free fix request for its website. If the issue needs more than ${freeFix}, we tell you before we do more and offer One-Time WordPress Support or a quote.</p>

<h2>Monthly services</h2>
<p>SEO, Local SEO and GEO and Social Media Management are monthly services, paid in advance for each billing period: every month, on the same day of the month as the first payment. You can cancel at any time by email. The service then ends at the end of the billing period you have already paid for, and that billing period is not refunded.</p>

<h2>Cancellations and refunds</h2>
<p>A website or shop cancelled before the build starts is refunded in full. If it is cancelled after the build has started, we keep the 50% deposit and do not charge the remaining 50%. One-Time WordPress Support is not refunded after payment, because you pay only after you have approved the fix. Consumers in the UK and the EU also have the right to cancel described below. The details are on the <a href="/delivery-and-refund/">Delivery and Refund</a> page.</p>

<h2>Your right to cancel as a consumer in the UK or the EU</h2>
<p>If you are ${consumerWho}, you can cancel your contract with us within 14 days of the day it was concluded, without giving a reason. To cancel, tell us by email to ${mail}. You can use the model cancellation form on the <a href="/delivery-and-refund/">Delivery and Refund</a> page, but you do not have to. If you cancel within the 14 days, we refund your payments within 14 days of your cancellation, in the currency and by the method you paid with, less any amount due for work already done as described next.</p>
<p>We start work within the 14 days only if you expressly ask us to. If you asked us to start and you cancel within the 14 days, you pay only a proportionate amount for the work done up to your cancellation, and we refund the rest. For you, the rule that we keep the 50% deposit applies only after the 14 days, or once the service has been fully performed.</p>
<p>You lose the right to cancel once the service has been fully performed, if you asked us to start it within the 14 days and acknowledged that you would lose the right once it was fully performed.</p>
<p>Business customers do not have this right to cancel; for them the refund rules above apply as they are.</p>

<h2>Your part</h2>
<p>You give us the information, content and access the work needs, and you make sure you may use the texts, images and other content you send us.</p>

<h2>Liability</h2>
<p>We do our work with care and skill. We are not liable for indirect losses, such as lost profit or lost data, unless we caused them on purpose or through gross negligence. Our total liability for a service is limited to the price you paid for it. Nothing in these terms limits a liability that the law does not allow to be limited.</p>

<h2>Using asparagents.com</h2>
<p>The texts, designs and images on asparagents.com belong to us or to those who licensed them to us. You may link to our pages, but you may not copy, republish or sell our content without our written permission. We keep the information on the site up to date as well as we can, but we do not guarantee that it is complete or always available.</p>

<h2>Law and disputes</h2>
<p>These terms are governed by the law of the Republic of Türkiye. The courts and enforcement offices of Ankara settle disputes. If you are a consumer, you keep the protection of the consumer law of the country where you live, and you can also apply to the consumer bodies and courts described in the <a href="/distance-selling-contract/">Distance Selling Contract</a>.</p>

<h2>Changes to these terms</h2>
<p>We may update these terms. The version that applies to your order is the one published when you accepted the quote or sent the request.</p>
<p class="meta">Last updated: ${updated}</p>
</div></section>
`,
};

const delivery = {
  path: '/delivery-and-refund/',
  title: 'Delivery and Refund | asparagents',
  description: 'How asparagents delivers its services, when payments are refunded, the right to cancel of consumers in the UK and the EU, and what happens with unpaid payment links.',
  crumbs: [{ name: 'Delivery and Refund', path: '/delivery-and-refund/' }],
  body: `
${head('Delivery and [[Refund]]', '<p>How we deliver our services and when you get your money back.</p>')}
<section class="sec"><div class="wrap prose">
<h2>Delivery</h2>
<p>All our services are delivered online. Nothing is shipped.</p>
<ul>
  <li>Websites and online shops: we deliver the finished website or shop within the time agreed in the quote. The remaining 50% of the price is due on delivery, before we hand over the logins.</li>
  <li>One-Time WordPress Support: we fix the issue on your website and tell you by email when it is ready for you to check. We agree the timing with you by email.</li>
  <li>Free small fix: up to ${freeFix} of work on one issue, once per business, delivered the same way.</li>
  <li>Monthly services: the work described in your quote, in every billing period, with a monthly report.</li>
</ul>

<h2>Refunds</h2>
<h3>Websites and online shops</h3>
<ul>
  <li>Cancelled before the build starts: we refund the deposit in full.</li>
  <li>Cancelled after the build has started: we keep the 50% deposit, and the remaining 50% is not charged.</li>
</ul>
<h3>One-Time WordPress Support</h3>
<p>You pay only after you have checked and approved the fix, so there are no refunds after payment. If we cannot fix the issue, you pay nothing.</p>
<h3>Free small fix</h3>
<p>The free small fix costs nothing, so there is nothing to refund.</p>
<h3>Monthly services</h3>
<p>Monthly services are paid in advance for each billing period, every month on the same day as the first payment. You can cancel at any time by email. The service ends at the end of the billing period you have already paid for, and that billing period is not refunded.</p>
<h3>How refunds are paid</h3>
<p>We refund in the currency you paid in, to the bank account or card you paid from, within 14 days of the cancellation. For refunds by bank transfer, we pay our bank’s charges and you pay your bank’s charges.</p>

<h2>Consumers in the UK and the EU</h2>
<p>If you are ${consumerWho}, you can cancel within 14 days of the day the contract was concluded, without giving a reason, by email to ${mail}. We refund your payments within 14 days of your cancellation.</p>
<ul>
  <li>We start work within the 14 days only if you expressly ask us to. If you asked us to start and then cancel within the 14 days, you pay only a proportionate amount for the work done up to your cancellation, and we refund the rest.</li>
  <li>For you, the rule that we keep the 50% deposit of a website or shop applies only after the 14 days, or once the work has been fully performed.</li>
  <li>For a monthly service, a cancellation within the first 14 days means you pay for the days of service up to your cancellation, and we refund the rest of that billing period.</li>
  <li>For One-Time WordPress Support you pay only after you have approved the fix, so a cancellation before that costs you nothing.</li>
  <li>You lose the right to cancel once a service has been fully performed, if you asked us to start it within the 14 days and acknowledged that you would lose the right once it was fully performed.</li>
</ul>
<p>Business customers do not have this right to cancel; for them the refund rules above apply as they are.</p>
<h3>Model cancellation form</h3>
<p>You can copy this into an email to ${mail}. Using it is optional.</p>
<blockquote><p>To: ${site.legalName} (asparagents), ${site.address.text}, ${site.email}<br>I hereby give notice that I cancel my contract for the following service:<br>Service: …<br>Ordered or quote accepted on: …<br>Name: …<br>Address: …<br>Date: …</p></blockquote>

<h2>Unpaid payment links</h2>
<p>A payment link is valid for 30 days. While a payment is open, we send a reminder once a week, at most 4 reminders. An unused link expires after 30 days, and we can send you a new one at any time.</p>

<h2>Questions</h2>
<p>For questions about delivery or refunds, email ${mail} or reply to any of our emails.</p>
<p class="meta">Last updated: ${updated}</p>
</div></section>
`,
};

const distance = {
  path: '/distance-selling-contract/',
  title: 'Distance Selling Contract | asparagents',
  description: 'The distance selling contract for services bought from asparagents: the parties, the service, price and payment, performance, the right of withdrawal and disputes.',
  crumbs: [{ name: 'Distance Selling Contract', path: '/distance-selling-contract/' }],
  body: `
${head('Distance Selling [[Contract]]', '<p>The contract for services you buy from us at a distance, by email and through our shop. It follows the Turkish Consumer Protection Law No. 6502 and the Regulation on Distance Contracts.</p>')}
<section class="sec"><div class="wrap prose">
<h2>1 Parties</h2>
<p><strong>Seller:</strong></p>
${seller}
<p><strong>Buyer:</strong> the person or business named in the accepted quote, the request form or the payment page, with the contact and billing details given there.</p>

<h2>2 Subject</h2>
<p>This contract sets out the rights and obligations of the Buyer and the Seller for the service the Buyer buys at a distance: the service, price, currency and payment method shown in the accepted quote, the request confirmation or the payment page.</p>

<h2>3 Service, price and payment</h2>
<p>The main features of the service, its total price and its currency are shown in the quote or on the payment page before the Buyer pays. We add no VAT, so the price shown is the total price. The Buyer pays by bank transfer (SWIFT) or, where the payment page offers it, by card through iyzico. The payment terms are those in our <a href="/terms-and-conditions/">Terms and Conditions</a>: for websites and online shops a 50% deposit after the quote and the remaining 50% on delivery, before the logins are handed over; for One-Time WordPress Support payment after the Buyer has approved the fix; monthly services in advance for each billing period, every month on the same day as the first payment. The invoice is issued from Türkiye and sent by email after payment.</p>

<h2>4 Performance</h2>
<p>All services are delivered online, within the time agreed in the quote or by email. If the Seller cannot perform the service, the Seller tells the Buyer in writing within 3 days of learning this, and refunds every payment received for it within 14 days.</p>

<h2>5 Right of withdrawal</h2>
<p>A Buyer who is a consumer may withdraw from this contract within 14 days of its conclusion, without giving a reason, by email to ${mail}. The model cancellation form on the <a href="/delivery-and-refund/">Delivery and Refund</a> page can be used but is not required. The Seller refunds the payments received within 14 days of the notice, in the currency and by the method of the payment, less any amount due under the next paragraphs.</p>
<p>The Seller starts work within the 14 days only if the Buyer expressly asks for it. A consumer who lives in the United Kingdom or the European Union and who asked the Seller to start, then withdraws within the 14 days, pays only a proportionate amount for the work done up to the withdrawal, and the Seller refunds the rest. For such a consumer the rule that the Seller keeps the 50% deposit of a website or shop applies only after the 14 days, or once the service has been fully performed. Such a consumer loses the right of withdrawal once the service has been fully performed, if they asked the Seller to start within the 14 days and acknowledged that they would lose the right once it was fully performed.</p>
<p>For any other consumer, the right of withdrawal ends for a service whose performance has started with the consumer’s express approval before the 14 days are over, as the Regulation on Distance Contracts provides.</p>
<p>One-Time WordPress Support is performed before the Buyer pays, and the Buyer pays only after approving the fix, so a withdrawal before the approval costs the Buyer nothing.</p>
<p>The right of withdrawal applies to consumers only. It does not apply to a Buyer who buys for a business or profession; for such a Buyer the refund rules on the <a href="/delivery-and-refund/">Delivery and Refund</a> page apply as they are.</p>

<h2>6 Information before the contract</h2>
<p>The Buyer confirms that, before paying, they have read the main features of the service, the total price and currency, the payment method, the delivery and the refund rules, in the quote or on the payment page and in our <a href="/terms-and-conditions/">Terms and Conditions</a>, <a href="/delivery-and-refund/">Delivery and Refund</a> page and <a href="/privacy-policy/">Privacy Policy</a>.</p>

<h2>7 Disputes</h2>
<p>A consumer can bring a complaint to the consumer arbitration committee or the consumer court where they live or where they bought the service, within the monetary limits the Turkish Ministry of Trade sets each year. A consumer who lives outside Türkiye can also turn to the consumer bodies and courts of their own country.</p>

<h2>8 Conclusion of the contract</h2>
<p>The contract is concluded when the Buyer accepts the quote or sends the request and the Seller confirms it by email. The quote, the confirmation and the payment confirmation are kept by both parties as the record of this contract.</p>
<p class="meta">Last updated: ${updated}</p>
</div></section>
`,
};

export default [terms, delivery, distance];
