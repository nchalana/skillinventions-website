// The guided start: who you are, what gets in the way, a starting plan, then the call. Draft: nothing typed here is stored or sent.
{
  const base = new URL('.', document.currentScript.src).href, net = 'https://skillinventions.net', phone = '(718) 682-6373';
  // Role: [name, picture, crop, what your people keep, what to bring, headaches]
  // Headache: [name, picture, crop, first job for an agent, what to measure, follow-up question, screen to see, product]
  const T = 'TalentOS', B = 'BenchOS', V = 'TalentVMS', S = 'StaffingOS';
  const company = {
    whole: ['The whole company', '8134189', '55% 50%', 'Priorities, budgets and every final approval', 'A list of the jobs people repeat every day', [
      ['Too much is still done by hand', '7581171', '40% 50%', 'Chasing updates and handovers between teams', 'Hours a week spent on status updates', 'Which repeat job would you hand over first?', 'shift:2'],
      ['Teams don’t share information', '7643748', '60% 30%', 'Passing each change to every team it affects', 'How often a team learns of a change too late', 'Where did a missed message last cost you time?', 'shift:12'],
      ['We hire without knowing who is free', '8297846', '50% 60%', 'Keeping one list of who is free, and when', 'Roles filled from inside before hiring outside', 'How do you check who is free today?', 'proof:5', B]]],
    finance: ['Finance', '8428054', '60% 40%', 'Payment approval, credit terms and accounting policy', 'Your month-end checklist, with the slow steps marked', [
      ['Payments and collections run late', '8428065', '45% 35%', 'Sending reminders and logging each promise to pay', 'Days from sending a bill to being paid', 'Who follows up on late payments today?', 'shift:4'],
      ['Month-end takes too long', '6949495', '35% 60%', 'Gathering the figures and listing what is missing', 'Working days from month-end to final figures', 'Which step holds it up most?', 'shift:4'],
      ['Too much time goes into matching records', '8428050', '50% 35%', 'Matching the clear cases and setting the rest aside', 'Share of records matched without help', 'Which two records take longest to match?', 'shift:4']]],
    hr: ['HR and hiring', '7643735', '55% 40%', 'Interviews, hiring decisions and sensitive matters', 'One recent job, from request to start date', [
      ['Too many resumes to read', '5989941', '60% 60%', 'A first read of each resume, with the reasons shown', 'Hours from application to first reply', 'How many resumes arrive for a typical role?', 'proof:1', T],
      ['Documents take days to check', '8428050', '50% 35%', 'Checking each document and flagging what doesn’t fit', 'Days from request to cleared documents', 'Who checks them today, and roughly how many a month?', 'proof:2', T],
      ['People sit idle while we hire', '8297846', '50% 60%', 'Matching free people to open roles first', 'Days people wait between projects', 'How many people are between projects right now?', 'proof:5', B]]],
    sales: ['Sales and marketing', '7643748', '60% 30%', 'Relationships, pricing and the message', 'A recent deal that went quiet, and one that closed', [
      ['Follow-up slips', '5439440', '60% 35%', 'Drafting the next message and updating the record', 'Time from inquiry to first reply', 'What usually gets in the way of following up?', 'shift:7'],
      ['New accounts are slow to open', '8134191', '55% 25%', 'Researching each company and preparing a first draft', 'Hours of preparation for each new account', 'How do you choose which accounts to approach?', 'shift:7'],
      ['Campaigns take too long to produce', '8101764', '70% 40%', 'Preparing versions from one approved brief', 'Days from brief to launch', 'How many versions does one campaign need?', 'shift:7']]],
    ops: ['Operations and support', '7581174', '70% 40%', 'Priorities, exceptions and the hard cases', 'One process that crosses at least two teams', [
      ['Work stalls between teams', '7581171', '40% 50%', 'Watching every handover and chasing what is late', 'Time each item waits between teams', 'Between which two teams does work wait longest?', 'shift:2'],
      ['Customers wait too long for answers', '8867474', '70% 40%', 'Answering common questions and sorting the rest', 'Time to first reply, and cases reopened', 'What do customers ask about most?', 'shift:3'],
      ['Problems surface too late', '5716030', '50% 40%', 'Watching for delays and telling the owner early', 'Problems found by you before a customer does', 'How did you find out about the last one?', 'shift:15']]],
    tech: ['Technology', '1181316', '75% 40%', 'Access rules, major incidents and changes to live systems', 'Last month’s tickets, grouped by type', [
      ['The same tickets keep coming back', '1181354', '50% 30%', 'Resolving common requests and grouping the rest', 'Share of tickets that repeat', 'Which request comes back most often?', 'shift:8'],
      ['Agents need clear limits', '1181341', '60% 40%', 'One low-risk job, with its access and approvals written down', 'Actions that waited for a person’s approval', 'What should an agent never do without a person?', 'shift:19'],
      ['We worry about AI attacks', '7643731', '55% 45%', 'Holding messages that don’t match what you know', 'Suspicious requests caught before anyone acted', 'Which request would worry you most if it were fake?', 'shift:18']]],
    buy: ['Procurement and vendors', '8101767', '60% 40%', 'Choosing suppliers, negotiating and approving', 'Your vendor list and one recent request', [
      ['Requests wait for approval', '8101755', '40% 50%', 'Checking budget and policy, then routing the request', 'Days from request to approval', 'Who has to approve a typical request?', 'shift:6'],
      ['Vendor email is out of control', '8636622', '65% 50%', 'Sending each requirement only to the vendors that fit', 'Emails sent for each requirement', 'How do you send out a new requirement today?', 'proof:4', V],
      ['Vendors are hard to compare', '6949494', '35% 40%', 'Bringing delivery and quality together for each vendor', 'Vendors with a current rating', 'What decides which vendor you call first?', 'proof:4', V]]],
  };
  const agency = {
    owner: ['I run the agency', '7643730', '45% 30%', 'Client relationships, pricing and who you hire', 'Your open jobs, and where each one stands', [
      ['I can’t see where performance slips', '5439440', '60% 35%', 'Tracking each job, stage by stage, and showing what is stuck', 'Days each job spends at each stage', 'Where do you think jobs get stuck today?', 'proof:6', S],
      ['Vendor email is out of control', '8636622', '65% 50%', 'Sending each requirement only to the vendors that fit', 'Emails sent for each requirement', 'How do you send out a new requirement today?', 'proof:4', V],
      ['Some identities don’t add up', '7643731', '55% 45%', 'Comparing documents and profiles, and listing the questions', 'Candidates checked before the first client interview', 'At which point do you check identity today?', 'proof:8', S]]],
    account: ['I manage clients or accounts', '8101767', '60% 40%', 'The conversation with the client', 'Your three most important accounts', [
      ['Clients go quiet', '7643748', '60% 30%', 'Watching for accounts that slow down and telling you', 'Days since each client last sent a job', 'How do you notice a client going quiet?', 'proof:7', S],
      ['Jobs stay open', '8297846', '50% 60%', 'Showing which jobs are ageing, and why', 'Days from job order to first submission', 'What usually keeps a job open?', 'proof:6', S],
      ['I can’t show clients what is happening', '5716030', '50% 40%', 'Preparing a progress report for each client', 'Hours spent preparing client updates', 'What do clients ask you for most?', 'proof:7', S]]],
    delivery: ['I recruit or deliver', '5439138', '30% 40%', 'Talking to candidates and deciding who goes forward', 'One hard-to-fill job and its description', [
      ['Screening takes all day', '5989941', '60% 60%', 'A first read of each resume, with the reasons shown', 'Resumes reviewed for each submission', 'How many resumes do you read for one submission?', 'proof:1', T],
      ['Too few good candidates submitted', '5439148', '100% 35%', 'Searching, contacting and arranging the first steps', 'Submissions that reach a client interview', 'Where do your best candidates come from?', 'proof:3', T],
      ['Available people get missed', '8554064', '50% 30%', 'Matching available people to each new job first', 'Available people matched to a job each week', 'How do you track who is available?', 'proof:5', B]]],
  };
  const looks = [['What agents take on', '7581174', '70% 40%', 'shift:2'], ['What people keep control of', '1181341', '60% 40%', 'shift:19'], ['What StaffingOS does', '5989935', '50% 40%', 'proof:0']];
  const kinds = { company: 'Company', agency: 'Staffing agency', public: 'Public agency or prime vendor' };

  const box = document.createElement('dialog'); box.className = 'gd'; box.setAttribute('aria-labelledby', 'gd-h');
  box.innerHTML = '<div class="gd-bar"><button type="button" class="gd-back">Back</button><p class="gd-step" aria-live="polite"></p><button type="button" class="gd-close">Close</button></div><div class="gd-main"></div>';
  document.body.append(box);
  const main = box.querySelector('.gd-main'), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const pic = (id, pos, alt = '') => `<img src="${base}media/${id}.jpg" alt="${alt}" style="object-position:${pos}">`;
  const cards = (list, cls = '') => `<ul class="gd-cards ${cls}">${list.map(([act, name, id, pos, small]) => `<li><button type="button" data-act="${act}">${pic(id, pos)}<b>${name}</b>${small ? `<span>${small}</span>` : ''}</button></li>`).join('')}</ul>`;
  const head = (h, p = '') => `<h2 id="gd-h" tabindex="-1">${h}</h2>${p && `<p class="gd-lead">${p}</p>`}`;
  let me = {}, trail = [], opener = null, form = {};
  const roles = () => me.who === 'agency' ? agency : company, role = () => roles()[me.role], pain = () => role()[5][me.pain];
  const field = (id, label, type, auto, extra = '') => `<label>${label}<input id="gd-${id}" name="${id}" type="${type}" autocomplete="${auto}" value="${esc(form[id] || '')}" ${extra}><em class="gd-err" id="gd-${id}-e"></em></label>`;
  const note = '<p class="gd-demo">This is a draft. Nothing you type is stored or sent. <button type="button" data-act="sample">Fill in a made-up visitor</button></p>';

  const views = {
    who: () => ['', head('What brings you here?') + cards([['who:company', 'Company', '8134189', '55% 50%'], ['who:agency', 'Staffing agency', '5439148', '100% 35%'], ['who:public', 'Public agency or prime vendor', '1181346', '60% 40%'], ['who:vendor', 'Supplying talent', '8134185', '50% 38%'], ['who:job', 'Finding work', '7643735', '55% 40%'], ['who:look', 'Just looking', '7643730', '45% 30%']])],
    role: () => ['1 of 3', head(me.who === 'agency' ? 'What is your part in the agency?' : 'Which part of the work is yours?') + cards(Object.entries(roles()).map(([k, r]) => ['role:' + k, r[0], r[1], r[2]]), me.who === 'agency' ? 'three' : 'many')],
    pain: () => ['2 of 3', head('What gets in the way most?') + cards(role()[5].map((x, i) => ['pain:' + i, x[0], x[1], x[2]]), 'three')],
    plan: () => { const x = pain(), r = role(); return ['3 of 3', `<div class="gd-plan"><figure>${pic(x[1], x[2])}<figcaption>${x[0]}</figcaption></figure><div>${head('A place to start')}
<ol><li><span>Hand to an agent first</span><b>${x[3]}</b></li><li><span>Keep with your people</span><b>${r[3]}</b></li><li><span>Measure before you begin</span><b>${x[4]}</b></li><li><span>Bring to the call</span><b>${r[4]}</b></li></ol>
${me.who === 'public' ? '<p class="gd-pub">For your vendor file: NYC SBS certified MBE, Nassau County certified MBE, and enrolled in E-Verify.</p>' : ''}
<p class="gd-go"><button type="button" class="btn" data-act="to:form">Talk it through with us</button><button type="button" class="gd-link" data-act="see:${x[6]}">See how it works${x[7] ? ` in ${x[7]}` : ''}</button></p></div></div>`]; },
    look: () => ['', head('Three things worth seeing') + cards(looks.map(([n, i, pos, to]) => ['see:' + to, n, i, pos]), 'three')],
    vendor: () => ['', `<div class="gd-plan"><figure>${pic('8134185', '50% 38%')}</figure><div>${head('Your candidates, in front of open jobs')}<ol class="plain"><li><b>See open requirements</b></li><li><b>Send your candidates</b></li><li><b>Follow every submission</b></li></ol><p class="gd-go"><a class="btn" href="${net}/vendor">Go to the vendor page</a></p></div></div>`],
    job: () => ['', head('How would you like to work with us?') + `<ul class="gd-cards two"><li><a href="${net}/careers">${pic('7643735', '55% 40%')}<b>Find an open job</b><span>See the roles we are hiring for now</span></a></li><li><a href="${net}/portal">${pic('5439157', '65% 30%')}<b>Be represented</b><span>For experienced professionals who want their profile put forward</span></a></li></ul>`],
    form: () => ['', `<form novalidate class="gd-form"><div>${head('Book a Discovery Call', me.short ? 'Tell us who you are, and we come prepared.' : '')}
${me.short ? '' : `<dl class="gd-sum"><div><dt>You</dt><dd>${kinds[me.who]}, ${role()[0].replace(/^I /, 'you ')}</dd></div><div><dt>In the way</dt><dd>${pain()[0]}</dd></div></dl>`}
${note}</div>
<div class="gd-fields">${field('name', 'Your name', 'text', 'name', 'required')}${field('email', 'Work email', 'email', 'email', 'required')}${field('company', me.who === 'public' ? 'Agency or company' : 'Company', 'text', 'organization', 'required')}
${me.short ? field('topic', 'What would you like to discuss?', 'text', 'off', 'required') : `${field('country', 'Country', 'text', 'country-name', 'required')}<label>Company size (optional)<select name="size"><option value="">Choose</option>${['1 to 50', '51 to 200', '201 to 1,000', '1,001 to 5,000', 'More than 5,000'].map(x => `<option${form.size === x ? ' selected' : ''}>${x}</option>`).join('')}</select></label>`}
<label class="gd-trap" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label>
<label class="gd-tick"><input type="checkbox" name="news"> Send me occasional news by email</label>
<p class="gd-why">We use these details to prepare and arrange your call, and we check that the email and company match. We don’t sell them. <a href="${net}/privacy">Privacy policy</a></p><p class="gd-go"><button class="btn">Continue</button><span>or call <a href="tel:+17186826373">${phone}</a></span></p></div></form>`],
    code: () => ['', `<form novalidate class="gd-one">${head('Check your email', `We would send a six-digit code to <b>${esc(form.email)}</b>. In this draft no email is sent, so use 246 810.`)}<label>Code<input id="gd-code" name="code" inputmode="numeric" autocomplete="one-time-code"><em class="gd-err" id="gd-code-e"></em></label>
<p class="gd-go"><button class="btn">Confirm</button><button type="button" class="gd-link" data-act="again">Send a new code</button></p><p class="gd-why" role="status"></p><p class="gd-why">No code? Call us on <a href="tel:+17186826373">${phone}</a>.</p></form>`],
    ask: () => ['', `<form novalidate class="gd-one">${head('One question, so we come prepared')}<label>${pain()[5]}<textarea name="reply" rows="3">${esc(form.reply || '')}</textarea></label><p class="gd-go"><button class="btn">Continue</button><button type="button" class="gd-link" data-act="to:done">Skip</button></p></form>`],
    done: () => ['', `<div class="gd-plan"><figure>${pic('8101767', '60% 40%')}</figure><div>${head('Thank you, ' + esc((form.name || '').trim().split(/\s+/)[0] || 'and welcome') + '. Choose a time.', me.short ? 'We will read your note before the call.' : 'We will read your answers before the call.')}<p class="gd-demo">In the finished site our calendar opens here. This draft stops here, so nothing has been booked.</p><p class="gd-go"><button type="button" class="btn" data-act="close">Back to the page</button></p></div></div>`],
  };
  const show = (name, back) => {
    if (!back && me.view) trail.push(me.view); me.view = name;
    const [step, html] = views[name](); main.innerHTML = html; main.scrollTop = 0; main.dataset.view = name;
    box.querySelector('.gd-step').textContent = step && `Step ${step}`; box.querySelector('.gd-back').hidden = !trail.length || name === 'done';
    box.querySelector('#gd-h').focus({ preventScroll: true });
  };
  const open = (who, from) => {
    me = { who }; trail = []; opener = from; if (!box.open) box.showModal();
    if (who === 'call') { me.short = true; show('form'); } else pick(who);
  };
  const pick = who => { me.who = who; show(who === 'look' || who === 'vendor' || who === 'job' ? who : 'role'); };
  const close = () => { box.close(); };
  // Close returns the reader to the button they came from. The draft forgets everything typed.
  box.addEventListener('close', () => { form = {}; main.innerHTML = ''; opener?.focus({ preventScroll: true }); opener = null; });
  const keepForm = () => { main.querySelectorAll('input:not([type=checkbox]),select,textarea').forEach(f => { if (f.name && f.name !== 'code') form[f.name] = f.value; }); };
  box.addEventListener('click', e => {
    if (e.target.closest('.gd-close')) return close();
    if (e.target.closest('.gd-back')) { keepForm(); return show(trail.pop(), true); }
    const b = e.target.closest('[data-act]'); if (!b) return;
    const [act, a, n] = b.dataset.act.split(':');
    if (act === 'who') pick(a);
    if (act === 'role') { me.role = a; show('pain'); }
    if (act === 'pain') { me.pain = +a; show('plan'); }
    if (act === 'to') show(a);
    if (act === 'close') close();
    if (act === 'see') { opener = null; close(); window.siJump(a, +n); }
    if (act === 'again') main.querySelector('[role=status]').textContent = 'In the finished site, a new code is on its way.';
    if (act === 'sample') { const s = { name: 'Alex Sample', email: 'alex@example.com', company: 'Example Company', country: 'United States', topic: 'Document checks for new hires', size: '1,001 to 5,000' }; main.querySelectorAll('input,select').forEach(f => { if (s[f.name]) { f.value = s[f.name]; bad(f, ''); } }); }
  });
  const bad = (f, text) => { const e = document.getElementById(f.id + '-e'); if (!e) return; e.textContent = text; if (text) { f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', e.id); } else { f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); } };
  box.addEventListener('submit', e => {
    e.preventDefault(); keepForm();
    if (me.view === 'form') {
      const say = { name: 'Please enter your name.', email: 'Please enter an email address such as name@company.com.', company: 'Please enter the company name.', country: 'Please enter your country.', topic: 'A few words are enough.' };
      const wrong = [...main.querySelectorAll('input[required]')].filter(f => { const ok = f.value.trim() && f.checkValidity(); bad(f, ok ? '' : say[f.name]); return !ok; });
      if (wrong.length) return wrong[0].focus();
      return show('code');
    }
    if (me.view === 'code') { const f = main.querySelector('#gd-code'); if (f.value.replace(/\D/g, '') !== '246810') { bad(f, 'That code doesn’t match. Please check it and try again.'); return f.focus(); } return show(me.short ? 'done' : 'ask'); }
    if (me.view === 'ask') show('done');
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a || box.contains(a) || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (a.dataset.guide) { e.preventDefault(); open(a.dataset.guide, a); }
    else if (a.href.startsWith('https://bookings.cloud.microsoft/')) { e.preventDefault(); open('call', a); }
  });
}
