(() => {
  'use strict';
  const C = window.SITE_CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const chips = a => a.map(t => `<span class="chip">${esc(t)}</span>`).join('');

  /* ---------- theme ---------- */
  const root = document.documentElement, tbtn = $('#themeToggle');
  const setTheme = (t, save) => {
    root.setAttribute('data-bs-theme', t);
    tbtn.setAttribute('aria-pressed', String(t === 'dark'));
    tbtn.innerHTML = t === 'dark' ? '<i class="bi bi-moon-stars" aria-hidden="true"></i><span>Dark theme</span>' : '<i class="bi bi-sun" aria-hidden="true"></i><span>Light theme</span>';
    if (save) { try { localStorage.setItem('theme', t); } catch (e) {} }
  };
  let saved = null; try { saved = localStorage.getItem('theme'); } catch (e) {}
  setTheme(saved || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'), false);
  tbtn.addEventListener('click', () => setTheme(root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark', true));

  /* ---------- profile, hero, contact ---------- */
  if (C.photo) $('#avatar').innerHTML = `<img src="${esc(C.photo)}" alt="Portrait of ${esc(C.name)}" width="104" height="104">`;
  $('#heroLead').textContent = C.headline;
  $('#heroFacts').innerHTML = [['bi-clock-history', C.experienceYears + ' experience'], ['bi-geo-alt', C.location], ['bi-laptop', C.workPreference]]
    .map(([i, t]) => `<li><i class="bi ${i}" aria-hidden="true"></i>${esc(t)}</li>`).join('');
  $('#heroActions').innerHTML = `
    <a class="btn-x primary" href="${esc(C.resumeUrl)}" download><i class="bi bi-download" aria-hidden="true"></i>Download resume</a>
    <a class="btn-x" href="${esc(C.whatsapp)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i>WhatsApp</a>
    <a class="btn-x" href="#contact"><i class="bi bi-envelope" aria-hidden="true"></i>Contact me</a>`;
  $('#aboutText').innerHTML = C.about.map(p => `<p>${esc(p)}</p>`).join('');
  $('#contactLead').textContent = `I am open to ${C.workPreference.toLowerCase()}. Send a message and I will get back to you.`;
  $('#contactList').innerHTML = `
    <li><i class="bi bi-envelope" aria-hidden="true"></i><div><b>Email</b><a href="mailto:${esc(C.email)}">${esc(C.email)}</a><button class="copy-btn" id="copyEmail" type="button">Copy email</button><span id="copyMsg" class="visually-hidden" role="status" aria-live="polite"></span></div></li>
    <li><i class="bi bi-telephone" aria-hidden="true"></i><div><b>Phone</b><a href="tel:${esc(C.phone.replace(/\s/g, ''))}">${esc(C.phone)}</a></div></li>
    <li><i class="bi bi-whatsapp" aria-hidden="true"></i><div><b>WhatsApp</b><a href="${esc(C.whatsapp)}" target="_blank" rel="noopener">Message on WhatsApp</a></div></li>
    <li><i class="bi bi-geo-alt" aria-hidden="true"></i><div><b>Location</b>${esc(C.location)}<br>${esc(C.workPreference)}</div></li>`;
  $('#year').textContent = new Date().getFullYear();

  const social = [['github', 'bi-github', 'GitHub'], ['linkedin', 'bi-linkedin', 'LinkedIn'], ['portfolio', 'bi-globe2', 'Portfolio']]
    .filter(([k]) => C.social[k]);
  if (social.length) {
    const box = $('#social'); box.hidden = false;
    box.innerHTML = social.map(([k, i, l]) => `<a href="${esc(C.social[k])}" target="_blank" rel="noopener" aria-label="${l}"><i class="bi ${i}" aria-hidden="true"></i></a>`).join('');
    try {
      const ld = $('#ld-person'), d = JSON.parse(ld.textContent);
      d.sameAs = social.map(([k]) => C.social[k]); ld.textContent = JSON.stringify(d);
    } catch (e) {}
  }

  /* ---------- sections ---------- */
  $('#skillsList').innerHTML = C.skills.map(s => `<div class="reveal"><h3><i class="bi ${s.icon}" aria-hidden="true"></i>${esc(s.group)}</h3><div class="chips">${chips(s.items)}</div></div>`).join('');
  $('#expList').innerHTML = C.experience.map(e => `<article class="tl-item reveal"><h3>${esc(e.role)}</h3><p class="tl-meta">${esc(e.company)} | ${esc(e.period)}</p><ul>${e.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></article>`).join('');
  $('#eduList').innerHTML = C.education.map(e => `<div class="edu-item reveal"><i class="bi ${e.icon}" aria-hidden="true"></i><div><h3>${esc(e.title)}</h3><p>${esc(e.place)}</p><p>${esc(e.period)}</p></div></div>`).join('');
  const feat = a => a.map(f => `<div class="feature reveal"><i class="bi ${f.icon}" aria-hidden="true"></i><div><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div></div>`).join('');
  $('#servList').innerHTML = feat(C.services);
  $('#whyList').innerHTML = feat(C.why);

  /* ---------- projects ---------- */
  const links = p => [p.liveUrl && ['bi-box-arrow-up-right', 'Live demo', p.liveUrl], p.githubUrl && ['bi-github', 'GitHub', p.githubUrl]]
    .filter(Boolean).map(([i, l, u]) => `<a class="btn-x sm" href="${esc(u)}" target="_blank" rel="noopener"><i class="bi ${i}" aria-hidden="true"></i>${l}</a>`).join('');
  $('#projGrid').innerHTML = C.projects.map(p => `
    <div class="col-md-6 proj-col">
      <article class="proj">
        <img data-pid="${esc(p.id)}" class="thumb ${p.fit === 'contain' ? 'contain' : ''}" style="background:${esc(p.bg || '#0d1a2b')}" src="${esc(p.image)}" alt="${esc(p.alt)}" width="640" height="400" loading="lazy" referrerpolicy="no-referrer">
        <div class="proj-body">
          <h3>${esc(p.title)}</h3><p class="type">${esc(p.type)}</p><p class="sum">${esc(p.summary)}</p>
          ${p.tags.length ? `<div class="chips mb-2">${chips(p.tags)}</div>` : ''}
          <div class="proj-actions"><button class="btn-x sm primary" type="button" data-project="${esc(p.id)}">Case study</button>${links(p)}</div>
        </div>
      </article>
    </div>`).join('');

  const modal = new bootstrap.Modal($('#projModal'));
  $('#projGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-project]'); if (!b) return;
    const p = C.projects.find(x => x.id === b.dataset.project);
    $('#projModalTitle').textContent = p.title;
    $('#projModalBody').innerHTML = `<img data-pid="${esc(p.id)}" class="thumb ${p.fit === 'contain' ? 'contain' : ''}" style="background:${esc(p.bg || '#0d1a2b')}" src="${esc(p.image)}" alt="${esc(p.alt)}" width="640" height="400" referrerpolicy="no-referrer">
      <p class="fw-semibold" style="color:var(--accent)">${esc(p.type)}</p><p>${esc(p.overview)}</p>
      <h3>Focus areas</h3><ul>${p.focus.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
      ${p.tags.length ? `<h3>Technologies</h3><div class="chips">${chips(p.tags)}</div>` : ''}
      ${links(p) ? `<div class="d-flex gap-2 mt-4">${links(p)}</div>` : ''}`;
    modal.show();
  });

  /* thumbnail fallbacks: if an image fails to load, try the project's next verified image */
  document.addEventListener('error', e => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.dataset.pid) return;
    const p = C.projects.find(x => x.id === img.dataset.pid), chain = (p && p.fallbacks) || [], i = +img.dataset.step || 0;
    if (i >= chain.length) return;
    const f = chain[i]; img.dataset.step = i + 1;
    img.classList.toggle('contain', f.fit === 'contain'); img.style.background = f.bg || '#0d1a2b'; img.src = f.src;
  }, true);

  /* ---------- nav: active link, mobile close ---------- */
  const navLinks = $$('.nav-link-x'), secs = navLinks.map(a => $(a.getAttribute('href')));
  const toTop = $('#toTop');
  const onScroll = () => {
    let cur = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= 140) cur = i; });
    navLinks.forEach((a, i) => { a.classList.toggle('active', i === cur); i === cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
    toTop.hidden = window.scrollY < 600;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const side = $('#sidebar');
  navLinks.forEach(a => a.addEventListener('click', () => { const o = bootstrap.Offcanvas.getInstance(side); if (o) o.hide(); }));
  toTop.addEventListener('click', () => scrollTo({ top: 0 }));

  /* ---------- copy email ---------- */
  $('#copyEmail').addEventListener('click', async () => {
    const msg = $('#copyMsg'), btn = $('#copyEmail');
    try { await navigator.clipboard.writeText(C.email); }
    catch (e) { const t = document.createElement('textarea'); t.value = C.email; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (x) {} t.remove(); }
    btn.textContent = 'Copied'; msg.textContent = 'Email address copied';
    setTimeout(() => { btn.textContent = 'Copy email'; msg.textContent = ''; }, 2000);
  });

  /* ---------- contact form (mailto only) ---------- */
  const form = $('#contactForm'), status = $('#formStatus');
  form.addEventListener('submit', e => {
    e.preventDefault(); status.textContent = '';
    if (!form.checkValidity() || !$('#cName').value.trim() || $('#cMsg').value.trim().length < 10) {
      form.classList.add('was-validated'); const bad = $(':invalid', form); if (bad) bad.focus(); return;
    }
    const n = $('#cName').value.trim(), m = $('#cEmail').value.trim(), msg = $('#cMsg').value.trim();
    const body = `${msg}\n\nFrom: ${n}\nReply to: ${m}`;
    location.href = `mailto:${C.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + n)}&body=${encodeURIComponent(body)}`;
    status.textContent = 'Your email app should now open with this message ready. It has not been sent yet. Press send in your email app.';
  });

  /* ---------- scroll reveal ---------- */
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12 });
    $$('.reveal').forEach(el => io.observe(el));
  } else $$('.reveal').forEach(el => el.classList.add('in'));
})();
