{
  document.querySelectorAll('.site').forEach(site => {
    const menu = site.querySelector('.menu'), nav = site.querySelector('nav');
    menu.addEventListener('click', () => menu.setAttribute('aria-expanded', nav.classList.toggle('open')));
  });
  const drops = document.querySelectorAll('.site details');
  document.addEventListener('click', e => { drops.forEach(d => { if (!d.contains(e.target) || e.target.closest('a')) d.open = false; }); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') drops.forEach(d => { if (d.open) { d.open = false; d.querySelector('summary').focus(); } }); });
  const here = location.pathname.replace('/skillinventions-website','').replace(/\.html$/,'').replace(/\/$/, '') || '/';
  document.querySelectorAll('.site nav a').forEach(a => { if (a.getAttribute('href').replace('/skillinventions-website','') === here) a.setAttribute('aria-current', 'page'); });

  // Contact form: writes one document to Firestore. firestore.rules lets visitors create, never read.
  const form = document.getElementById('inquiry');
  if (form) {
    const status = document.getElementById('form-status'), button = form.querySelector('button');
    const mail = document.querySelector('.direct a').textContent;
    const say = (text, bad) => { status.textContent = text; status.className = bad ? 'bad' : ''; };
    const topic = document.getElementById('f-topic'), message = document.getElementById('f-message');
    const brief = text => { if (text && (!message.value || message.value === message.dataset.brief)) { message.value = message.dataset.brief = text; topic.selectedIndex = 0; } };
    try { brief(sessionStorage.getItem('si-brief')); } catch { /* storage is off */ }
    addEventListener('si-brief', e => brief(e.detail));
    form.addEventListener('input', e => e.target.removeAttribute('aria-invalid'));
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const wrong = [...form.elements].filter(f => f.willValidate && !f.checkValidity());
      if (wrong.length) {
        wrong.forEach(f => f.setAttribute('aria-invalid', 'true'));
        wrong[0].focus();
        return say('Please fill in your name, a valid email, a message, and the consent box.', true);
      }
      const data = Object.fromEntries(new FormData(form));
      if (data.website) return say('Thank you. Your message has been sent.');
      button.disabled = true;
      say('Sending…');
      try {
        const { projectId, host = 'https://firestore.googleapis.com' } = await (await fetch('/skillinventions-website/site-config.json')).json();
        if (!projectId) throw new Error('No Firebase project set');
        const base = `projects/${projectId}/databases/(default)/documents`;
        const fields = {};
        for (const k of ['name', 'email', 'company', 'phone', 'topic', 'message']) fields[k] = { stringValue: data[k].trim() };
        const id = [...crypto.getRandomValues(new Uint8Array(15))].map(b => b.toString(36).padStart(2, '0')).join('');
        const res = await fetch(`${host}/v1/${base}:commit`, { method: 'POST', body: JSON.stringify({ writes: [{
          update: { name: `${base}/inquiries/${id}`, fields },
          updateTransforms: [{ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' }],
          currentDocument: { exists: false },
        }] }) });
        if (!res.ok) throw new Error(await res.text());
        form.reset();
        try { sessionStorage.removeItem('si-brief'); } catch { /* storage is off */ }
        say('Thank you. Your message has been sent, and we will reply by email.');
      } catch (err) {
        console.error(err);
        say(`Your message was not sent. Please email us at ${mail} instead.`, true);
      }
      button.disabled = false;
    });
  }
}
