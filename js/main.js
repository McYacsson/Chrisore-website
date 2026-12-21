/* ==========================================================================
   Chrisore Microfinance Bank - shared behaviour
   Builds the header, footer and reusable visuals, and wires up the sliders,
   tabs, calculators, FAQ search and the application form.
   Settings and product copy live in js/config.js
   ========================================================================== */
(function () {
  'use strict';
  const C = window.Chrisore;
  const T = C.terms;
  T.minFixed = T.minFixed || 50000;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const naira = n => '₦' + Math.round(n).toLocaleString('en-NG');
  const isPlaceholder = v => /^\[.*\]$/.test(v);
  const fill = s => s.replace(/\{(\w+)\}/g, (_, k) => (T[k] != null ? naira(T[k]) : '{' + k + '}'));

  /* ---------- icons ---------- */
  const P = {
    wallet: 'M4 7h15a1 1 0 0 1 1 1v11H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12M16 13h.01',
    grow: 'M4 19h16M4 15l5-5 4 3 7-8M15 5h5v5',
    shop: 'M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-5h4v5',
    send: 'M21 3L10 14M21 3l-7 18-4-7-7-4z',
    phone: 'M7 3h10v18H7zM11 18h2',
    bill: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
    lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
    bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6',
    pin: 'M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    check: 'M5 12.5l4.5 4.5L19 7',
    shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5',
    card: 'M3 6h18v12H3zM3 10h18M6 15h4',
    pos: 'M7 3h10v18H7zM9 6h6v4H9zM9 13h2M13 13h2M9 16h2M13 16h2',
    mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
    arrow: 'M5 12h14M13 6l6 6-6 6',
    menu: 'M4 7h16M4 12h16M4 17h16',
    close: 'M6 6l12 12M18 6L6 18',
    chev: 'M6 9l6 6 6-6',
    up: 'M6 15l6-6 6 6',
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
    coins: 'M12 8c4.4 0 8-1.1 8-2.5S16.4 3 12 3 4 4.1 4 5.5 7.6 8 12 8zM4 5.5v4C4 10.9 7.6 12 12 12s8-1.1 8-2.5v-4M4 9.5v4c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-4M4 13.5v4c0 1.4 3.6 3.5 8 3.5s8-2.1 8-3.5v-4',
    building: 'M4 21V8l8-5 8 5v13M9 21v-6h6v6M3 21h18',
    home: 'M4 11l8-7 8 7v9H4zM10 20v-5h4v5',
    eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    file: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7',
    alert: 'M12 3l10 18H2zM12 10v5M12 18h.01',
    bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',
    headset: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3zM20 19c0 1.5-2 2-5 2',
    bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z',
    tv: 'M3 5h18v12H3zM8 21h8M12 17v4',
    wifi: 'M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01',
    book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21h15'
  };
  const ic = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n] || ''}"/></svg>`;
  const logo = `<a class="logo" href="index.html" aria-label="${C.name} home"><img src="assets/logo.svg" alt="" width="36" height="36"><span>Chrisore<small>Microfinance Bank</small></span></a>`;

  /* ---------- header + footer ---------- */
  const page = document.body.dataset.page || '';
  const NAV = [
    { id: 'personal', label: 'Personal', href: 'personal.html', groups: [
      { h: 'Accounts', items: [['wallet', 'Savings account', 'personal.html#savings'], ['card', 'Current account', 'personal.html#current'], ['grow', 'Target savings', 'personal.html#target'], ['lock', 'Fixed deposit', 'personal.html#fixed']] },
      { h: 'Borrow', items: [['coins', 'Personal loan', 'personal.html#loan'], ['bill', 'Loan calculator', 'calculators.html#loan'], ['check', 'Check eligibility', 'calculators.html#eligibility']] } ] },
    { id: 'business', label: 'Business', href: 'business.html', groups: [
      { h: 'Run your business', items: [['shop', 'Business current account', 'business.html#bcurrent'], ['wallet', 'Business savings', 'business.html#bsavings'], ['pos', 'POS terminal', 'business.html#pos']] },
      { h: 'Grow', items: [['coins', 'Business loan', 'business.html#bloan'], ['lock', 'Fixed deposit', 'business.html#bfixed']] } ] },
    { id: 'digital', label: 'Digital banking', href: 'digital.html' },
    { id: 'calculators', label: 'Calculators', href: 'calculators.html' },
    { id: 'help', label: 'Help', href: 'help.html', one: true, groups: [
      { h: '', items: [['headset', 'Contact us', 'help.html'], ['search', 'FAQs', 'help.html#faq'], ['alert', 'Complaints', 'help.html#complaints'], ['shield', 'Security centre', 'security.html']] } ] },
    { id: 'about', label: 'About', href: 'about.html' }
  ];
  const navHtml = NAV.map(n => {
    const act = page === n.id ? ' active' : '';
    if (!n.groups) return `<li class="${act}"><a href="${n.href}">${n.label}</a></li>`;
    const mega = n.groups.map(g => `<div>${g.h ? `<h4>${g.h}</h4>` : ''}${g.items.map(i => `<a href="${i[2]}">${ic(i[0])}${i[1]}</a>`).join('')}</div>`).join('');
    return `<li class="has-mega${act}"><button type="button" aria-expanded="false">${n.label}${ic('chev')}</button><div class="mega${n.one ? ' one' : ''}">${mega}</div></li>`;
  }).join('');

  const hdr = $('[data-header]');
  if (hdr) {
    hdr.outerHTML = `
    <a class="skip" href="#main">Skip to content</a>
    <div class="topbar"><div class="container">
      <span class="lic">${ic('shield')}Licensed by the Central Bank of Nigeria as a microfinance bank</span>
      <nav aria-label="Utility"><a href="help.html">Help</a><a href="security.html">Security centre</a><a href="help.html#branches">Find a branch</a></nav>
    </div></div>
    <header class="site-header"><div class="container">
      ${logo}
      <ul class="nav" id="nav">${navHtml}</ul>
      <div class="head-cta"><a class="btn btn-line btn-sm" href="digital.html#internet">Internet banking</a><a class="btn btn-primary btn-sm" href="apply.html">Apply now</a></div>
      <button class="burger" type="button" aria-label="Open menu" aria-controls="nav" aria-expanded="false">${ic('menu')}</button>
    </div></header>`;
  }
  const ftr = $('[data-footer]');
  if (ftr) {
    const tel = isPlaceholder(C.phone) ? C.phone : `<a href="tel:${C.phone.replace(/\s/g, '')}">${C.phone}</a>`;
    ftr.outerHTML = `
    <footer class="site-footer"><div class="container">
      <div class="foot-grid">
        <div>${logo}<p>Savings, loans and everyday banking for individuals and small businesses.</p>
          <div class="social" aria-label="Social media"><a href="${C.social.facebook}" aria-label="Facebook">f</a><a href="${C.social.instagram}" aria-label="Instagram">ig</a><a href="${C.social.x}" aria-label="X">x</a><a href="${C.social.linkedin}" aria-label="LinkedIn">in</a></div></div>
        <div><h4>Banking</h4><ul><li><a href="personal.html">Personal</a></li><li><a href="business.html">Business</a></li><li><a href="digital.html">Digital banking</a></li><li><a href="apply.html">Open an account</a></li></ul></div>
        <div><h4>Company</h4><ul><li><a href="about.html">About Chrisore</a></li><li><a href="calculators.html">Calculators</a></li><li><a href="help.html">Help and FAQs</a></li><li><a href="security.html">Security centre</a></li><li><a href="privacy.html">Privacy policy</a></li></ul></div>
        <div><h4>Contact</h4><ul class="foot-contact">
          <li>${ic('phone')}<span>${tel}</span></li>
          <li>${ic('mail')}<span>${C.email}</span></li>
          <li>${ic('pin')}<span>${C.address}</span></li>
          <li>${ic('clock')}<span>${C.hours}</span></li></ul></div>
      </div>
      <div class="legal"><p>${C.name} is licensed by the Central Bank of Nigeria. Licence: ${C.licence}. RC: ${C.rc}. Chrisore will never ask for your PIN, OTP or password.</p><p>&copy; ${new Date().getFullYear()} ${C.name}</p></div>
    </div></footer>
    <button class="to-top" type="button" aria-label="Back to top">${ic('up')}</button>`;
  }
  const burger = $('.burger');
  if (burger) burger.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open);
    burger.innerHTML = ic(open ? 'close' : 'menu');
  });
  $$('.has-mega>button').forEach(b => b.addEventListener('click', () => {
    const li = b.parentElement; const o = li.classList.toggle('open'); b.setAttribute('aria-expanded', o);
  }));
  const top = $('.to-top');
  if (top) { top.onclick = () => scrollTo({ top: 0, behavior: 'smooth' }); addEventListener('scroll', () => top.classList.toggle('show', scrollY > 700), { passive: true }); }

  /* ---------- config bindings ---------- */
  $$('[data-cfg]').forEach(el => { const v = C[el.dataset.cfg]; if (v != null) el.textContent = v; });
  $$('[data-cfg-tel]').forEach(el => { if (!isPlaceholder(C.phone)) el.href = 'tel:' + C.phone.replace(/\s/g, ''); });
  $$('[data-naira]').forEach(el => { el.textContent = naira(T[el.dataset.naira]); });

  /* ---------- reusable visuals ---------- */
  const phoneHtml = () => `
    <div class="phone" role="img" aria-label="Chrisore mobile app home screen with sample data"><div class="screen">
      <div class="p-top"><div class="p-row"><div><small>Good afternoon</small><br><b>Amaka</b></div>${ic('bell')}</div>
        <div style="margin-top:14px"><small>Available balance</small></div>
        <div class="p-bal"><span class="bal">₦485,250.00</span><button type="button" aria-label="Show or hide balance" class="eye">${ic('eye')}</button></div>
        <div class="p-btns"><span>+ Add money</span><span>Statement</span></div></div>
      <div class="p-grid"><div><i>${ic('send')}</i>Send</div><div><i>${ic('bill')}</i>Bills</div><div><i>${ic('phone')}</i>Airtime</div><div><i>${ic('grow')}</i>Save</div></div>
      <div class="p-list"><h5>Recent activity</h5>
        <div class="p-tx"><div>Shop sales<span>Today, 11:42</span></div><b class="in">+₦62,000</b></div>
        <div class="p-tx"><div>Electricity token<span>Today, 09:15</span></div><b>−₦10,000</b></div>
        <div class="p-tx"><div>Target savings<span>Yesterday</span></div><b>−₦15,000</b></div>
        <div class="p-tx"><div>Transfer received<span>Mon, 15:03</span></div><b class="in">+₦25,000</b></div></div>
      <div class="p-tab"><div class="on">${ic('home')}Home</div><div>${ic('send')}Send</div><div>${ic('bill')}Bills</div><div>${ic('card')}Cards</div><div>${ic('user')}Profile</div></div>
    </div></div>`;
  const cardHtml = () => `
    <div class="bankcard" role="img" aria-label="Chrisore debit card"><div class="row"><span class="brand"><img src="assets/logo.svg" alt="">Chrisore</span>${ic('wifi')}</div>
      <div class="chip"></div><div class="num">•••• •••• •••• 2048</div>
      <div class="row"><div><small>CARD HOLDER</small>YOUR NAME</div><div><small>EXPIRES</small>12/29</div><b style="font:800 .9rem var(--head)">DEBIT</b></div></div>`;
  const posHtml = () => `
    <div class="pos" role="img" aria-label="Chrisore POS terminal"><div class="pos-body"><div class="pos-screen"><small>Payment</small><b>₦12,500.00</b><span class="pos-ok">${ic('check')}Approved</span></div>
      <div class="keys">${'<span></span>'.repeat(12)}</div></div>
      <div class="slip">Chrisore MFB<br>-----------<br>SALE &nbsp;₦12,500.00<br>APPROVED<br>SAMPLE RECEIPT</div></div>`;
  $$('[data-phone]').forEach(e => e.innerHTML = phoneHtml());
  $$('[data-card]').forEach(e => e.innerHTML = cardHtml());
  $$('[data-pos]').forEach(e => e.innerHTML = posHtml());
  $$('.eye').forEach(b => b.addEventListener('click', () => {
    const bal = b.closest('.p-bal').querySelector('.bal'); const hidden = bal.dataset.h === '1';
    bal.dataset.h = hidden ? '0' : '1'; bal.textContent = hidden ? '₦485,250.00' : '₦ ••••••••';
  }));

  /* ---------- product renderers ---------- */
  $$('[data-products]').forEach(root => {
    const set = root.dataset.products;
    root.innerHTML = C.products[set].map(p => `
      <article class="card hover reveal"><div class="ico">${ic(p.icon)}</div><h3>${p.name}</h3><p>${p.short}</p>
        <a class="link" href="${set}.html#${p.id}">Learn more ${ic('arrow')}</a></article>`).join('');
  });
  $$('[data-detail]').forEach(root => {
    const set = root.dataset.detail;
    const art = { savings: [T.savingsRate, 'a year interest (illustrative)'], current: ['Unlimited', 'transactions'], target: [T.targetSavingsRate, 'a year interest (illustrative)'], fixed: ['30 to 365', 'day terms'], loan: [T.maxPersonalLoan, 'maximum loan (illustrative)'],
      bcurrent: [T.minBusinessCurrent, 'to open'], bsavings: [T.savingsRate, 'a year interest (illustrative)'], bloan: [T.maxBusinessLoan, 'maximum loan (illustrative)'], bfixed: ['30 to 365', 'day terms'], pos: ['Next day', 'settlement (illustrative)'] };
    root.innerHTML = C.products[set].map(p => {
      const a = art[p.id] || ['', '']; const big = typeof a[0] === 'number' ? (a[0] < 1 ? (a[0] * 100).toFixed(0) + '%' : naira(a[0])) : a[0];
      const apply = (p.id.includes('loan')) ? 'loan' : p.id.replace(/^b/, '');
      return `<div class="feature-row reveal" id="${p.id}">
        <div class="feature-copy"><span class="eyebrow">${set === 'personal' ? 'Personal' : 'Business'}</span><h2>${p.name}</h2><p class="muted">${p.short}</p>
          <ul class="ticks">${p.features.map(f => `<li>${ic('check')}${fill(f)}</li>`).join('')}</ul>
          <div class="needs"><h4>What you need</h4><ul>${p.needs.map(n => `<li>${ic('file')}${fill(n)}</li>`).join('')}</ul></div>
          <div class="actions"><a class="btn btn-primary" href="apply.html?product=${p.id}">Apply now</a>${p.id.includes('loan') ? '<a class="btn btn-line" href="calculators.html#loan">Estimate repayment</a>' : ''}</div></div>
        <div class="feature-art"><div class="big"><div class="ic">${ic(p.icon)}</div><b>${big}</b><span>${a[1]}</span></div></div></div>`;
    }).join('');
  });
  $$('[data-testimonials]').forEach(root => {
    const list = C.testimonials;
    root.innerHTML = `<div class="slides">${list.map((t, i) => `<figure class="slide card quote${i ? '' : ' active'}" style="margin:0">
      <p>“${t.quote}”</p><div class="who"><div class="avatar">${t.name[0]}</div><div><b>${t.name}</b><small>${t.role}</small></div>${t.sample ? '<span class="sample-pill">Sample</span>' : ''}</div></figure>`).join('')}</div>
      <div class="dots">${list.map((_, i) => `<button type="button" aria-label="Show story ${i + 1}" ${i ? '' : 'aria-current="true"'}></button>`).join('')}</div>`;
    const slides = $$('.slide', root), dots = $$('.dots button', root); let i = 0;
    const show = n => { i = n; slides.forEach((s, k) => s.classList.toggle('active', k === n)); dots.forEach((d, k) => d.setAttribute('aria-current', k === n)); };
    dots.forEach((d, k) => d.onclick = () => show(k));
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches) setInterval(() => show((i + 1) % slides.length), 7000);
  });

  /* ---------- hero slider ---------- */
  const hero = $('[data-hero]');
  if (hero) {
    const S = {
      personal: [
        { tag: 'Personal savings', fig: naira(T.minSavings), small: 'to open', h: 'Start saving with Chrisore', p: 'Open a savings account, get a debit card and watch your money grow with interest.', a: ['Open account', 'apply.html?product=savings'], b: ['See savings', 'personal.html#savings'] },
        { tag: 'Fixed deposit', fig: Math.round(T.fixedRates[2].rate * 100) + '%', small: 'a year, illustrative', h: 'Lock it in. Earn more.', p: 'Choose a term from 30 to 365 days and know your return on the day you invest.', a: ['Fix my money', 'apply.html?product=fixed'], b: ['Compare terms', 'calculators.html#fixed'] },
        { tag: 'Personal loan', fig: naira(T.maxPersonalLoan), small: 'up to', h: 'Cover it now, repay monthly', p: 'Clear, reducing-balance repayments with no surprises. Check what you can borrow first.', a: ['Get this loan', 'apply.html?product=loan'], b: ['Check eligibility', 'calculators.html#eligibility'] }
      ],
      business: [
        { tag: 'Business current account', fig: naira(T.minBusinessCurrent), small: 'to open', h: 'One account for daily trade', p: 'Collect payments, pay suppliers and give your team access with internet banking.', a: ['Open account', 'apply.html?product=bcurrent'], b: ['See business', 'business.html#bcurrent'] },
        { tag: 'Business loan', fig: naira(T.maxBusinessLoan), small: 'up to', h: 'Working capital that moves with your sales', p: 'Restock, hire or buy equipment. A relationship officer visits and understands your business.', a: ['Get this loan', 'apply.html?product=bloan'], b: ['Estimate repayment', 'calculators.html#loan'] },
        { tag: 'POS terminal', fig: 'Next day', small: 'settlement, illustrative', h: 'Get paid by card, right at the counter', p: 'Accept cards and transfers in your shop and see every sale in your Chrisore account.', a: ['Get a terminal', 'apply.html?product=pos'], b: ['How it works', 'business.html#pos'] }
      ]
    };
    const wrap = $('.slides', hero), count = $('[data-count]', hero), bar = $('.progress', hero);
    let mode = 'personal', idx = 0, timer;
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
    function render() {
      wrap.innerHTML = S[mode].map((s, i) => `<div class="slide${i === idx ? ' active' : ''}" aria-hidden="${i !== idx}">
        <span class="tag glass">${s.tag}</span><div class="figure">${s.fig}<small>${s.small}</small></div>
        <h1>${s.h}</h1><p>${s.p}</p><div class="actions"><a class="btn btn-primary" href="${s.a[1]}">${s.a[0]}</a><a class="btn btn-glass" href="${s.b[1]}">${s.b[0]}</a></div></div>`).join('');
      count.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(S[mode].length).padStart(2, '0');
      bar.classList.remove('run'); void bar.offsetWidth; if (!reduce) bar.classList.add('run');
    }
    const go = n => { idx = (n + S[mode].length) % S[mode].length; render(); auto(); };
    const auto = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => go(idx + 1), 6000); };
    $('[data-prev]', hero).onclick = () => go(idx - 1);
    $('[data-next]', hero).onclick = () => go(idx + 1);
    $$('.switch button', hero).forEach(b => b.onclick = () => {
      mode = b.dataset.mode; idx = 0; $$('.switch button', hero).forEach(x => x.setAttribute('aria-selected', x === b)); render(); auto();
    });
    render(); auto();
  }

  /* ---------- tabs ---------- */
  $$('[data-tabs]').forEach(root => {
    const btns = $$('[role=tab]', root), panels = $$('.panel', root);
    btns.forEach((b, i) => b.addEventListener('click', () => {
      btns.forEach((x, k) => x.setAttribute('aria-selected', k === i)); panels.forEach((p, k) => p.hidden = k !== i);
    }));
  });

  /* ---------- waves canvas ---------- */
  $$('canvas[data-waves]').forEach(cv => {
    const x = cv.getContext('2d'); const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const size = () => { cv.width = cv.offsetWidth; cv.height = cv.offsetHeight; if (still) draw(0); };
    function draw(t) {
      const w = cv.width, h = cv.height; x.clearRect(0, 0, w, h);
      for (let i = 0; i < 9; i++) {
        x.beginPath();
        for (let p = 0; p <= w + 20; p += 20) { const y = h * (.45 + i * .055) + Math.sin(p / 190 + t / 2200 + i * .5) * 34 + Math.sin(p / 77 - t / 3100 + i) * 9; p ? x.lineTo(p, y) : x.moveTo(p, y); }
        x.strokeStyle = `rgba(${i % 2 ? '58,155,255' : '47,224,204'},${.07 + i * .016})`; x.lineWidth = 1.2; x.stroke();
      }
      if (!still) requestAnimationFrame(draw);
    }
    addEventListener('resize', size); size(); if (!still) requestAnimationFrame(draw);
  });

  /* ---------- scroll reveal + counters ---------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; const el = e.target; io.unobserve(el);
      if (el.classList.contains('reveal')) { el.classList.add('go'); el.addEventListener('animationend', () => el.classList.remove('go'), { once: true }); }
      if (el.dataset.count) count(el);
    }), { threshold: .15 });
    $$('.reveal').forEach(el => { if (el.getBoundingClientRect().top > innerHeight) io.observe(el); });
    $$('[data-count]').filter(e => e.dataset.to).forEach(el => io.observe(el));
  }
  function count(el) {
    const to = +el.dataset.to, suf = el.dataset.suffix || '', pre = el.dataset.prefix || '', t0 = performance.now();
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { el.textContent = pre + to.toLocaleString() + suf; return; }
    (function step(t) { const k = Math.min(1, (t - t0) / 1400); el.textContent = pre + Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString() + suf; if (k < 1) requestAnimationFrame(step); })(t0);
  }
  $$('[data-count][data-to]').forEach(el => { el.textContent = (el.dataset.prefix || '') + (+el.dataset.to).toLocaleString() + (el.dataset.suffix || ''); });

  /* ---------- calculators ---------- */
  const bind = (root, f, fn) => { $$('[data-f]', root).forEach(i => i.addEventListener('input', fn)); fn(); };
  const val = (root, k) => { const e = $(`[data-f=${k}]`, root); return e ? +e.value : 0; };
  const out = (root, k, v) => { const e = $(`[data-o=${k}]`, root); if (e) e.textContent = v; };
  const setRange = (root, k, min, max, step, v) => { const e = $(`[data-f=${k}]`, root); if (e) { e.min = min; e.max = max; e.step = step; e.value = v; } };
  const pmt = (a, r, n) => r === 0 ? a / n : a * r / (1 - Math.pow(1 + r, -n));

  $$('[data-calc=loan]').forEach(root => {
    const type = $('[data-f=type]', root);
    function sync(reset) {
      const biz = type && type.value === 'business'; const max = biz ? T.maxBusinessLoan : T.maxPersonalLoan;
      setRange(root, 'amt', 50000, max, 50000, reset ? Math.min(max, biz ? 1000000 : 300000) : Math.min(val(root, 'amt'), max));
      setRange(root, 'term', 1, biz ? 18 : 12, 1, reset ? 6 : Math.min(val(root, 'term'), biz ? 18 : 12));
    }
    function calc() {
      const biz = type && type.value === 'business'; const r = biz ? T.businessLoanRateMonthly : T.personalLoanRateMonthly;
      const A = val(root, 'amt'), n = val(root, 'term'), m = pmt(A, r, n), fee = A * T.loanAdminFee;
      out(root, 'amt', naira(A)); out(root, 'term', n + (n > 1 ? ' months' : ' month'));
      out(root, 'pmt', naira(m)); out(root, 'int', naira(m * n - A)); out(root, 'fee', naira(fee)); out(root, 'tot', naira(m * n + fee));
      out(root, 'rate', (r * 100).toFixed(1) + '% a month');
      const ch = $('[data-chart]', root);
      if (ch) { let bal = A, bars = ''; for (let k = 0; k < n; k++) { bars += `<i style="height:${Math.max(3, bal / A * 100)}%" title="Month ${k + 1}"></i>`; bal = bal * (1 + r) - m; } ch.innerHTML = bars; }
      const tb = $('[data-sched]');
      if (tb) { let bal = A, rows = ''; for (let k = 1; k <= n; k++) { const i = bal * r, p = m - i; bal -= p; rows += `<tr><td>${k}</td><td class="num">${naira(p)}</td><td class="num">${naira(i)}</td><td class="num">${naira(m)}</td><td class="num">${naira(Math.max(0, bal))}</td></tr>`; } tb.innerHTML = rows; }
    }
    if (type) type.addEventListener('change', () => { sync(true); calc(); });
    sync(true); bind(root, 'f', calc);
  });

  $$('[data-calc=save]').forEach(root => {
    const type = $('[data-f=type]', root);
    function sync() { const t = type.value === 'target'; setRange(root, 'amt', 5000, 500000, 5000, val(root, 'amt') || 25000); setRange(root, 'term', 3, 36, 1, val(root, 'term') || 12); }
    function calc() {
      const r = (type.value === 'target' ? T.targetSavingsRate : T.savingsRate) / 12, A = val(root, 'amt'), n = val(root, 'term');
      const fv = A * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
      out(root, 'amt', naira(A)); out(root, 'term', n + ' months'); out(root, 'fv', naira(fv)); out(root, 'dep', naira(A * n)); out(root, 'earn', naira(fv - A * n));
      out(root, 'rate', ((type.value === 'target' ? T.targetSavingsRate : T.savingsRate) * 100).toFixed(1) + '% a year');
    }
    type.addEventListener('change', calc); sync(); bind(root, 'f', calc);
  });

  $$('[data-calc=fixed]').forEach(root => {
    setRange(root, 'amt', T.minFixed, 20000000, 50000, 1000000); setRange(root, 'term', 30, 365, 1, 180);
    bind(root, 'f', () => {
      const A = val(root, 'amt'), d = val(root, 'term'); const tier = T.fixedRates.find(x => d >= x.from && d <= x.to) || T.fixedRates[T.fixedRates.length - 1];
      const interest = A * tier.rate * d / 365;
      out(root, 'amt', naira(A)); out(root, 'term', d + ' days'); out(root, 'rate', (tier.rate * 100).toFixed(1) + '% a year'); out(root, 'int', naira(interest)); out(root, 'mat', naira(A + interest));
    });
  });

  $$('[data-calc=eligibility]').forEach(root => {
    setRange(root, 'inc', 30000, 2000000, 10000, 200000); setRange(root, 'obl', 0, 1000000, 5000, 20000); setRange(root, 'term', 1, 12, 1, 6);
    bind(root, 'f', () => {
      const inc = val(root, 'inc'), obl = val(root, 'obl'), n = val(root, 'term'), r = T.personalLoanRateMonthly;
      const room = Math.max(0, inc * T.maxRepaymentShare - obl);
      const max = Math.min(T.maxPersonalLoan, Math.floor(room * (1 - Math.pow(1 + r, -n)) / r / 1000) * 1000);
      out(root, 'inc', naira(inc)); out(root, 'obl', naira(obl)); out(root, 'term', n + (n > 1 ? ' months' : ' month'));
      out(root, 'room', naira(room)); out(root, 'max', max > 0 ? naira(max) : 'Not yet');
      out(root, 'msg', max > 0 ? `Based on what you told us, you could be considered for up to ${naira(max)} over ${n} month${n > 1 ? 's' : ''}. A Chrisore officer confirms this after checking your documents.` : 'Your existing repayments use most of your income. Try a longer term or a smaller commitment, or speak to a Chrisore officer.');
    });
  });
  $$('[data-calc-tabs]').forEach(root => {
    const btns = $$('[role=tab]', root), panels = $$('[data-calc]', root.parentElement);
    const open = id => { btns.forEach(b => b.setAttribute('aria-selected', b.dataset.target === id)); panels.forEach(p => p.hidden = p.dataset.calc !== id); };
    btns.forEach(b => b.onclick = () => { open(b.dataset.target); history.replaceState(null, '', '#' + b.dataset.target); });
    const h = location.hash.slice(1); open(btns.some(b => b.dataset.target === h) ? h : btns[0].dataset.target);
    addEventListener('hashchange', () => { const k = location.hash.slice(1); if (btns.some(b => b.dataset.target === k)) open(k); });
  });

  /* ---------- FAQ filter ---------- */
  const faq = $('[data-faq]');
  if (faq) {
    const items = $$('details', faq), q = $('[data-faq-search]'), chips = $$('[data-cat]');
    let cat = 'all';
    const run = () => {
      const s = q.value.trim().toLowerCase(); let n = 0;
      items.forEach(d => { const ok = (cat === 'all' || d.dataset.cat === cat) && (!s || d.textContent.toLowerCase().includes(s)); d.hidden = !ok; if (ok) n++; });
      $('[data-faq-empty]').hidden = n > 0;
    };
    q.addEventListener('input', run);
    chips.forEach(c => c.addEventListener('click', () => { cat = c.dataset.cat; chips.forEach(x => x.setAttribute('aria-pressed', x === c)); run(); }));
  }

  /* ---------- forms ---------- */
  const validators = {
    phone: v => /^(\+?234|0)?[789][01]\d{8}$/.test(v.replace(/[\s-]/g, '')) || 'Enter a valid Nigerian phone number.',
    email: v => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address.'
  };
  function check(field) {
    const input = $('input,select,textarea', field); if (!input) return true;
    const err = $('.err', field); let msg = '';
    if (input.required && !input.value.trim()) msg = 'This field is required.';
    else if (input.dataset.v && validators[input.dataset.v]) { const r = validators[input.dataset.v](input.value); if (r !== true) msg = r; }
    input.classList.toggle('bad', !!msg); input.setAttribute('aria-invalid', !!msg); if (err) err.textContent = msg; return !msg;
  }
  $$('.field').forEach(f => { const i = $('input,select,textarea', f); if (i) i.addEventListener('blur', () => check(f)); });

  const contact = $('#contact-form');
  if (contact) contact.addEventListener('submit', e => {
    e.preventDefault();
    if (!$$('.field', contact).map(check).every(Boolean)) return;
    /* Connect your backend here, for example fetch('/api/contact', { method:'POST', body:new FormData(contact) }) */
    contact.innerHTML = `<div class="success"><div class="ico">${ic('check')}</div><h3>Message ready to send</h3><p class="muted">This form is not connected to a server yet. Connect it in js/main.js before launch.</p></div>`;
  });

  const apply = $('#apply-form');
  if (apply) {
    const steps = $$('[data-step]', apply), marks = $$('.stepper li'); let cur = 0;
    const pre = new URLSearchParams(location.search).get('product');
    if (pre) { const r = $(`input[name=product][value="${pre}"]`); if (r) r.checked = true; }
    const show = n => {
      cur = n; steps.forEach((s, i) => s.hidden = i !== n);
      marks.forEach((m, i) => { m.classList.toggle('on', i === n); m.classList.toggle('done', i < n); });
      $('[data-back]').style.visibility = n === 0 ? 'hidden' : 'visible';
      $('[data-next]').textContent = n === steps.length - 1 ? 'Submit application' : 'Continue';
      if (n === steps.length - 1) summary();
      scrollTo({ top: apply.offsetTop - 140, behavior: 'smooth' });
    };
    const label = v => ({ savings: 'Savings account', current: 'Current account', target: 'Target savings', fixed: 'Fixed deposit', loan: 'Personal loan', bcurrent: 'Business current account', bsavings: 'Business savings', bloan: 'Business loan', bfixed: 'Business fixed deposit', pos: 'POS terminal' }[v] || v);
    function summary() {
      const g = k => { const e = apply.elements[k]; return e ? e.value : ''; };
      const rows = [['Product', label(g('product'))], ['Name', g('name')], ['Phone', g('phone')], ['Email', g('email') || 'Not given'], ['Location', g('state')], ['Occupation', g('work')], ['Preferred branch', g('branch')]];
      $('[data-summary]').innerHTML = rows.map(r => `<div><span>${r[0]}</span><b>${r[1] || 'Not given'}</b></div>`).join('');
    }
    $('[data-back]').onclick = () => show(Math.max(0, cur - 1));
    apply.addEventListener('submit', e => {
      e.preventDefault();
      const fields = $$('.field', steps[cur]); if (!fields.map(check).every(Boolean)) { const b = $('.bad', steps[cur]); if (b) b.focus(); return; }
      if (cur < steps.length - 1) return show(cur + 1);
      if (!$('#agree').checked) { $('[data-agree-err]').textContent = 'Please confirm to continue.'; return; }
      /* Connect your backend here, for example fetch('/api/applications', { method:'POST', body:new FormData(apply) }) */
      const ref = 'BRZ-' + new Date().getFullYear() + '-' + Math.random().toString(36).slice(2, 8).toUpperCase();
      apply.innerHTML = `<div class="success"><div class="ico">${ic('check')}</div><h2>Application captured</h2>
        <p class="muted" style="margin-top:10px">This demo form does not send data anywhere yet. Once it is connected, a Chrisore officer will call you to confirm your documents.</p>
        <span class="ref">${ref}</span><div class="actions" style="justify-content:center;margin-top:28px"><a class="btn btn-primary" href="index.html">Back to home</a></div></div>`;
      $('.stepper').hidden = true; scrollTo({ top: 0, behavior: 'smooth' });
    });
    show(0);
  }
})();
