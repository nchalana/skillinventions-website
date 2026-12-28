import { site } from './config.mjs';
import { opening } from './home.mjs';
import { scenes, team } from './iso.mjs';
import { worldMap, shortlistArt, reportArt, layersArt, deck, facts } from './art.mjs';
import { solutions, icon } from './solutions.mjs';
import { shifts, stack, roles, industries, capabilities, products, presence as markets, stages, certifications } from './content.mjs';

const btn = (href, text, cls = '') => `<a class="btn ${cls}" href="${href}">${text}</a>`;
const steps = list => `<ol class="steps">${list.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>`;
const defs = list => `<dl class="defs">${list.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
const cta = (title, text) => `<section class="band cta"><div class="wrap split end"><div><h2>${title}</h2><p>${text}</p></div><p class="actions">${btn(site.booking, 'Book a call')}${btn('/#store', 'See where to start', 'line')}</p></div></section>`;
const head = (title, lead, actions = '', art = '') => `<section class="band pagehead"><div class="wrap${art && ' solution'}"><div><h1>${title}</h1><p class="lead">${lead}</p>${actions && `<p class="actions">${actions}</p>`}</div>${art}</div></section>`;
const art = (svg, kind = 'inventions') => `<div class="leaf ${kind} art">${svg}</div>`;
const points = (title, list, text = '', pic = '') => `<section class="band"><div class="wrap split"><div><h2>${title}</h2>${text && `<p>${text}</p>`}${pic}</div><ul class="points">${list.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul></div></section>`;
const fits = slugs => `<section class="band"><div class="wrap"><h2>Where this pays off</h2><div class="tiles">${slugs.map(s => solutions.find(x => x.slug === s)).map(x => `<a class="tile" href="/solutions/${x.slug}">${icon(x.icon)}<b>${x.name}</b></a>`).join('')}</div></div></section>`;

const journey = `<section class="band" id="journey"><div class="wrap">
<div class="split"><h2>Over a decade of evolving with the industry</h2><p>Founded at the height of the mobile-first era, Skill Inventions has grown through each defining shift in enterprise technology. Each one changed how businesses operate, and each time we reshaped our practice to meet it.</p></div>
<ol class="journey">${shifts.map(([y, n, d, c]) => `<li class="${c}"><b>${y}</b><h3>${n}</h3><p>${d}</p></li>`).join('')}</ol>
<p class="closing">Eight shifts. One partner who was there for all of them.</p></div></section>`;

const tiles = `<div class="tiles">${solutions.map(x => `<a class="tile" href="/solutions/${x.slug}">${icon(x.icon)}<b>${x.name}</b></a>`).join('')}</div>`;
const finderData = JSON.stringify({ stages, solutions: solutions.map(x => ({ name: x.name, label: { finance: 'finance', 'hr-talent-acquisition': 'HR and hiring' }[x.slug] || x.name.toLowerCase(), title: x.title, pains: x.pains, people: x.people })) }).replace(/</g, '\\u003c');
const guide = `<div id="finder"><div class="guide"><b>Find your starting point</b><ol><li>Team</li><li>Bottleneck</li><li>Current setup</li><li>First agent</li></ol><p>Takes about a minute.</p></div>
<div class="panes"><div data-step="0"><h3 tabindex="-1">Which team has the longest queue?</h3>${tiles}</div>
<div data-step="1" hidden><h3 tabindex="-1" id="finder-q2"></h3><div class="choices" id="finder-pains"></div></div>
<div data-step="2" hidden><h3 tabindex="-1">Who does that work now?</h3><div class="choices" id="finder-stages"></div></div>
<div data-step="3" hidden><h3 tabindex="-1" id="finder-name"></h3><div class="first" id="finder-first"></div><div class="two"><div><b id="finder-more-title"></b><ul id="finder-more"></ul></div><div><b>Still decided by your team</b><ul id="finder-people"></ul></div></div><p id="finder-path"></p>
<p class="actions">${btn(site.booking, 'Book a call')}<a class="btn line" id="finder-overview" href="/solutions">See the full solution</a><a class="textlink" id="finder-send" href="/contact">Send this to us</a><button class="textbtn" id="finder-restart" type="button">Start again</button></p></div>
<button class="textbtn" id="finder-back" type="button" hidden>Back</button></div></div>
<script type="application/json" id="finder-data">${finderData}</script>`;

const store = `<section class="band" id="store"><div class="wrap"><div class="split"><h2>Where is the work piling up?</h2><p>Name the team and the bottleneck, and see which agent belongs on it first.</p></div>${guide}</div></section>`;

// Services are the Skill side of the company, products and solutions the Inventions side.
const list = rows => `<ul>${rows.map(([h, n, t]) => `<li><a href="${h}"><b>${n}</b><span>${t}</span></a></li>`).join('')}</ul>`;
const offer = `<section class="band" id="offer"><div class="wrap"><h2>Bring in the skill, the invention, or both</h2><div class="pair">
<div class="leaf skill"><h3>Skill</h3><p>Engineers and specialists, for a project or a role.</p>${list([...capabilities.map(c => [`/capabilities/${c.slug}`, c.nav, c.short]), ['/public-sector', 'Public sector', 'AI agents and talent for agencies and prime vendors.']])}</div>
<div class="leaf inventions"><h3>Inventions</h3><p>Agents and software, ready to put to work.</p>${list([['/solutions', 'Agentic AI solutions', 'Agents for nine parts of a business, from sales to procurement.'], ['/staffingos', 'StaffingOS', 'The AI platform for staffing companies.'], ...products.map(p => [`/staffingos#${p.id}`, p.name, `Part of StaffingOS. ${p.what}.`]), ['/platform-intelligence', 'Platform Intelligence', 'Checks resumes, credentials, and documents.']])}</div></div></div></section>`;

// The one-page charter every agent works under. The three examples use made-up numbers.
const charters = [
  ['Invoices', 'Invoice agent', [['Goal', 'Pay correct invoices on time'], ['Baseline', '9 minutes of work per invoice'], ['May do alone', 'Match and post invoices within 2% of the order'], ['Needs a person', 'New suppliers, bank detail changes, anything over 2%'], ['Owner', 'Head of accounts payable'], ['Stops if', 'Two wrong payments in one month']]],
  ['IT support', 'Support agent', [['Goal', 'Solve routine IT requests the same day'], ['Baseline', '4 hours to a first fix'], ['May do alone', 'Password resets and access that is already approved'], ['Needs a person', 'New access rights, any change to a live system'], ['Owner', 'IT service manager'], ['Stops if', 'Reopened tickets rise above the baseline']]],
  ['Vendors', 'Vendor agent', [['Goal', 'Keep every vendor file complete and current'], ['Baseline', '12 days to approve a vendor'], ['May do alone', 'Request documents, check them, and send reminders'], ['Needs a person', 'Every approval and every rejection'], ['Owner', 'Head of vendor management'], ['Stops if', 'An unverified vendor goes live']]],
];
const charter = `<div class="charter"><div class="paper">${charters.map(([, name, rows], i) => `<div role="tabpanel" id="charter-${i}" aria-labelledby="charter-tab-${i}"><p class="kind">Agent charter</p><h2>${name}</h2><dl>${rows.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div>`).join('')}<p class="sign"><span>Approved by</span><span>Reviewed every month</span></p></div>
<div class="pick" id="charters" role="tablist" aria-label="Example charters" hidden>${charters.map(([t], i) => `<button type="button" role="tab" id="charter-tab-${i}" aria-controls="charter-${i}">${t}</button>`).join('')}</div><p class="note">Sample figures</p></div>`;

// What each reader asks first, with a straight answer.
const readers = [
  ['cio', 'For technology leaders', 'Can it live inside our environment?', [
    ['How is this different from a chatbot?', 'A chatbot answers and stops. An agent opens the order, checks the delivery, writes to the supplier, and closes the task. If a simple script would do the job, we will tell you to use the script.'],
    ['What does it connect to?', 'The CRM, ERP, email, and data platforms you run now. Nothing has to be replaced to begin.'],
    ['What can it reach?', 'Each agent signs in as itself and sees only the records its task needs. Switch off that account and the agent stops.'],
    ['Can we trace a decision?', 'Yes. The log shows what the agent read, what it concluded, and what it changed, in order.'],
    ['What happens when it gets one wrong?', 'It works to an agreed error limit. Past that limit it pauses, and the work returns to your team.']]],
  ['board', 'For business leaders', 'What changes in the numbers?', [
    ['Where does the return come from?', 'Shorter cycle times, fewer errors, and hours handed back. You see all three against last quarter, for the process you chose.'],
    ['How big is the first commitment?', 'One process with one owner. Spending grows when the results do.'],
    ['Who answers for the outcome?', 'A manager you name. An agent has a job description, a boss, and a review, like anyone else on the team.'],
    ['What does it mean for our people?', 'Less copying, matching, and reminding. More time with customers, suppliers, and the cases that need experience.']]],
  ['investors', 'For investors', 'What is the business built on?', [
    ['What do you sell?', 'Agentic AI solutions for nine business functions, software of our own, and the engineering and talent services that support both.'],
    ['Which products do you own?', 'StaffingOS, which brings together TalentOS, BenchOS, and TalentVMS, and Platform Intelligence, which checks resumes and documents.'],
    ['Where are you growing?', `From ${markets.now.slice(0, -1).join(', ')}, and ${markets.now.at(-1)} into ${markets.next.slice(0, -1).join(', ')}, and ${markets.next.at(-1)}.`],
    ['What is the track record?', 'In business since 2013, through every platform change from mobile to AI agents.']]],
];
const answers = `<section class="band" id="answers"><div class="wrap"><h2>Start with the hard questions</h2>
<div class="tabs" id="readers" role="tablist" aria-label="Questions by reader" hidden>${readers.map(([id, name]) => `<button type="button" role="tab" id="reader-tab-${id}" aria-controls="reader-${id}">${name}</button>`).join('')}</div>
${readers.map(([id, name, ask, list]) => `<div class="reader" role="tabpanel" id="reader-${id}" aria-labelledby="reader-tab-${id}"><div><h3>${ask}</h3>${id === 'investors' ? btn('/about', 'About the company', 'line') : btn('/how-we-work', 'See how we work', 'line')}</div><dl>${list.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join('')}</dl></div>`).join('')}</div></section>`;

const gates = [
  ['Pick', 'Choose the process with the longest queue and a manager who wants it gone.'],
  ['Time it', 'Take the current reading: hours, cost, and errors.'],
  ['Trial', 'The agent works live cases next to the people who know them best.'],
  ['Judge', 'Set the two readings side by side. Keep it, change it, or end it.'],
  ['Extend', 'Raise the limits, then move to the next queue.'],
];
const path = `<section class="band" id="path"><div class="wrap"><div class="split"><h2>A pilot should end in a verdict</h2><p>Too many AI trials drift on because nobody agreed what success looks like. Ours open with a number to beat and close with a yes or a no.</p></div>
<ol class="gates">${gates.map(([t, d]) => `<li${t === 'Judge' ? ' class="gate"' : ''}><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></section>`;

const company = `<section class="band" id="company"><div class="wrap company"><div class="earth"><div id="globe"><img src="/img/globe.webp" width="1000" height="1000" alt="Earth at night, showing the Americas"></div><button id="globe-pause" type="button" hidden>Pause globe</button></div>
<div><h2>Close to your teams, on three continents</h2><dl class="figures"><div><dt>${markets.now.length}</dt><dd><b>countries where we work now</b>${markets.now.join(', ')}</dd></div><div><dt>${markets.next.length}</dt><dd><b>markets opening next</b>${markets.next.join(', ')}</dd></div><div><dt>${solutions.length}</dt><dd><b>business functions covered</b>From the first sales lead to the last purchase order</dd></div></dl>
<ul class="marks">${certifications.map(([t]) => `<li>${t}</li>`).join('')}</ul></div></div></section>`;

// One invoice, followed from inbox to payment. All names and amounts are made up.
const next = (n, text) => `<button class="btn" type="button" data-next="${n}">${text}</button>`;
const work = [
  ['Invoice arrives', 'The agent watches the inbox and picks up each invoice as it comes in.',
    `<div class="sheet"><p class="from"><span class="av">S</span><span><b>Sample Supplier Ltd</b>To: accounts payable</span></p><h4>Invoice 4471 for your July order</h4><p>Please find our invoice attached. Payment is due in 30 days.</p><p class="file">invoice-4471.pdf</p></div>${next(1, 'See what the agent reads')}`],
  ['Agent reads it', 'It finds the fields that matter, whatever the layout.',
    `<div class="sheet"><h4>Invoice 4471</h4><dl class="fields"><div><dt>Supplier</dt><dd>Sample Supplier Ltd</dd></div><div><dt>Purchase order</dt><dd>PO 2208</dd></div><div><dt>Items</dt><dd>40 units</dd></div><div><dt>Total</dt><dd>$12,480</dd></div></dl></div>${next(2, 'See what it checks')}`],
  ['Agent checks it', 'It compares the invoice with the order, the delivery, and your limits.',
    `<div class="sheet"><h4>Three-way match</h4><dl class="fields"><div><dt>Units ordered and received</dt><dd class="ok">40 of 40</dd></div><div><dt>Purchase order total</dt><dd>$12,000</dd></div><div><dt>Invoice total</dt><dd>$12,480</dd></div><div class="flag"><dt>Difference</dt><dd>$480, or 4%. Your limit is 2%.</dd></div></dl></div>${next(3, 'See who decides')}`],
  ['A person decides', 'The invoice is over your limit, so the agent stops and asks.',
    `<div class="sheet"><p class="tag">Needs your decision</p><h4>Invoice 4471 is $480 over the order</h4><p>The unit price went from $300 to $312. All 40 units arrived.</p><p class="actions"><button class="btn" type="button" data-decision="paid">Approve $12,480</button><button class="btn line" type="button" data-decision="back">Return to supplier</button></p></div><p class="hint">Your turn.</p>`],
  ['Agent finishes', 'It completes the work in your systems and keeps a record of every step.',
    `<div class="sheet" id="work-end" data-end="paid"><h4 class="paid">Approved and scheduled for payment</h4><h4 class="back">Returned to the supplier</h4><ol class="log"><li>Invoice read from the inbox</li><li>Matched to PO 2208 and the delivery</li><li>4% difference sent to a person</li><li class="paid">Approved by your team</li><li class="paid">Posted to the ledger, payment set for the due date</li><li class="back">Returned by your team</li><li class="back">Note drafted to the supplier, asking for the agreed price</li></ol></div>${btn('/solutions/finance', 'See the finance solution')}`],
];
const demo = `<section id="work"><div class="band"><div class="wrap work"><div class="work-side"><h2>Five steps, one of them yours</h2><p>A supplier has billed 4% over the order. Follow what the agent does about it.</p>
<div id="work-steps" role="tablist" aria-label="Steps" aria-orientation="vertical" hidden>${work.map(([t, d], i) => `<button type="button" role="tab" id="work-tab-${i}" aria-controls="work-${i}"><b>${t}</b><span>${d}</span></button>`).join('')}</div></div>
<div class="stage">${work.map(([t, d, html], i) => `<div role="tabpanel" id="work-${i}" aria-labelledby="work-tab-${i}"><h3>${t}</h3><p class="say-what">${d}</p>${html}</div>`).join('')}<p class="sample">Sample data</p></div></div></div></section>`;

const offers = [
  ['Open jobs', 'Search current technology roles, and apply online.', site.app + '/careers', 'Search jobs', 'M12 18H44V46H12ZM21 18V11H35V18M12 30H44'],
  ['Job alerts', 'Hear about a new role when it is posted.', site.app + '/alerts', 'Set an alert', 'M16 38V26A12 12 0 0 1 40 26V38L45 43H11ZM24 48H32M28 8V14'],
  ['Get represented', 'Between contracts? We market you to hiring companies.', '/individuals#represented', 'How it works', 'M8 30L18 20L28 24L38 20L48 30M18 20V38L28 46L38 38V20'],
  ['Your own AI job agent', 'It applies to roles from your own email, in your voice.', '/individuals#tools', 'See the career tools', 'M14 20H42V42H14ZM28 20V11M22 29V33M34 29V33M8 27V35M48 27V35'],
];
const people = `<section class="band" id="people"><div class="wrap"><div class="people"><div><h2>Between projects, or ready for a better one?</h2><p>Technology professionals use our tools to find roles and get in front of hiring companies. Joining is free.</p><p class="actions">${btn('/individuals', 'Explore for individuals')}</p></div><ul>${offers.map(([t, d, h, , ic]) => `<li><a href="${h}">${icon(ic)}<span><b>${t}</b>${d}</span></a></li>`).join('')}</ul></div></div></section>`;

const certs = `<section class="band" id="certifications"><div class="wrap"><div class="split"><h2>Credentials for your procurement file</h2><p>Buying through a supplier diversity or public-sector program? These are the certifications to cite.</p></div><div class="certs">${certifications.map(([t, d]) => `<div><svg viewBox="0 0 48 56" aria-hidden="true"><path d="M24 2L45 10V27C45 41 35 50 24 54C13 50 3 41 3 27V10Z"/><path d="M14 28L21 35L34 20"/></svg><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>`;

const presence = `<section class="band" id="presence"><div class="wrap"><div class="split"><h2>Five countries now, six markets next</h2>
<div class="lists"><div class="now"><h3>Now</h3><p>${markets.now.join(', ')}</p></div><div class="next"><h3>Next</h3><p>${markets.next.join(', ')}</p></div></div></div>${worldMap}</div></section>`;

const form = `<form id="inquiry" novalidate>
<div class="two"><label for="f-name">Name<input id="f-name" name="name" autocomplete="name" maxlength="120" required></label>
<label for="f-email">Work email<input id="f-email" name="email" type="email" autocomplete="email" maxlength="200" required></label></div>
<div class="two"><label for="f-company">Company (optional)<input id="f-company" name="company" autocomplete="organization" maxlength="160"></label>
<label for="f-phone">Phone (optional)<input id="f-phone" name="phone" type="tel" autocomplete="tel" maxlength="40"></label></div>
<label for="f-topic">What do you need?<select id="f-topic" name="topic"><option>An Agentic AI solution</option><option>Hire AI, data, or cloud talent</option><option>Technology project or consulting</option><option>Platform Intelligence or StaffingOS demo</option><option>Public sector or prime-vendor partnership</option><option>I am looking for work</option><option>Something else</option></select></label>
<label for="f-message">Message<textarea id="f-message" name="message" rows="6" maxlength="4000" required></textarea></label>
<label class="hp" aria-hidden="true">Leave this empty<input id="f-website" name="website" tabindex="-1" autocomplete="off"></label>
<label class="check" for="f-consent"><input id="f-consent" name="consent" type="checkbox" required><span>Store my details so Skill Inventions can reply. See our <a href="${site.app}/privacy">privacy policy</a>.</span></label>
<button class="btn" type="submit">Send message</button><p id="form-status" role="status"></p></form>`;

export const pages = [
  { path: '/', title: 'Skill Inventions | AI agents, engineering, and technology talent',
    desc: 'Skill Inventions builds AI agents for finance, sales, HR, and six other parts of a business. In business since 2013, with engineers and talent to match.',
    styles: ['/home.css'], scripts: ['/story.js', '/home.js', '/finder.js', '/globe.js'],
    body: `${opening}
${demo}
${store}
${offer}
${answers}
${company}
${people}
${cta('Which process would you hand over first?', 'Walk us through it. We will tell you what an agent could handle, what it should leave alone, and how to measure the difference.')}` },

  { path: '/how-we-work', title: 'How we work | Skill Inventions', desc: 'Every agent has a written charter, limits, an owner, and a reason to stop. See how a first project runs from choosing the process to the final verdict.',
    scripts: ['/home.js'],
    body: `<section class="band pagehead"><div class="wrap solution even"><div><h1>An agent gets a job description before it gets a job</h1><p class="lead">One page says what it may do alone, what goes to a person, who owns the result, and what makes it stop. Nothing starts until that page is agreed.</p><p class="actions">${btn(site.booking, 'Book a call')}${btn('/#store', 'Find your first agent', 'line')}</p></div>${charter}</div></section>
${path}
<section class="band" id="agentic"><div class="wrap"><div class="split"><h2>Trust is earned one level at a time</h2><p>A new hire does not sign contracts on day one. Agents move up the same way, on the strength of their record.</p></div>
<ol class="stages">${stages.map(([t, d], i) => `<li style="--s:${i}"><div class="split-bar"><i>${i < 3 ? 'People' : ''}</i><i>Agents</i></div><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></section>
${answers.replace(btn('/how-we-work', 'See how we work', 'line'), btn(site.booking, 'Ask us directly', 'line')).replace(btn('/how-we-work', 'See how we work', 'line'), btn(site.booking, 'Ask us directly', 'line'))}
${cta('Which process would you put on trial?', 'Bring one that frustrates everybody. We will draft its charter with you on the call.')}` },

  { path: '/individuals', side: 'individuals', title: 'For individuals: jobs, representation, and career tools | Skill Inventions', desc: 'Search open technology jobs, set job alerts, get represented to hiring companies, and use an AI agent and career tools for your job search. Free to join.',
    body: `${head('Your next role, with an AI agent on your side', 'Search open technology jobs, let us represent you to hiring companies, and use career tools built for independent consultants. Joining is free.', btn(site.app + '/careers', 'Search open jobs') + btn(site.app + '/careers#talent-network', 'Join the talent network', 'line'), `<ul class="deck offers">${offers.map(([t, d, h, a]) => `<li><a href="${h}" aria-label="${t}: ${a}"><b>${t}</b><span>${d}</span></a></li>`).join('')}</ul>`)}
<section class="band" id="represented"><div class="wrap"><div class="split"><h2>On the bench? Let us represent you.</h2><p>Between contracts, most of the work is finding the right people to talk to. Through BenchOS, part of our StaffingOS platform, we do that part for you.</p></div>
${steps([['Tell us what you do best', 'Upload your resume and set your job preferences in the candidate portal.'], ['We find roles that fit', 'You are matched against new requirements and recent postings.'], ['We introduce you', 'A one-page profile goes to the hiring side, with your skills and recent roles.'], ['You see every step', 'Follow each submission and interview, and what it is waiting on.']])}<p class="actions">${btn(site.app + '/portal', 'Open the candidate portal')}</p></div></section>
<section class="band" id="tools"><div class="wrap"><h2>Career tools in your portal</h2>${defs([['Your own AI agent', 'Applies to roles from your own email, in your own voice. Turn it on and off whenever you like.'], ['Live tracker', 'Every submission and interview in one place.'], ['Career Studio', 'Resume score, match against a job, career and market insight, and cover letters.'], ['Your public page', 'A profile page you can share with anyone.'], ['Weekly resume listing', 'Choose to appear on the weekly list for hiring companies.'], ['No upfront cost', 'You are never asked to pay to join.']])}</div></section>
<section class="band cta"><div class="wrap split end"><div><h2>Do not see the right job today?</h2><p>Join the talent network, and we will match you to new requirements as they come in.</p></div><p class="actions">${btn(site.app + '/careers#talent-network', 'Join the talent network')}${btn(site.app + '/alerts', 'Set a job alert', 'line')}</p></div></section>` },

  ...capabilities.map(c => ({ path: `/capabilities/${c.slug}`, title: `${c.nav} | Skill Inventions`, desc: c.lead.slice(0, 155).replace(/\s\S*$/, '') + (c.lead.length > 155 ? '…' : ''),
    body: `${head(c.title, c.lead, btn(site.booking, 'Book a call') + btn('/contact', 'Send a message', 'line'), layersArt(c.slug))}
${points(...c.agents, '', c.roles ? art(team(7), 'skill') : art(scenes[{ 'data-ai-delivery': 3, 'cloud-platform-engineering': 1, 'security-trust': 5, 'technology-ecosystem': 2 }[c.slug]]))}
<section class="band"><div class="wrap"><h2>What we cover</h2>${defs(c.items)}</div></section>
${c.steps ? `<section class="band"><div class="wrap"><h2>How it works</h2>${steps(c.steps)}</div></section>` : ''}
${c.roles ? `<section class="band"><div class="wrap split flip"><div><h2>A shortlist you can act on</h2><p>Each profile comes with the skills, the fit, and the start date, so you can go straight to interviews.</p></div>${shortlistArt}</div></section><section class="band"><div class="wrap split"><h2>Roles we fill most often</h2><ul class="roles">${roles.map(r => `<li>${r}</li>`).join('')}</ul></div></section>` : ''}
${c.stack ? `<section class="band"><div class="wrap"><h2>Platforms our people work in</h2>${defs(Object.entries(stack))}</div></section>` : ''}
${fits(c.fits)}
${c.roles ? cta('Have a role to fill?', 'Tell us the outcome, the stack, and the start date, and we will build the shortlist.') : cta('Not sure the groundwork is ready?', 'Show us the current setup. We will separate what has to be fixed now from what can wait.')}` })),

  { path: '/solutions', title: 'Agentic AI solutions | Skill Inventions', desc: 'Nine Agentic AI solutions for sales, business development, marketing, operations, technology support, finance, HR, vendor management, and procurement.',
    body: `${head('Every team has a backlog. Start with the worst one.', 'Nine Agentic AI solutions, each with the agents, the handover points, and the measures that show progress.', btn('/#store', 'See where to start'))}
<section class="band"><div class="wrap"><div class="shelf">${solutions.map(x => `<a href="/solutions/${x.slug}">${icon(x.icon)}<div><h2>${x.name}</h2><p>${x.lead}</p></div></a>`).join('')}</div></div></section>
${cta('Two backlogs, equally bad?', 'Describe them both. We will tell you which one is likely to pay back sooner, and why.')}` },

  ...solutions.map(x => ({ path: `/solutions/${x.slug}`, title: `Agentic AI for ${x.name} | Skill Inventions`, desc: x.lead,
    body: `<section class="band pagehead"><div class="wrap solution even"><div><p class="crumb">${icon(x.icon)}${x.name}</p><h1>${x.title}</h1><p class="lead">${x.lead}</p><p class="actions">${btn(site.booking, 'Book a call')}${btn('/solutions', 'All solutions', 'line')}</p></div><div class="pair duo"><div class="leaf skill"><h2>Your team keeps</h2><ul>${x.people.map(t => `<li>${t}</li>`).join('')}</ul></div><div class="leaf inventions"><h2>Agents take on</h2><ul>${x.pains.map(p => `<li>${p[1]}</li>`).join('')}</ul></div></div></div></section>
<section class="band"><div class="wrap"><h2>The bottleneck, and the agent for it</h2><ul class="pains">${x.pains.map(([p, a, d]) => `<li><p>${p}</p><div><h3>${a}</h3><p>${d}</p></div></li>`).join('')}</ul></div></section>
<section class="band"><div class="wrap"><h2>One case, start to finish</h2><p class="trigger">The case: ${x.run[0].charAt(0).toLowerCase() + x.run[0].slice(1)}</p><ol class="run">${x.run[1].map(([who, t]) => `<li class="${who.toLowerCase()}"><h3>${who === 'Agent' ? 'Agent' : 'Your team'}</h3><p>${t}</p></li>`).join('')}</ol></div></section>
<section class="band"><div class="wrap split"><div><h2>Other work to hand over</h2><ul class="plain">${x.more.map(t => `<li>${t}</li>`).join('')}</ul></div><div><h2>How you will know it works</h2><p>We take these readings before an agent starts, and again once it is working.</p><ul class="plain">${x.measure.map(t => `<li>${t}</li>`).join('')}</ul></div></div></section>
<section class="band"><div class="wrap"><figure class="fact"><p class="num">${x.fact[0]}</p><div><p>${x.fact[1]}</p><figcaption>Industry benchmark, independent of Skill Inventions. Source: <a href="${x.fact[3]}">${x.fact[2]}</a></figcaption></div></figure></div></section>
<section class="band"><div class="wrap split"><div><h2>Your systems stay where they are</h2><p>Agents work through the tools your team has open all day: ${x.systems.charAt(0) === 'E' || /^(CRM|HR)/.test(x.systems) ? x.systems : x.systems.charAt(0).toLowerCase() + x.systems.slice(1)}.</p></div>${x.product ? `<div><h2>${x.product[1]}</h2><p>${x.product[2]}</p><p class="actions">${btn(x.product[0], 'See ' + x.product[1], 'line')}</p></div>` : `<div><h2>A first project you can finish</h2><p>One process, one owner, and one number to beat. The second project gets easier to approve once that number moves.</p></div>`}</div></section>
${cta('See it against your own numbers', 'Bring a typical month of volumes. We will sketch what an agent would handle, and what it would pass back to you.')}` })),

  { path: '/platform-intelligence', title: 'Platform Intelligence | Skill Inventions', desc: 'Platform Intelligence screens resumes, credentials, and documents for risk signals before human review, and leaves the final decision to people.',
    body: `${head('A perfect match can still be a bad hire', 'A resume can match every keyword and still not be true. Platform Intelligence checks whether the dates, claims, and documents hold together before a reviewer spends an hour on them.', btn(site.booking, 'Book a demo') + btn('#documents', 'Document verification', 'line'), reportArt)}
<section class="band"><div class="wrap"><h2>Five checks that keyword matching misses</h2>${defs([['Timeline', 'Overlapping jobs, gaps, and dates that do not line up.'], ['Career velocity', 'Titles and seniority that move faster than the history supports.'], ['AI language', 'Signs of generated or repeated text.'], ['Visual forensics', 'Marks of tampering in the document itself.'], ['Coherence', 'Whether the claims make sense together.']])}</div></section>
<section class="band"><div class="wrap split"><div><h2>A score people can read, and a clear next step</h2><p>Each file gets a Trust Score, the reasons behind it, and a place in a queue. Nobody is rejected automatically: recruiters, reviewers, and risk officers make the final decision.</p>${art(scenes[6])}</div><ul class="queues"><li><b>Priority advance</b>Signals hold together, ready for interview.</li><li><b>Review required</b>Something needs a closer look.</li><li><b>Hold</b>Serious concerns to resolve first.</li></ul></div></section>
<section class="band" id="documents"><div class="wrap"><div class="split"><h2>Document verification, using the rules you already have</h2><p>Checks on KYC files, claims, leases, and vendor approvals follow the same hidden routine: open the document, compare it to policy, decide. Our Document Verification System turns that procedure into a consistent check that takes about 30 seconds.</p></div>
${steps([['Define the procedure once', 'The rules your team already uses to approve or reject a document.'], ['Apply it every time', 'Each document comes back verified or flagged, with the reasoning attached.'], ['Review the exceptions', 'Your team spends its time on flagged cases, not routine passes.']])}
${defs([['Customer KYC', 'Identity documents checked against your compliance list at onboarding.'], ['Claims and underwriting', 'Supporting documents checked before files reach an adjuster.'], ['Vendor verification', 'Registrations, licenses, and compliance documents.'], ['Provider credentials', 'Healthcare and life-sciences credentials.']])}</div></section>
${points('Check first, then act', [['Before a hire', 'Resumes and credentials are screened before they reach an interviewer.'], ['Before a payment', 'Vendor documents are checked before a new supplier goes live.'], ['Before an approval', 'Claims, leases, and KYC files are compared to your policy first.']], 'A mistake caught before the payment, the offer, or the approval costs minutes. After it, the bill is larger.')}
${cta('Try it on your own documents', 'Tell us what your team checks by hand today, and we will set up a demo around it.')}` },

  { path: '/staffingos', title: 'StaffingOS: AI for staffing companies | Skill Inventions', desc: 'StaffingOS by Skill Inventions: TalentOS fills requirements, BenchOS markets your bench, and TalentVMS runs your vendor network.',
    body: `${head('Staffing is a race. Run it on one platform.', 'StaffingOS searches, matches, and follows up in the background, so your recruiters are first to the phone with the right person.', btn(site.booking, 'Book a demo') + btn(site.app + '/#trial', 'Request a free trial', 'line'), deck(products.map(p => [p.name, p.what])))}
<section class="band"><div class="wrap products">${products.map(p => `<article id="${p.id}"><div><h2>${p.name}</h2><h3>${p.what}</h3></div><div><p>${p.text}</p><ul>${p.items.map(i => `<li>${i}</li>`).join('')}</ul><p><a href="${site.app}/${p.id}">Explore ${p.name}</a></p></div></article>`).join('')}</div></section>
<section class="band"><div class="wrap"><h2>How we protect hiring data</h2>${defs([['Separate workspaces', 'Every customer has its own workspace, and rules on the server keep them apart.'], ['Role-based access', 'Recruiters, managers, vendors, and candidates each see only what their role allows.'], ['Encryption and hosting', 'Data is encrypted in transit and at rest, on Google Cloud infrastructure.'], ['Your data stays yours', 'Candidate and client data is not used to train AI models.']])}</div></section>
${cta('See it on your own hiring process', 'Tell us how your team hires today, and we will build the walkthrough around it.')}` },

  { path: '/public-sector', title: 'Agentic AI and technology for the public sector | Skill Inventions', desc: 'MBE-certified partner for agencies, authorities, public institutions, prime vendors, and MSPs that need Agentic AI, data, and IT professionals.',
    body: `${head('Shorter lines for the public, less paper for staff', 'We supply agencies, authorities, prime vendors, and MSPs with AI agents and technology professionals. Skill Inventions is an MBE certified by NYC SBS and Nassau County.', btn(site.booking, 'Book a call') + btn('/contact', 'Send a solicitation', 'line'), deck(certifications.map(([t]) => [t, { N: 'Minority-owned Business Enterprise', E: 'US work authorization confirmed' }[t[0]]])))}
${points('Where agents can help first', [['Document intake', 'Read applications and forms, check them for completeness, and route them to the right desk.'], ['Requests and inquiries', 'Draft replies from approved guidance, and pass sensitive cases to staff.'], ['Procurement and vendor files', 'Track certificates, renewals, and missing documents before they hold up an award.']], 'Applications get read the day they arrive. Decisions about people are still made by people, with a full record behind them.', art(scenes[7]))}
<section class="band"><div class="wrap"><h2>Technology and talent for public projects</h2>${defs([['AI and data talent', 'AI, data, LLM, and MLOps engineers, analysts, data scientists, BI developers, and automation specialists.'], ['IT staff augmentation', 'Cloud, DevOps, infrastructure, cybersecurity, QA, ERP, full-stack, mobile, and architecture professionals.'], ['Consulting pods', 'Small teams for analytics modernization, cloud migration, security readiness, and workflow automation.'], ['Prime-vendor support', 'MBE subcontracting for agencies, integrators, MSPs, and public-sector technology vendors.']])}</div></section>
<section class="band"><div class="wrap"><h2>From opportunity to delivery</h2>${steps([['Map the opportunity', 'Agency, contract vehicle, role category, compliance needs, timeline, and decision makers.'], ['Assemble the response', 'Role matrices, rate cards, resumes, certifications, and delivery assumptions.'], ['Deliver with controls', 'Documentation standards, reporting cadence, issue escalation, and named owners.']])}</div></section>
${cta('Working on a solicitation?', 'Send the role family, agency, location, duration, and start date.')}` },

  { path: '/about', title: 'About | Skill Inventions', desc: 'Skill Inventions has put new technology to work for companies since 2013. Offices, markets, credentials, and how we run a project.',
    body: `${head('New technology is easy to buy. We make it work.', 'Since 2013, Skill Inventions has helped companies get value from each new wave of technology, from mobile apps and cloud migrations to AI agents for finance, hiring, and IT support.', btn('/#store', 'See where to start') + btn(site.booking, 'Book a call', 'line'), facts([['2013', 'The year we started'], [markets.now.length, 'Countries where we work now'], [markets.next.length, 'Markets opening next'], [solutions.length, 'Business functions covered']]))}
${presence}
${journey}
<section class="band"><div class="wrap"><h2>How we work</h2>${defs([['Look before building', 'We learn how the work really happens, including the spreadsheet nobody mentions.'], ['Name an owner', 'Every project has one person on your side who can say yes, no, or stop.'], ['Ship something small', 'A working process in one team teaches more than a roadmap for ten.'], ['Report the result', 'You get the reading before, the reading after, and what we would change.']])}</div></section>
<section class="band" id="industries"><div class="wrap split"><div><h2>The industry changes. The bottleneck rarely does.</h2><p>Approvals, onboarding, and reporting slow down for the same reasons in a hospital and a hotel group. These are the fields we know best.</p></div><ul class="roles dark">${industries.map(i => `<li>${i}</li>`).join('')}</ul></div></section>
${certs}
${cta('Tell us what is stuck', 'A process, a project, or a role you cannot fill. We will say plainly whether we can help.')}` },

  { path: '/contact', title: 'Contact | Skill Inventions', desc: 'Book a call with Skill Inventions, or send a message by form, email, or phone.',
    body: `<section class="band"><div class="wrap split contact"><div><h1>Tell us what is slowing you down</h1><p class="lead">Pick a time to talk, or write to us and we will reply by email.</p><p class="actions">${btn(site.booking, 'Book a call')}</p>
<p class="direct"><a href="mailto:${site.email}">${site.email}</a><br><a href="tel:+1${site.phone.replace(/\D/g, '')}">${site.phone}</a></p>
${site.offices.map(o => `<address><b>${o.country}</b>${[o.name, ...o.lines].join('<br>')}</address>`).join('')}</div>${form}</div></section>` },

  { path: '/404', title: 'Page not found | Skill Inventions', desc: 'This page does not exist.', hidden: true,
    body: head('This page does not exist', 'The address may have changed, or the link has a typo.', btn('/', 'Go to the home page') + btn('/contact', 'Contact us', 'line')) },
];
