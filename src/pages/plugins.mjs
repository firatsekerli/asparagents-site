import { site, icon, pageHead, section, cards, steps, checklist, twoCol, ctaRow, buttons, pluginForm, orgId, tt } from '../layout.mjs';

// Free Plugins & Tools (/plugins/) and one page per plugin (Firat 04.12.2026: shop.asparagents.com is retired, both
// plugins are free, and a visitor asks for a plugin with the form, then Firat emails it). Every fact below comes from
// the plugins' product pages on shop.asparagents.com (read 04.12.2026). Do not add features, versions or
// requirements that are not there; ask Firat.

const plugins = [
  {
    slug: 'breakdance-form-send-pdf',
    name: 'Breakdance Form Send PDF',
    builder: 'Breakdance',
    icon: 'report',
    card: 'Adds a Send PDF action to Breakdance forms: the answers become a branded PDF that is emailed to the right person.',
    title: 'Breakdance Form Send PDF, Free WordPress Plugin | asparagents',
    description: 'A free WordPress plugin that adds a Send PDF action to Breakdance forms: rules pick the recipient and the content, and a branded PDF is emailed.',
    h1: 'Breakdance Forms, Sent as a [[Branded PDF]]',
    intro: 'A free WordPress plugin that adds a standalone Send PDF action to Breakdance forms. Everything is set in the Breakdance editor, with no hardcoded fields or branding.',
    how: [
      ['Rules Choose', 'A set of rules, each a condition on a form field, decides who receives the PDF and what goes in it.'],
      ['The PDF Is Made', 'That content is rendered into a PDF in your colours, with your logo if you add one.'],
      ['The Email Goes Out', 'A short summary in the email body, the PDF attached, and the visitor’s uploaded files attached too if you want.'],
    ],
    howIntro: 'Send PDF runs alongside the Actions After Submission you already have. It does not change or replace any other email or notification action on the form.',
    settings: [
      { icon: 'layers', title: 'PDF Content and Recipient Rules', list: ['Each rule has a field, a condition and a value, for example request_reason equals Service Call Request', 'Each rule has its own recipient and its own PDF content', 'PDF content is rich text with a field picker and an {all_fields} token', 'The first matching rule wins', 'A default recipient and default PDF content when no rule matches', 'A PDF title at the top, with field variables'] },
      { icon: 'mail', title: 'Email Settings', list: ['Subject, from email, from name, reply to, CC and BCC, with field variables where they make sense', 'A short rich text summary in the email body; the full detail is in the PDF', 'Uploaded files attached as well, if you switch it on'] },
      { icon: 'web', title: 'PDF Appearance', list: ['Optional logo in the PDF header; without one, the site name is shown', 'Brand colour as a hex code, for the header line and the title', 'Optional footer line; without one, the site name is used'] },
    ],
    // The rules below are an illustration of how rules work (the first one is the example on the plugin's own page).
    extra: section({
      tone: 'light',
      body: twoCol({
        cls: 'form-right',
        html: `<p class="label">Per Condition</p><h2 class="h2">${tt('Different PDFs for [[Different Answers]]')}</h2>
        <p>Add one rule for each condition, with the field, condition and value that should match and the PDF content for it. A service call request can go to one person with one document, and a quote request to another person with a different one.</p>
        <p>Rules are checked from the top, and the first one that matches decides. When none matches, the default recipient and the default PDF content are used.</p>`,
        media: `<div class="rule-demo" aria-label="Example rules">
          <p class="rule-demo-title">Example rules</p>
          <ol>
            <li><span class="rule-n">Rule 1</span><span><b>request_reason</b> equals <b>Service Call Request</b></span><span class="rule-to">Sent to the service team, with the service call PDF</span></li>
            <li><span class="rule-n">Rule 2</span><span><b>request_reason</b> equals <b>Quote Request</b></span><span class="rule-to">Sent to the sales team, with the quote PDF</span></li>
            <li><span class="rule-n">Default</span><span>No rule matches</span><span class="rule-to">Sent to the default recipient, with the default PDF</span></li>
          </ol>
        </div>`,
      }),
    }),
  },
  {
    slug: 'oxygen-media-usage-tracker-pro',
    name: 'Oxygen Media Usage Tracker Pro',
    builder: 'Oxygen',
    icon: 'layers',
    featuresTitle: 'What It [[Does]]',
    card: 'Shows where every image is used across an Oxygen website, finds unused media and links straight to the edit screen.',
    title: 'Oxygen Media Usage Tracker Pro, Free WordPress Plugin | asparagents',
    description: 'A free WordPress plugin that shows which Oxygen pages, templates and reusable parts use each image, finds unused media and links to edit them.',
    h1: 'See Where Every Image Is Used [[in Oxygen]]',
    intro: 'Stop wondering where your images are used. This free plugin shows media usage across your whole Oxygen website, for developers, agencies and site owners who want a tidy media library and a faster site.',
    howTitle: 'Find Unused Images in [[Three Steps]]',
    how: [
      ['Scan the Library', 'Choose a standard scan, a deep scan or a custom fields scan.'],
      ['See the Usage', 'Every image lists the pages, templates and reusable parts that use it, with direct edit links.'],
      ['Clean Up', 'Filter to only unused media, sort by usage and act on many images at once.'],
    ],
    settings: [
      { icon: 'web', title: 'Instant Usage Detection', list: ['Which pages, templates and reusable parts use each image', 'Direct edit links to update or remove a reference', 'Works with Oxygen elements including galleries, backgrounds and dynamic data'] },
      { icon: 'clock', title: 'Smart Caching', list: ['Results are cached, so they load quickly', 'Data older than 7 days is marked as stale', 'Batch processing in the background prevents timeouts'] },
      { icon: 'seo', title: 'Three Kinds of Scan', list: ['Standard scan: direct media usage', 'Deep scan: thumbnail sizes, element CSS (Code Blocks, Advanced CSS), escaped URLs in JSON data, dynamic featured images in repeaters and cached CSS from Oxygen components', 'Custom fields scan: ACF repeaters and flexible content, Meta Box groups and cloneable fields, and image, gallery and file fields'] },
      { icon: 'wrench', title: 'Filtering', list: ['An Only Unused filter to find orphaned media', 'A sortable usage column', 'Batch operations'] },
      { icon: 'code', title: 'For Developers', list: ['Clean, modular and extensible code', 'A debug mode for troubleshooting', 'WP-CLI support is planned'] },
      { icon: 'shield', title: 'Technical Details', list: ['WordPress 5.6+, PHP 7.4+, Oxygen Builder 3.0+', 'Minimal database impact: the cache uses post meta', 'Processes 100+ images in under 10 seconds', 'Works with Oxygen repeaters, dynamic data and conditions'] },
    ],
    extra: section({
      tone: 'light',
      tag: 'Known Limitations',
      title: 'What It [[Does Not]] Detect',
      intro: '<p>The plugin scans the content Oxygen stores in the database (JSON data, cached CSS and templates). This keeps it fast and simple, and element-level CSS (Code Blocks, Advanced CSS) is fully supported. It does not detect:</p>',
      body: checklist([
        'Universal CSS (Settings, CSS), which Oxygen compiles to static files rather than the database',
        'CSS and JavaScript files added by other plugins outside Oxygen’s data',
        'Images loaded by shortcodes at runtime, for example by Ultimate Member or BuddyPress',
        'Images added to posts in the block editor or the Classic Editor, which live in the post content',
      ]),
    }),
  },
];

