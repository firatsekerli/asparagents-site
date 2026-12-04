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
      { icon: 'layers', title: 'Rules', summary: 'Decide who receives the PDF and what goes in it.', items: [
        ['Field, condition, value', 'Each rule matches a form answer, for example request_reason equals Service Call Request.'],
        ['Recipient and content', 'Every rule has its own recipient and its own PDF content.'],
        ['Field picker', 'PDF content is rich text with a field picker and an {all_fields} token.'],
        ['First match wins', 'Rules are checked in order, and the first one that matches decides.'],
        ['Defaults', 'A default recipient and default PDF content when no rule matches.'],
        ['PDF title', 'A heading at the top of the PDF, with field variables.'],
      ] },
      { icon: 'mail', title: 'Email', summary: 'A short email with the PDF attached, from the sender you choose.', items: [
        ['Sender', 'Subject, from email, from name and reply to, with field variables where they make sense.'],
        ['Copies', 'CC and BCC for anyone else who needs the PDF.'],
        ['Summary', 'A short rich text summary in the email body; the full detail is in the PDF.'],
        ['Uploads', 'Files the visitor uploaded can be attached as well.'],
      ] },
      { icon: 'web', title: 'PDF Appearance', summary: 'A PDF in your brand, without writing code.', items: [
        ['Logo', 'An optional logo in the header; without one, the site name is shown.'],
        ['Brand colour', 'A hex colour for the header line and the title.'],
        ['Footer', 'An optional footer line; without one, the site name is used.'],
      ] },
    ],
    // The rules below are an illustration of how rules work (the first one is the example on the plugin's own page).
    extra: section({
      tone: 'white',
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
      { icon: 'web', title: 'Usage Detection', summary: 'See every place an image is used.', items: [
        ['Every place', 'The pages, templates and reusable parts that use each image.'],
        ['Edit links', 'Direct links to update or remove a reference.'],
        ['Oxygen elements', 'Galleries, backgrounds and dynamic data are included.'],
      ] },
      { icon: 'seo', title: 'Three Kinds of Scan', summary: 'From a quick check to a full search.', items: [
        ['Standard scan', 'Direct media usage, found quickly.'],
        ['Deep scan', 'Thumbnail sizes, element CSS (Code Blocks, Advanced CSS), escaped URLs in JSON data, dynamic featured images in repeaters and cached CSS from Oxygen components.'],
        ['Custom fields scan', 'ACF repeaters and flexible content, Meta Box groups and cloneable fields, and image, gallery and file fields.'],
      ] },
      { icon: 'wrench', title: 'Clean Up', summary: 'Find what is not used and act on it.', items: [
        ['Only Unused', 'A filter that shows orphaned media.'],
        ['Usage column', 'Sort the media library by how often each image is used.'],
        ['Batch operations', 'Work on many images at once.'],
      ] },
      { icon: 'clock', title: 'Speed', summary: 'Quick results, also on large media libraries.', items: [
        ['Caching', 'Results are cached, so they load quickly.'],
        ['Freshness', 'Data older than 7 days is marked as stale.'],
        ['Background batches', 'Batch processing in the background prevents timeouts.'],
        ['Performance', 'Processes 100+ images in under 10 seconds.'],
      ] },
      { icon: 'shield', title: 'Technical Details', summary: 'What it needs and how it is built.', items: [
        ['Requirements', 'WordPress 5.6+, PHP 7.4+, Oxygen Builder 3.0+.'],
        ['Database', 'Minimal impact: the cache uses post meta.'],
        ['Compatibility', 'Works with Oxygen repeaters, dynamic data and conditions.'],
        ['For developers', 'Clean, modular and extensible code and a debug mode. WP-CLI support is planned.'],
      ] },
    ],
    extra: section({
      tone: 'white',
      body: twoCol({
        cls: 'form-right',
        html: `<p class="label">Known Limitations</p><h2 class="h2">${tt('What It [[Does Not]] Detect')}</h2>
        <p>The plugin scans what Oxygen stores in the database: JSON data, cached CSS and templates. This keeps it fast and simple.</p>
        <p>Element-level CSS in Code Blocks and Advanced CSS is fully supported.</p>`,
        media: `<div class="rule-demo limits" aria-label="Not detected">
          <p class="rule-demo-title">Not detected</p>
          <ul>
            <li><span class="rule-n">Universal CSS</span><span>Settings, CSS: Oxygen compiles it to static files, not the database.</span></li>
            <li><span class="rule-n">Other plugins’ files</span><span>CSS and JavaScript files added by other plugins, outside Oxygen’s data.</span></li>
            <li><span class="rule-n">Shortcode images</span><span>Images loaded by shortcodes at runtime, for example by Ultimate Member or BuddyPress.</span></li>
            <li><span class="rule-n">Post editor images</span><span>Images added to posts in the block editor or the Classic Editor, which live in the post content.</span></li>
          </ul>
        </div>`,
      }),
    }),
  },
];

const url = (p) => `/plugins/${p.slug}/`;
// Feature groups: equal columns, equal heights, plain text lists (Firat 04.12.2026: the card checklists looked bad).
const featGrid = (groups) => `<div class="feat-rows">${groups.map((g) => `<div class="feat-row"><div class="feat-head"><span class="card-icon">${icon[g.icon] || ''}</span><h3 class="card-title">${g.title}</h3><p>${g.summary}</p></div><dl class="feat-items">${g.items.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div>`).join('')}</div>`;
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
  tone: 'light',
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
