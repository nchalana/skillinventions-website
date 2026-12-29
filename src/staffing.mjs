// The third homepage block: what StaffingOS changes in recruitment, staffing and workforce planning.
// Each screen shows the usual way first, then the same work in StaffingOS. Names and figures on the cards are examples. `review`, `verify`, `fit`, `vendors`, `agency`, `available` and `identity` follow the layout of the product's own screens.
import { media, reel, call } from './reels.mjs';

const net = 'https://skillinventions.net';
const row = ([text, note = '', cls = ''], i) => `<li class="${cls}" style="--i:${i}"><span>${text}</span>${note ? `<b>${note}</b>` : ''}</li>`;
const sheet = (name, side, body, end = '', more = '') => `<div class="sheet"><p class="top"><b>${name}</b>${side ? `<span>${side}</span>` : ''}</p>${body}${end ? `<p class="end">${end}</p>` : ''}${more}</div>`;
const rows = (items, cls = '') => `<ul class="${cls}">${items.map(row).join('')}</ul>`;
const scene = (h, old, [a, pa, xa], [b, pb, xb], card, gone = 'No longer done by hand') => `<section class="cut scene-cut proof">${media(b, pb, xb, 'big after')}<figure class="before">${media(a, pa, xa)}<figcaption>Before</figcaption></figure>${card}<div class="col"><h2>${h}</h2><p class="does"><span class="w1">How it is usually done</span><span class="w2">${gone}</span></p><ul class="old">${old.map((x, i) => `<li style="--i:${i}"><span>${x}</span></li>`).join('')}</ul></div></section>`;

// The resume check: score, career timeline and technology check, as the product lays them out.
const role = (name, mode, text, from, to) => `<li><span>${name}</span><b class="${mode}" style="--a:${from};--z:${to}">${text}</b></li>`;
const review = `<div class="sheet shot"><p class="top"><b>Candidate 360</b><span>30 seconds</span></p><div class="ui">
<div class="scan"><div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43"/><circle class="on" cx="50" cy="50" r="43" pathLength="100"/></svg><p><b>91</b>Consistency<br>score</p></div><p class="ok">No major concerns found</p>
<div class="know"><p><b>What we know about this resume</b>No specific items were noted in the latest check.</p><dl><div><dt>Resume scanner</dt><dd>91</dd></div><div><dt>Items to look at</dt><dd>0</dd></div><div><dt>Experience</dt><dd>12 yrs</dd></div></dl></div></div>
<div class="pane career"><p class="cap"><b>Career timeline</b> bar color shows onsite, remote or hybrid</p><ul>${role('Senior Data Engineer', 'remote', 'Remote', 67, 100)}${role('Data Engineer', 'hybrid', 'Hybrid, Toronto', 33, 66)}${role('Data Analyst', 'onsite', 'Onsite, Austin', 0, 32)}</ul><p class="years"><i>2014</i><i>2018</i><i>2022</i><i>2026</i></p></div>
<p class="pane tech"><b>OK</b> Airflow used from 2018: consistent with its 2015 release.</p>
</div><p class="made">Sample candidate</p></div>`;
// The resume and LinkedIn comparison. The profile is uploaded as a file by the recruiter; differences are items to confirm, never a verdict.
const tile = (n, name, cls) => `<div class="${cls}"><dd>${n}</dd><dt>${name}</dt></div>`;
const area = (name, n) => `<li><span>${name}</span><u class="${n > 84 ? 'high' : ''}" style="--w:${n}%"></u><b>${n}</b></li>`;
const verify = `<div class="sheet shot versus"><p class="top"><b>Document check</b><span>30 seconds</span></p>${rows([['Work authorization'], ['Photo ID'], ['LinkedIn against resume'], ['GitHub'], ['Certifications'], ['Degree']], 'done-list six')}<div class="ui">
<div class="scan"><div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43"/><circle class="on" cx="50" cy="50" r="43" pathLength="100"/></svg><p><b>84</b>Consistency</p></div>
<div class="know"><p><b>Resume and LinkedIn comparison</b><span>Mostly consistent, one item worth confirming</span></p><dl class="count">${tile(9, 'Consistent', 'c1')}${tile(1, 'To confirm', 'c2')}${tile(2, 'Only on LinkedIn', 'c3')}${tile(1, 'Only on resume', 'c4')}</dl></div></div>
<div class="pane"><p class="cap"><b>Consistency by area</b></p><ul class="areas">${area('Employers', 95)}${area('Dates', 72)}${area('Titles', 88)}${area('Education', 95)}</ul></div>
<div class="pane item"><p><b>Dates</b><em class="stretch">Worth confirming</em></p><div><p><i>Resume</i>Data Engineer, from March 2018</p><p><i>LinkedIn</i>Data Engineer, from May 2018</p></div></div>
</div><p class="made">Sample candidate. Differences are questions for a conversation, not conclusions.</p></div>`;
// One job order: what the client asks for, the people found for it, and the read of the strongest one.
const steps = [['Sourced'], ['Screened and scored'], ['Paperwork signed'], ['Submitted'], ['Client interview booked']];
const fit = `<div class="sheet shot fit"><p class="top"><b>One job order</b><span>Example</span></p>${rows(steps, 'done-list path')}<div class="ui">
<div class="duo"><div class="pane buy"><p class="cap"><b>What the client is buying</b></p><p class="role">Senior Data Engineer</p><ul class="dots"><li>Core skill: Python</li><li>Owns pipeline design</li></ul><p class="cap">Similar tools that transfer</p><p class="chips"><i>Airflow</i><i>Spark</i><i>dbt</i></p></div>
<div class="pane"><p class="cap"><b>AI sourced candidates</b> pending review</p><ul class="found">${[['Candidate A', '9/10', 'Exact skill, 12 years'], ['Candidate B', '8/10', 'Exact skill, led a team'], ['Candidate C', '7/10', 'Similar tool, 7 years']].map(([n, x, t]) => `<li><p><b>${n}</b><em class="${x > '8' ? 'best-fit' : 'stretch'}">${x}</em></p><small>${t}</small><span class="add">Add</span><span class="no">Dismiss</span></li>`).join('')}</ul></div></div>
<div class="read"><p class="cap">Recruiter read, Candidate A</p><h3>Senior Data Engineer, 12 years in cloud platforms</h3><p class="chips"><i>Data engineering</i><i>Cloud</i><i>Python</i><i>SQL</i><i>Airflow</i></p><p>Builds and runs data platforms for enterprise teams, and moves overnight reports to near real time.</p></div>
</div><p class="end">A recruiter decides who goes forward</p></div>`;

