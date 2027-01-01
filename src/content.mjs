const arrow = '<svg class="arrow" viewBox="0 0 20 12" aria-hidden="true" focusable="false"><path d="M1 6h17M13 1l5 5-5 5"/></svg>';
const btn = (href, text) => `<a class="btn" href="${href}">${text}${arrow}</a>`;
const more = (href, text) => `<a class="more" href="${href}">${text}${arrow}</a>`;

const icons = {
  attorneys: 'M30 6V52M15 53H45M7 14H53M14 14L4 35H24L14 14M46 14L36 35H56L46 14M4 35Q14 49 24 35M36 35Q46 49 56 35',
  before: 'M21 10H10V54H50V10H39M21 6H39V15H21Z M17 25L20 28L25 21M31 25H42M17 39L20 42L25 35M31 39H42',
  after: 'M6 12H54V52H6ZM6 23H54M17 5V17M43 5V17M20 37L27 44L41 30',
};
const icon = (n) => `<svg class="icon" viewBox="0 0 60 60" aria-hidden="true" focusable="false"><path d="${icons[n]}"/><circle cx="30" cy="9" r="4"/></svg>`;
const choice = (n, title, name, href, text) =>
  `<li>${icon(n)}<h3>${title}</h3><p>${name}</p>${more(href, text)}</li>`;
const beforeChoice = choice('before', 'Before the Order', 'Restitution Readiness', '/readiness', 'Prepare for a conversation');
const afterChoice = choice('after', 'After the Order', 'Restitution Management', '/management', 'Explore the free class');

export const topics = [
  ['cle', 'Attorney CLE updates'],
  ['faculty', 'Faculty or legal review'],
  ['ready', 'Restitution Readiness'],
  ['manage', 'Restitution Management'],
  ['sponsors', 'Hosting or sponsorship'],
  ['general', 'General inquiry'],
];

export const photos = {
  consultation: 'An attorney in a teal blazer reviews a document with a client beside a window overlooking the Atlanta skyline.',
  'attorney-cle': 'Three attorneys talk around a table with open notebooks.',
  community: 'Adults of different ages work through paper worksheets together around a table.',
  readiness: 'A client writes questions on a notepad while an attorney listens beside her.',
  management: 'A father and adult daughter go through paper receipts at a kitchen table.',
  partners: 'Two community leaders shake hands while a volunteer sets out chairs.',
  about: 'Three colleagues review printed course pages at a round table.',
};

const lead = ({ tag, h1, text, photo, action = '' }) => ({ tag, h1, text, photo, action });