const url = (p) => `/plugins/${p.slug}/`;
// Feature groups: equal columns, equal heights, plain text lists (Firat 04.12.2026: the card checklists looked bad).
const featGrid = (groups) => `<div class="feat-grid">${groups.map((g) => `<div class="feat-box"><span class="card-icon">${icon[g.icon] || ''}</span><h3 class="card-title">${g.title}</h3><ul>${g.list.map((t) => `<li>${t}</li>`).join('')}</ul></div>`).join('')}</div>`;
const crumbs = [{ name: 'Free Plugins & Tools', path: '/plugins/' }];

const hub = {
  path: '/plugins/',
  title: 'Free WordPress Plugins and Tools | asparagents',
  description: 'Free WordPress plugins for Breakdance and Oxygen from asparagents: Breakdance Form Send PDF and Oxygen Media Usage Tracker Pro. Ask and we email them.',
  crumbs,
  schema: [{ '@type': 'CollectionPage', url: `${site.url}/plugins/`, name: 'Free Plugins & Tools', hasPart: plugins.map((p) => ({ '@id': `${site.url}${url(p)}#software` })) }],
  body: `
${pageHead({
  tag: 'Free Plugins &amp; Tools',
  title: 'Free WordPress [[Plugins]]',
  intro: 'Plugins we built for Breakdance and Oxygen websites, free to use. Ask for one with the form on its page and we email it to you.',
})}
${section({
  tag: 'Plugins',
  title: 'For Breakdance and [[Oxygen]]',
  body: cards(plugins.map((p) => ({ icon: p.icon, title: p.name, text: p.card, chips: [p.builder, 'Free'], href: url(p), linkText: `More about ${p.name}` })), { cols: 2 }),
})}
${section({
  tone: 'light',
  tag: 'Tools',
  title: 'Try Our [[Tool Demos]]',
  intro: '<p>Quote, booking, estimate and document tools built around how a business works, inside its website. Try them for your industry, free and with sample data.</p>',
  body: buttons(['/industries/', 'Try the Demos'], ['/contact/', 'Ask for a Tool', 'soft']),
})}
`,
};

const pluginPage = (p) => ({
  path: url(p),
  title: p.title,
  description: p.description,
  crumbs: [...crumbs, { name: p.name, path: url(p) }],
  schema: [{
    '@type': 'SoftwareApplication',
    '@id': `${site.url}${url(p)}#software`,
    name: p.name,
    description: p.description,
    url: `${site.url}${url(p)}`,
    applicationCategory: 'WebApplication',
    operatingSystem: 'WordPress',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@id': orgId },
  }],
  body: `
${pageHead({ tag: `Free ${p.builder} Plugin`, title: p.h1, intro: p.intro, actions: ctaRow('Get the Plugin', '#get') })}
${section({ tag: 'How It Works', title: p.howTitle || 'Three Steps, [[Automatically]]', intro: p.howIntro || '', body: steps(p.how) })}
${section({ tone: 'light', tag: 'Features', title: p.featuresTitle || 'What You Can [[Set]]', body: featGrid(p.settings) })}
${p.extra || ''}
${section({
  id: 'get',
  body: twoCol({
    html: `<p class="label">Free</p><h2 class="h2">${tt(`Get the [[Plugin]]`)}</h2>
    <p>${p.name} is free. Send the form and we email you the plugin.</p>
    ${checklist(['No payment and no licence key', `Need help setting it up on your site? Say so in the form, or see <a href="/services/wordpress-support/">WordPress support</a>`, 'Questions by email or WhatsApp are welcome too'])}`,
    media: pluginForm(p.name),
    cls: 'form-right',
  }),
})}
`,
});

export default [hub, ...plugins.map(pluginPage)];