// Vendors in three moves: who has a match, the vendor's side panel in Chrome, then how each vendor performs.
const vendors = `<div class="sheet shot bench"><p class="top"><b>The right vendors</b><span>Example</span></p><div class="ui">
<p class="head"><b><small>Vendor Bench</small> Hotlist emails, now one list: 14 matches</b><span class="go">Send to 6 vendors</span></p><div class="duo">
<div class="ext"><p class="brand-row"><i>SI</i><b>Skill Inventions</b> for Vendors</p><p class="who"><b>Sample vendor</b><em class="best-fit">Approved vendor</em></p><p class="tabs"><b>Requirements (2)</b><span>My submissions</span></p><p class="find">Search title, skill, ID or city</p><ul>${[['Senior Data Engineer', 'Austin, Texas · 6 months', '<em class="stretch">Local only</em><small>today</small>'], ['Project Manager', 'Dallas, Texas · 12 months', '<em class="meet">In-person interview</em><small>2 days ago</small>']].map(([n, m, t]) => `<li><b>${n}</b><small>${m}</small><p>${t}</p></li>`).join('')}</ul></div>
<div class="pane rate"><p class="cap"><b>Supplier ratings</b> from screening, documents and reliability</p>${[['Vendor A', 86, 'A', 'lo', 92, 88], ['Vendor B', 68, 'B', 'mid', 70, 61]].map(([n, x, g, c, sc, d]) => `<div class="sup ${c}"><i style="--v:${x}"><span>${x}</span></i><div><p><b>${n}</b><em>Grade ${g}</em></p>${[['Screening', sc], ['Documents', d]].map(([t, w]) => `<p class="mtr"><span>${t}</span><u style="--w:${w}%"></u></p>`).join('')}</div></div>`).join('')}<p class="note">1 duplicate submission flagged</p><p class="note ask">3 submissions need your review</p></div>
</div></div><p class="made">Sample data. The vendor works in a Chrome side panel, open beside their other work.</p></div>`;
// Agency view: the biggest blocker in one line, four scores behind it, where time is lost and who gets results.
const agency = `<div class="sheet shot view"><p class="top"><b>Leadership insights</b><span>Example</span></p><div class="ui">
<p class="road"><small>Biggest road blocker</small><b>Client response</b><span>9 of 12 submissions with clients are past their limit</span></p>
<ul class="gauges">${[['Client response', 82, 'High', 'hi', '9 past their limit'], ['Quantity', 24, 'Fine', 'lo', '14 submitted a week'], ['Job match', 46, 'Watch', 'mid', 'Average match 71%'], ['Candidate quality', 12, 'Fine', 'lo', 'Average score 86']].map(([n, x, l, c, t]) => `<li class="${c}"><i style="--v:${x}"><span>${x}</span></i><b>${n}</b><em>${l}</em><small>${t}</small></li>`).join('')}</ul>
<div class="duo"><div class="pane drop"><p class="cap"><b>Average days per stage</b></p>${[['Shortlisted', 2], ['Submitted', 3], ['Client review', 9, 'late'], ['Interview', 4]].map(([n, x, c]) => `<p><span>${n}</span><i><b${c ? ` class="${c}"` : ''} style="width:${x * 10}%">${x}d</b></i></p>`).join('')}</div>
<div class="pane board"><p class="pick"><b>Client</b><span>Recruiter</span><span>Job</span></p><table><tr><th scope="col">Results</th><th scope="col">Active</th><th scope="col">Placed</th><th scope="col">Reply</th></tr>${[['Client A', 14, 5, '2d'], ['Client B', 9, 3, '3d'], ['Client C', 12, 1, '11d']].map(([n, x, y, d]) => `<tr><th scope="row">${n}</th><td>${x}</td><td>${y}</td><td${d === '11d' ? ' class="flag"' : ''}>${d}</td></tr>`).join('')}</table></div></div>
</div><p class="made">Sample data. A higher score is a bigger blocker. Also by business manager and account manager.</p></div>`;
// BenchOS: the agent markets the available people and leaves one thing for a person.
const available = `<div class="sheet shot bos"><p class="top"><b>BenchOS</b><span>Example</span></p><div class="bo">
<div class="bo-menu"><p class="bo-logo">bench<i>OS</i></p><p class="now">Today <b>1</b></p><p>Consultants</p><p>Progress</p><p>Leads</p><div class="bo-agent"><p><i></i><b>Agent on</b></p><small>Within your limits</small><span>Pause agent</span></div></div>
<div class="bo-main"><p class="bo-title">1 thing needs you today</p><p class="bo-task"><span><b>Consultant A, Data Engineer</b><small>Waiting for the vendor’s reply</small></span><em>Send reminder</em></p>
<ul>${[['Consultant A', 'Data Engineer', 86], ['Consultant B', 'Clinical Researcher', 82], ['Consultant C', 'Financial Analyst', 79]].map(([n, r, x]) => `<li><p><b>${n}</b><small>${r}</small></p><i>${x}/100</i><em>Available now</em><u></u></li>`).join('')}</ul>
<p class="bo-done"><b>Done for you:</b> new roles matched to all three</p></div>
</div><p class="made">Sample data. BenchOS collected more than 13,000 jobs in 14 days, as of 29 December 2026.</p></div>`;
// Identity: the public GitHub account set beside the resume. A gap is a reason to ask, never a verdict.
const identity = `<div class="sheet shot gh"><p class="top"><b>Identity check</b><span>Example</span></p>${rows([['Photo ID', 'Accepted'], ['GitHub against resume', 'To confirm', 'flag'], ['LinkedIn against resume', 'To confirm', 'flag']], 'id-list')}<div class="ui">
<div class="pane"><p class="cap"><b>GitHub snapshot</b> what is publicly visible</p><dl class="snap">${[['Public repos', '6'], ['Original work', '1'], ['Account age', '4 months'], ['Last public push', 'Yesterday']].map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div>
<div class="gap"><p><small>Resume says</small><b>12 years</b></p><p><small>Account is</small><b>4 months old</b></p><p class="so">Worth a conversation. Many people keep their work private, so this is a question, not a verdict.</p></div>
</div><p class="end">Held for a person to decide</p><p class="src">One US case: 68 stolen identities, 309 US companies defrauded. <a href="https://www.justice.gov/opa/pr/arizona-woman-sentenced-17m-information-technology-worker-fraud-scheme-generated-revenue">US Justice Department</a></p></div>`;
// One question for each leader, answered from the same data.
const meter = (n, w, x = '', c = '') => `<p class="mtr ${c}"><span>${n}</span><u style="--w:${w}%"></u><b>${x}</b></p>`;
const lead = [
  ['Finance', 'What margin is at risk?', '$21k', 'at risk of $84k a month', `${meter('On track', 75, '$63k')}${meter('At risk', 25, '$21k', 'hot')}<p class="nb">Weighted margin 24%</p>`],
  ['Sales', 'Which accounts are going quiet?', '4', 'accounts to re-engage', `${meter('Active', 90, 9)}${meter('Engaged', 60, 6)}${meter('Quiet', 40, 4, 'hot')}<p class="nb">Next: re-engage Account A</p>`],
  ['Delivery', 'Which jobs need help now?', '6', 'open jobs with no candidate', `<dl class="mini"><div class="c4"><dd>48</dd><dt>Open</dt></div><div class="c5"><dd>6</dd><dt>No candidate</dt></div><div class="c2"><dd>3</dd><dt>Urgent</dt></div></dl><p class="nb">2 open for more than 30 days</p>`],
  ['HR', 'Where do applicants drop off?', '50%', 'stop at documents', `${meter('Applied', 100, 200)}${meter('Passed', 45, 90)}${meter('Documents', 22, 45, 'hot')}${meter('Submitted', 15, 30)}`],
  ['Workforce planning', 'Is our pay in line?', 'Level 3', 'US Labor Department scale', `<p class="scale"><i></i><i></i><i class="here"></i><i></i></p><p class="scale lab"><span>1</span><span>2</span><b>Offer</b><span>4</span></p><p class="nb">Skill is uncommon in your own database</p>`],
  ['Compliance', 'What needs fixing first?', '3', 'files incomplete', `<ul>${[['Live jobs checked for EEOC', 'Yes', ''], ['Right to represent', '48 of 48', ''], ['Documents complete', '45 of 48', 'hot']].map(([n, x, c]) => `<li class="${c}"><span>${n}</span><b>${x}</b></li>`).join('')}</ul>`],
];
const leaders = `<section class="cut team wall"><h2>An answer for every leader</h2><div class="six-up">${lead.map(([who, q, big, small, body], i) => `<article style="--i:${i}"><p class="who-for">${who}</p><h3>${q}</h3><p class="key"><b>${big}</b> ${small}</p><div class="more-of">${body}</div></article>`).join('')}</div><p class="made">Sample data. 57 ready-made reports included.</p></section>`;
const candidates = [
  `<section class="cut wide">${media('v7148969', '50% 40%', 'Three business leaders talk as they walk through a modern office building', 'big')}<div class="col"><h2>Hiring still runs by hand</h2><p class="lead">Resumes are read one by one. Documents are checked one call at a time. StaffingOS takes on that work, from the first resume to the workforce plan. Your people make the decisions.</p></div></section>`,
  scene('Evaluate a resume in 30 seconds', ['Read line by line', 'Compared by eye', 'Scored by opinion'],
    ['5989941', '60% 60%', 'Two people go through a printed resume together'], ['5989935', '50% 40%', 'The same two people talk face to face in an interview'],
    review),
  scene('Verify documents in 30 seconds', ['Calls to schools', 'Profile searches', 'ID checks by eye'],
    ['8428050', '50% 35%', 'A manager reads through a paper file'], ['8428058', '75% 35%', 'The same manager works from a laptop'],
    verify),
];
const delivery = [
  scene('Sourcing to client interview, automated', ['Posting and searching', 'Chasing signatures', 'Arranging the interview'],
    ['5439138', '30% 40%', 'A recruiter takes notes alone in a meeting room'], ['5439148', '100% 35%', 'The same recruiter meets a candidate'],
    fit),
  scene('One channel for every vendor', ['Mass emails', 'Lost replies', 'Duplicate candidates'],
    ['8636622', '65% 50%', 'A coordinator works through messages at a crowded desk'], ['8134185', '50% 38%', 'Two business partners go over a folder together'],
    vendors),
  scene('See who is free before you hire or cut', ['Old spreadsheets', 'Hiring outside first', 'Sudden cuts'],
    ['8297846', '50% 60%', 'Rows of empty desks in an open office'], ['8554064', '50% 30%', 'Four colleagues talk on their way through the office'],
    available, 'No longer a guess'),
];
const leadership = [
  scene('Find where performance slips', ['Is it the client?', 'Is it sales?', 'Is it delivery?'],
    ['5439440', '60% 35%', 'Two managers listen with concern in a meeting'], ['5716030', '50% 40%', 'A team looks at performance charts on a large screen'],
    agency, 'No longer a guess'),
  leaders,
];
const trust = [
  scene('Question identities that don’t add up', ['A face on a video call', 'A resume that reads well', 'A profile that looks real'],
    ['7643731', '55% 45%', 'A candidate appears on a laptop screen during a remote interview'], ['7643736', '35% 35%', 'Two interviewers compare notes'],
    identity, 'No longer enough'),
  `<section class="cut team kin"><h2>StaffingOS: one system for your workforce</h2><div class="set">${[
    ['TalentOS', 'Recruiting, from job order to interview', 'talentos', '5439157', '65% 30%'],
    ['BenchOS', 'Your available people, matched to the right work', 'benchos', '8134192', '55% 30%'],
    ['TalentVMS', 'Your vendor network in one place', 'talentvms', '8101767', '60% 40%'],
  ].map(([n, t, to, i, pos]) => `<article>${media(i, pos, '')}<div><h3>${n}</h3><p>${t}</p><p class="go"><a href="${net}/${to}">See ${n}</a></p></div></article>`).join('')}</div><div class="ways">${call}<p>Vendors: <a href="${net}/vendor">vendor portal</a>. Experienced professionals: <a href="${net}/portal">market yourself</a>.</p></div></section>`,
];
export const proof = reel('proof', 'How StaffingOS changes recruitment and workforce planning', [['Candidates', candidates], ['Delivery', delivery], ['Leadership', leadership], ['Trust', trust]]);