export const pages = [
  {
    path: '/',
    title: 'RestitutionEd™ | Restitution education for attorneys and communities',
    description: 'Restitution education for Georgia attorneys, people preparing for a restitution order and people living with one. Powered by Merch Corporation.',
    home: true,
    body: ({ photo }) => `
<section class="hero" aria-labelledby="page-title">
  <div class="hero-photo">${photo('consultation', '(max-width:740px) 100vw, 56vw', true)}</div>
  <div class="hero-copy">
    <p class="tag">Featured attorney course</p>
    <h1 id="page-title">Beyond the <br>Restitution Order</h1>
    <p class="hero-lead">Ethical client counseling and long-term restitution planning for Georgia attorneys.</p>
    ${btn('/attorney-cle', 'Explore the Course')}
    <p class="status">Proposed CLE • Not yet accredited</p>
  </div>
</section>
<section class="choices" aria-labelledby="choices-title">
  <h2 id="choices-title">Find the right class for you</h2>
  <ul class="choice-grid three">
    ${choice('attorneys', 'For Attorneys', 'Beyond the Restitution Order', '/attorney-cle', 'View course outline')}
    ${beforeChoice}
    ${afterChoice}
  </ul>
</section>
<section class="band" aria-labelledby="partner-title">
  <div><h2 id="partner-title">Help keep community classes free</h2><p>Host a class or sponsor seats for people living with a restitution order.</p></div>
  ${btn('/partners', 'Explore partnerships')}
</section>`,
  },
  {
    path: '/attorney-cle',
    title: 'Beyond the Restitution Order: Attorney CLE | RestitutionEd™',
    description: 'A proposed two-hour Georgia CLE on ethical client counseling and long-term restitution planning. Not yet accredited.',
    lead: lead({
      tag: 'Attorney education',
      h1: 'Beyond the Restitution Order: <span class="subtitle">Ethical Client Counseling and Long-Term Restitution Planning</span>',
      text: 'Practice explaining a restitution order, reconciling payment records and discussing difficult financial decisions with a fictional client.',
      photo: 'attorney-cle',
      action: `${btn('/contact?topic=cle', 'Request course updates')}<p class="status">Proposed CLE • Not yet accredited</p>`,
    }),
    body: () => `
<p class="note">No credit or registration is available at this time.</p>
<h2>Proposed two-hour outline</h2>
<ol class="agenda">
  <li class="m30"><strong>30 minutes</strong><span>Georgia law, victim interests and the order</span></li>
  <li class="m30"><strong>30 minutes</strong><span>Household cash flow and payment records</span></li>
  <li class="m60"><strong>60 minutes</strong><span>Ethical counseling, confidentiality and communication</span></li>
</ol>
<p>Proposed format: live webinar or in person. Faculty and dates to be confirmed.</p>
<h2>Review or teach the course</h2>
<p>We welcome inquiries from Georgia attorneys who would consider reviewing the legal content or joining the faculty.</p>
${more('/contact?topic=faculty', 'Ask about reviewing or teaching')}`,
  },
  {
    path: '/community',
    title: 'Community classes: Redemption Through Restitution™ | RestitutionEd™',
    description: 'Redemption Through Restitution™ community classes. Choose the class for before or after a restitution order.',
    lead: lead({
      tag: 'Community classes',
      h1: 'Redemption Through Restitution™',
      text: 'Choose the class that matches where you are today.',
      photo: 'community',
    }),
    body: () => `
<h2>Where are you in the process?</h2>
<ul class="choice-grid two">${beforeChoice}${afterChoice}</ul>
<p class="note">Both classes are proposed pilots. No enrollment is open and no dates are confirmed.</p>
<h2>Bring a class to your community</h2>
<p>Churches, host sites and sponsors can help keep Restitution Management free.</p>
${more('/partners', 'Host or sponsor a class')}`,
  },
  {
    path: '/readiness',
    title: 'Restitution Readiness: before the order | RestitutionEd™',
    description: 'A proposed one-hour session that helps people with counsel prepare for a conversation about restitution terms.',
    lead: lead({
      tag: 'Before the order',
      h1: 'Restitution Readiness',
      text: 'Prepare for a conversation with your attorney.',
      photo: 'readiness',
      action: `${btn('/contact?topic=ready', 'Request class updates')}<p class="status">Sponsored pilot in development</p>`,
    }),
    body: () => `
<p>Proposed one-hour session for people with counsel. Organize relevant documents, compare payment examples and write questions about the proposed terms.</p>
<h2>What you take home</h2>
<ul class="plain-list"><li>A document checklist</li><li>A private budget worksheet</li><li>Questions for your lawyer</li></ul>
<p>Keep your own records. No case discussion is required.</p>
<p class="note">No enrollment is open. Participate with your lawyer’s knowledge.</p>`,
  },
  {
    path: '/management',
    title: 'Restitution Management: after the order | RestitutionEd™',
    description: 'A proposed free, voluntary four-session class for people with an existing restitution order and their families.',
    lead: lead({
      tag: 'After the order',
      h1: 'Restitution Management',
      text: 'A free, voluntary class for people with an existing order and their families.',
      photo: 'management',
      action: `${btn('/contact?topic=manage', 'Request free class updates')}<p class="status">Proposed pilot • No dates confirmed</p>`,
    }),
    body: () => `
<h2>Four two-hour sessions</h2>
<ol class="sessions">
  <li>Identify order terms and consider the victim’s interests.</li>
  <li>Build a household budget and compare receipts with a payment log.</li>
  <li>Prepare questions for qualified help.</li>
  <li>Create a private 30/60/90-day routine for managing changes.</li>
</ol>
<p class="note">Attendance does not change an order. Confirm any completion requirement directly with the court or supervising officer.</p>`,
  },
  {
    path: '/partners',
    title: 'Host or sponsor a class | RestitutionEd™',
    description: 'Churches, host sites and sponsors can help keep Restitution Management free. Partners receive aggregate results only.',
    lead: lead({
      tag: 'Churches, host sites and sponsors',
      h1: 'Host or sponsor a class',
      text: 'Help people build a reliable payment routine while keeping their records private.',
      photo: 'partners',
      action: btn('/contact?topic=sponsors', 'Discuss a partnership'),
    }),
    body: () => `
<h2>Two ways to help</h2>
<div class="pair">
  <div><h3>Host</h3><p>Churches and community sites can offer a private meeting space for four sessions.</p></div>
  <div><h3>Sponsor</h3><p>Help fund materials and instruction so participants attend Restitution Management free of charge.</p></div>
</div>
<h2>What partners receive</h2>
<p>Aggregate attendance and learning results only. No participant names or financial records are shared.</p>`,
  },
  {
    path: '/about',
    title: 'About RestitutionEd™ and Merch Corporation',
    description: 'RestitutionEd™ is the online home of Restitution Education Institute. Learn about Merch Corporation’s role and mission.',
    lead: lead({
      tag: 'About RestitutionEd™',
      h1: 'Education for accountability',
      text: 'RestitutionEd™ is the online home of Restitution Education Institute.',
      photo: 'about',
    }),
    body: () => `
<h2>Our mission</h2>
<p>Our aim is to make restitution easier to understand, keep victim repayment in view and help families keep accurate records.</p>
<h2>The role of Merch Corporation</h2>
<p>Merch Corporation develops the educational programs offered here for attorneys, individuals and communities. Redemption Through Restitution™ is our community program.</p>
<p>We provide general education. We do not give legal advice, and our classes do not replace a lawyer.</p>
${btn('/contact?topic=general', 'Contact us')}`,
  },
  {
    path: '/rxplan',
    title: 'Rxplan demo: financial capability for restitution | RestitutionEd™',
    description: 'Try a demo of Rxplan, which helps attorneys work out what a client can afford toward restitution. Every person, case and figure in it is fictional.',
    // The app fills the page, so this page has no footer. Its files are in src/rxplan/.
    app: true,
    body: ({ offline }) => `
<div class="app-bar"><h1>Rxplan <span>Demo</span></h1><p>Every person, case and figure is fictional, including the sample fee. Nothing is saved or sent. Please do not enter real case details. No legal advice. <a href="/privacy">Disclosures</a></p></div>
${offline ? '<div class="content"><p class="note">The Rxplan demo opens on the website. It is not part of this preview file.</p></div>' : '<iframe src="/assets/rxplan/index.html" title="Rxplan demo workspace"></iframe>'}`,
  },
  {
    path: '/contact',
    title: 'Contact | RestitutionEd™',
    description: 'Request information about attorney education, community classes, hosting or sponsorship.',
    lead: lead({
      tag: 'Contact',
      h1: 'Request information',
      text: 'Choose a topic and enter your email address.',
    }),
    body: ({ live, endpoint }) => `
${live ? '' : `<p class="note" id="preview-note"><strong>Preview mode.</strong> This form is not connected yet. Nothing you enter is sent or saved.</p>`}
<noscript><p class="note">This form needs JavaScript. Please turn it on in your browser to send a request.</p></noscript>
<form id="contact-form" method="post" novalidate${live ? ` data-endpoint="${endpoint}"` : ''}>
  <p class="form-help">Every field is required. Please leave out case details, court documents and financial information.</p>
  <div class="field">
    <label for="topic">Topic</label>
    <select id="topic" name="topic" required aria-describedby="topic-error">
      <option value="">Choose a topic</option>
      ${topics.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}
    </select>
    <p class="error" id="topic-error"></p>
  </div>
  <div class="field">
    <label for="email">Email address</label>
    <input id="email" name="email" type="email" autocomplete="email" maxlength="254" required aria-describedby="email-error">
    <p class="error" id="email-error"></p>
  </div>
  <div class="field">
    <div class="check"><input id="consent" name="consent" type="checkbox" value="yes" required aria-describedby="consent-error"><label for="consent">Merch Corporation may email me about this topic. I can ask to stop at any time. I have read the <a href="/privacy">privacy policy</a>.</label></div>
    <p class="error" id="consent-error"></p>
  </div>
  <button class="btn" type="submit" id="submit">${live ? 'Send request' : 'Preview request'}</button>
  <p id="form-status" role="status" ></p>
</form>
<p>Sending a request does not enroll you in a class or create an attorney-client relationship.</p>
`,
  },
  {
    path: '/privacy',
    title: 'Privacy policy and disclosures | RestitutionEd™',
    description: 'What RestitutionEd™ collects, how it is used and kept, and the limits of our educational programs.',
    lead: lead({
      tag: 'Privacy & disclosures',
      h1: 'Privacy policy and disclosures',
      text: 'We ask for very little, we do not sell it, and class sponsors never see it.',
    }),
    body: ({ privacy }) => {
      const fill = (key, text) => privacy[key] || `<span class="confirm">[${text}]</span>`;
      return `
<p>This policy covers restitutioned.com, run by Merch Corporation (“we”) under the names RestitutionEd™ and Restitution Education Institute. Effective date: ${fill('effectiveDate', 'Date to be set at launch')}.</p>

<h2>What we collect</h2>
<p><strong>What you give us.</strong> The contact form asks for a topic, your email address and your consent to be emailed. We also record the date and time.</p>
<p><strong>What is recorded automatically.</strong> The companies that run our website and database keep technical logs, such as IP address, browser type and time of visit, to deliver the site and keep it secure.</p>
<p><strong>What we do not use.</strong> We set no cookies and use no advertising trackers or visitor analytics. Because we do not track you across websites, the site works the same when your browser sends a “Do Not Track” signal.</p>

<h2>Please do not send case information</h2>
<p>Do not send court documents, case numbers, financial details, victim information or anything about a legal matter. We are not a law firm. What you send us is not protected by attorney-client privilege, and using this site does not create an attorney-client relationship. We may delete case information that reaches us.</p>

<h2>How we use your information</h2>
<ul class="plain-list">
  <li>To answer your request and send updates about the topic you chose</li>
  <li>To plan classes, using totals that do not identify anyone</li>
  <li>To protect the site, prevent misuse and meet legal duties</li>
</ul>
<p>We do not use it to decide whether anyone qualifies for a class, credit, job, housing or service.</p>

<h2>Your topic choice stays private</h2>
<p>Asking about a class may say something about your situation. We do not volunteer that information to employers, courts, probation offices, attorneys, churches or sponsors.</p>

<h2>When we share information</h2>
<p>We do not sell your information or share it for advertising. We share it only:</p>
<ul class="plain-list">
  <li><strong>With companies that work for us.</strong> Supabase stores contact requests. Our website is delivered by ${fill('hostingCompany', 'hosting company to be confirmed')}. They may use the information only to provide their service to us.</li>
  <li><strong>When the law requires it.</strong> This includes a valid subpoena or court order, or when needed to protect someone’s safety or our legal rights.</li>
  <li><strong>If the business changes hands.</strong> The new owner must honor this policy or tell you before it changes how your information is used.</li>
</ul>

<h2>Classes, sponsors and host sites</h2>
<p>Participants in our community classes keep their own budgets, worksheets and payment records. We do not collect them. Churches, host sites and sponsors receive only group totals, such as attendance and learning results. They do not receive names or financial records.</p>
<p>No registration is open today. Before we collect registration, attendance or continuing education records, we will explain what we need and how long we keep it.</p>

<h2>How long we keep it</h2>
<p>We delete contact requests 24 months after you send them, or sooner if you ask. If you ask us to stop emailing you, we keep your address on a do-not-email list so that we can honor your choice. We may keep a record longer if the law or an active dispute requires it. Backup copies are removed on our database company’s regular schedule.</p>

<h2>Your choices</h2>
<p>Wherever you live, you may ask to see, correct or delete the information we hold about you, or tell us to stop emailing you. We may need to confirm that the request is yours. We aim to answer within 30 days, and we will not treat you differently for asking.</p>

<h2>Security</h2>
<p>Requests travel over an encrypted connection and are stored in a database that is closed to the public. No system is perfectly secure, so please share only what the form asks for.</p>

<h2>Children</h2>
<p>This site is for adults. We do not knowingly collect information from anyone under 18. If you think a child has sent us information, contact us and we will delete it.</p>

<h2>Contact for privacy requests</h2>
<dl class="practices">
  <div><dt>Privacy contact</dt><dd>${fill('contactName', 'Privacy contact to be assigned')}</dd></div>
  <div><dt>Email</dt><dd>${fill('contactEmail', 'Email address to be added')}</dd></div>
  <div><dt>Mailing address</dt><dd>${fill('mailingAddress', 'Merch Corporation mailing address to be added')}</dd></div>
</dl>

<h2>Educational disclosures</h2>
<h3>General education, not legal advice</h3>
<p>Our website and classes provide general education. They are not legal, financial or tax advice, and they do not replace a lawyer. Laws change and every case is different, so speak with qualified counsel before you act.</p>
<h3>Accreditation and court status</h3>
<p>The attorney course is a proposed CLE and is not yet accredited. No court, agency or bar has approved or endorsed our programs. Attending a class does not change a restitution order, reduce what is owed or satisfy a court requirement unless the court or supervising officer says so.</p>
<h3>No promised results</h3>
<p>We do not promise any legal, financial or court outcome. The site is provided as is. To the extent the law allows, Merch Corporation is not responsible for losses that come from relying on general information here instead of advice from qualified counsel.</p>
<h3>Our materials and names</h3>
<p>Course materials, text and logos on this site belong to Merch Corporation or are used with permission. Please ask before copying, teaching from or reselling them. Photos illustrate our programs and do not show actual clients or participants.</p>
<h3>Other websites</h3>
<p>If we link to another website, its own policy applies there.</p>

<h2>Changes to this policy</h2>
<p>We will post changes here with a new effective date. If a change affects how we use information we already hold, we will email the people affected before it takes effect. Georgia law governs this policy and these disclosures, along with any rights your own state’s law gives you.</p>`;
    },
  },
];

export const notFound = {
  path: '/404',
  title: 'Page not found | RestitutionEd™',
  description: 'This page could not be found.',
  hidden: true,
  lead: lead({ tag: 'Page not found', h1: 'We can’t find that page', text: 'The address may have changed. Start from the homepage or choose a class.' }),
  body: () => `<p>${btn('/', 'Go to the homepage')}</p><p>${more('/community', 'See community classes')}</p>`,
};
