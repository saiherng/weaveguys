{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const G = window.gsap, ST = window.ScrollTrigger; if (G && ST) G.registerPlugin(ST);
const esc = s => String(s).replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;');
const li = a => a.map(x => `<li>${esc(x)}</li>`).join('');

/* ---------- content ---------- */
$('#svc').innerHTML = SERVICES.map((s, i) => `<li class="${i ? '' : 'on'}"><button aria-expanded="${!i}" aria-controls="sx${i}"><span class="m">0${i + 1}</span><h3>${esc(s.t)}</h3>${Weave.swatch(i, 16, 8, 3)}</button><div class="x" id="sx${i}"><div><p>${esc(s.s)}</p><ul>${li(s.l)}</ul><a class="lk" href="#${s.id}">More about ${esc(s.short || s.t)}</a></div></div></li>`).join('');
$('#jump').innerHTML = SERVICES.map(s => `<a class="lk" href="#${s.id}">${esc(s.short || s.t)}</a>`).join('');
$('#svcfull').innerHTML = SERVICES.map((s, i) => `<section class="sd" id="${s.id}" data-pose="off"><div class="w sdg"><div class="side"><h2 class="d d3" data-split>${esc(s.t)}</h2><div class="art" data-mask>${Weave.swatch(i, 32, 22, 9)}</div><p class="m" style="margin-top:14px;max-width:44ch">${s.weave}. ${s.why}</p></div><div><p class="lead">${esc(s.o)}</p><div class="kv"><div><h3>Problems it solves</h3><ul>${li(s.p)}</ul></div><div><h3>What you receive</h3><ul>${li(s.d)}</ul></div><div><h3>Key features</h3><ul>${li(s.k)}</ul></div><div><h3>Often used for</h3><ul>${li(s.a)}</ul></div><div><h3>Includes</h3><ul>${li(s.l)}</ul></div><div><h3>Technologies</h3><p>${s.x.join(', ')}</p></div></div><a class="btn b" data-mag href="#contact" data-svc="${i}">${s.c}</a></div></div></section>`).join('');
const card = p => `<article><a class="pv" href="#${p.id}" data-view aria-label="View ${p.n}, a demo project" data-mask>${art(p.art).replace('xMidYMid', p.art === 'field' ? 'xMaxYMid' : 'xMinYMid')}</a><h3><a href="#${p.id}">${p.n}</a></h3><p class="mut">${p.s}</p><div class="row m"><span><span class="demo">Demo project</span>&ensp;${p.ind}</span><span>${esc(p.sv)}</span></div><p class="m" style="margin-top:8px">${p.tx.join(', ')}</p></article>`;
$('[data-projects]').innerHTML = PROJECTS.map(card).join('');
const crops = { halden: ['620 180 760 760', '0 260 900 560'], field: ['1180 480 420 520', '330 340 900 560'], north: ['720 170 560 640', '0 160 1000 620'], tide: ['40 590 560 380', '560 180 900 560'] };
$('#cases').innerHTML = PROJECTS.map((p, i) => { const n = PROJECTS[(i + 1) % PROJECTS.length]; return `<div class="cs" data-page="${p.id}" data-title="${p.n}, a demo project" hidden><section class="top sm" data-pose="caseTop"><div class="w"><p style="margin-bottom:22px"><span class="demo m">Demo project</span></p><h1 class="d d1" data-split>${p.n}</h1><p class="lead">${p.s}</p><dl class="facts"><div><dt class="m">Industry</dt><dd>${p.ind}</dd></div><div><dt class="m">Services</dt><dd>${esc(p.sv)}</dd></div><div><dt class="m">Technology</dt><dd>${p.tx.join(', ')}</dd></div><div><dt class="m">Client</dt><dd>None. Invented by the studio</dd></div></dl></div></section>
<div class="art" data-mask style="position:relative;z-index:3">${art(p.art, undefined, `Artwork showing the ${p.n} interface`)}</div>
<section data-pose="off"><div class="w"><div class="two"><div><h2 class="h">Objective</h2><p class="lead">${p.obj}</p></div><div><h2 class="h">Challenge</h2><p class="lead">${p.ch}</p></div></div><p class="say" data-words style="font-size:clamp(28px,3.9vw,68px);line-height:1.06;letter-spacing:-.035em;max-width:20em;margin:clamp(72px,9vw,150px) 0">${p.so}</p><div class="crops">${crops[p.art].map(v => `<div data-mask>${art(p.art, v)}</div>`).join('')}</div><div class="two" style="margin-top:72px"><div><h2 class="h">Outcome</h2><p class="mut">Not measured, because this project was never released. A client case study would report results here, with their source and dates.</p></div><div><h2 class="h">Something similar in mind?</h2><p><a class="lk" href="#contact">Start a project</a></p></div></div></div></section>
<section style="padding-top:0" data-pose="off"><div class="w"><p class="mut">Next project</p><a class="nx d" href="#${n.id}">${n.n}</a></div></section></div>`; }).join('');
$('#faqs').innerHTML = FAQ.map(([q, a]) => `<details name="faq"><summary>${q}</summary><p>${a}</p></details>`).join('');
$$('[data-email]').forEach(e => { if (SITE.email) { const a = document.createElement('a'); a.href = 'mailto:' + SITE.email; a.textContent = SITE.email; e.append(a); } else e.textContent = 'Address to be added'; });
$$('[data-social]').forEach(e => { const l = Object.entries(SITE.social).filter(x => x[1]); if (!l.length) { e.textContent = 'Social links to be added'; return; } l.forEach(([n, u]) => { const a = document.createElement('a'); a.href = u; a.textContent = n; a.style.marginRight = '16px'; e.append(a); }); });
$('#yr').textContent = new Date().getFullYear();

/* ---------- work filter ---------- */
{
  const cats = ['All', 'Website design', 'Development', 'E-commerce', 'Web applications'];
  $('#flt').innerHTML = cats.map((c, i) => `<button aria-pressed="${!i}">${c}</button>`).join('');
  const show = c => {
    const l = PROJECTS.filter(p => c === 'All' || p.cat.includes(c)), w = $('#allwork');
    w.innerHTML = l.map(card).join(''); w.classList.toggle('one', l.length === 1);
    $('#cnt').textContent = `${l.length} demo project${l.length === 1 ? '' : 's'}`;
    if (G && !calm && !w.closest('[hidden]')) { G.from(w.children, { clipPath: 'inset(0 0 100% 0)', duration: .9, stagger: .08, ease: 'power3.out', clearProps: 'clipPath' }); ST && ST.refresh(); }
  };
  $('#flt').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#flt button').forEach(x => x.setAttribute('aria-pressed', x === b)); show(b.textContent); });
  show('All');
}

/* ---------- sculpture poses: x,y in half-screens; a = shape ---------- */
const P = {
  hero: { x: .42, y: -.36, s: 1.08, rx: .3, ry: -.5, rz: .04, a: 0 }, intro: { x: .72, y: -.2, s: 1.05, rx: .9, ry: .75, rz: -1.05, a: 1 },
  cloth: { x: .74, y: -.02, s: 1.95, rx: 1.32, ry: .22, rz: -1.42, a: 1 }, low: { x: .82, y: .5, s: .62, rx: .3, ry: .5, rz: .2, a: 0, o: .5 },
  end: { x: .7, y: .1, s: 1.2, rx: .42, ry: -.7, rz: .1, a: 0 }, svcTop: { x: .8, y: .2, s: 1.5, rx: 1.1, ry: -.4, rz: -.85, a: 1 },
  workTop: { x: .5, y: .1, s: 1.15, rx: .2, ry: .6, rz: -.12, a: 0 }, ring: { x: .5, y: .08, s: 1.2, rx: -.45, ry: .55, rz: 0, a: 2 }, ringR: { x: .78, y: -.35, s: .8, rx: .7, ry: -.6, rz: 1.2, a: 2 },
  ringEnd: { x: .48, y: .1, s: 1.15, rx: .5, ry: .5, rz: 2.4, a: 2 }, coil: { x: .5, y: 0, s: 1.12, rx: .38, ry: .2, rz: .3, a: 3 }, coilEnd: { x: .5, y: .1, s: 1.1, rx: .3, ry: 2, rz: 1.2, a: 3 },
  ctTop: { x: .5, y: .1, s: .95, rx: .35, ry: -.35, rz: -.1, a: 2 }, caseTop: { x: .64, y: .36, s: .74, rx: .4, ry: .5, rz: -.2, a: 0, o: .8 }, legal: { x: .66, y: .15, s: .62, rx: .3, ry: -.5, rz: 0, a: 0, o: .7 }, off: { off: 1 }
};
const small = () => innerWidth <= 900;
const phone = p => ({ ...p, x: p.a === 1 ? .3 : .1, y: Math.max(.44, p.y + .3), s: p.s * (p.a === 1 ? .55 : .5) });
let W3 = null, stages = [], grow = calm ? 3 : 0, ptr = { x: 0, y: 0 }, aim = { x: 0, y: 0 }, last = 0, dirty = true, slow = 0, frames = 0;
const pat = { from: 1, to: 1, t: 1 };
const setPat = k => { if (k === pat.to) return; pat.from = pat.t > .5 ? pat.to : pat.from; pat.to = k; pat.t = calm ? 1 : 0; dirty = true; };
const read = n => { let p = P[n] || P.off; if (p.off) return { off: 1, o: 0 }; p = { o: 1, ...p }; if (!small()) return p; p = phone(p); if (['cloth', 'intro', 'low', 'ringR'].includes(n)) p.o = .22; if (n === 'svcTop') { p.o = .5; p.s = .56; p.y = .72; p.x = .3; p.ry = .5; p.rz = .25; } return p; };
const K = ['x', 'y', 's', 'rx', 'ry', 'rz', 'o'];
const poseNow = () => {
  const vh = innerHeight; let i = 0, m = 0;
  stages.forEach((e, n) => { const t = e.getBoundingClientRect().top; if (n && t < vh) { i = n; m = Math.min(1, (vh - t) / (vh * .85)); } });
  if (!stages.length) return null;
  let A = read(stages[Math.max(0, i - 1)].dataset.pose), B = read(stages[i].dataset.pose); if (!i) { A = B; m = 0; }
  if (A.off && B.off) return null;
  if (A.off) A = { ...B, o: 0, y: B.y - .5 }; if (B.off) B = { ...A, o: 0, y: A.y + .5 };
  m = m * m * (3 - 2 * m); const r = {}; K.forEach(k => r[k] = A[k] + (B[k] - A[k]) * m);
  r.a = A.a; r.b = B.a; r.m = A.a === B.a ? 0 : m;
  if (!calm) { r.ry += Math.sin(last / 5200) * .1 + scrollY / vh * .09; r.y += (i ? 0 : scrollY / vh * .35); }
  return r;
};
const cv = $('#gl');
const tick = now => {
  requestAnimationFrame(tick); if (!W3 || document.hidden) return;
  const dt = Math.min(.05, (now - last) / 1000); if (calm && !dirty) return;
  if (frames++ > 20 && frames < 140) { if (now - last > 34) slow++; if (slow > 45) { slow = -1e9; window.WG_LITE = 1; W3.size(); } }
  last = now; dirty = false;
  const p = poseNow(); cv.style.opacity = p ? p.o : 0; if (!p || p.o < .01) return;
  ptr.x += (aim.x - ptr.x) * .05; ptr.y += (aim.y - ptr.y) * .05;
  if (grow < 3) grow += dt * .85; if (pat.t < 1) pat.t = Math.min(1, pat.t + dt * 1.6);
  const u = W3.u; u.uDark.value = isDark() ? 1 : 0; u.uGrow.value = grow; u.uTime.value += dt; u.uPatA.value = pat.from; u.uPatB.value = pat.to; u.uPatMix.value = pat.t * pat.t * (3 - 2 * pat.t);
  W3.pose(p, ptr); W3.draw();
};
window.bootWeave = () => { if (W3) return; W3 = Weave.start(cv); if (!W3) { cv.remove(); return; } W3.size(); requestAnimationFrame(tick); };
if (window.THREE) bootWeave();
addEventListener('scroll', () => { dirty = true; document.documentElement.classList.toggle('scrolled', scrollY > 40); }, { passive: true });
if (fine && !calm) addEventListener('pointermove', e => { aim.x = e.clientX / innerWidth * 2 - 1; aim.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });

/* ---------- services list ---------- */
$('#svc').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const l = b.parentNode, open = !l.classList.contains('on');
  $$('#svc li.on').forEach(x => { x.classList.remove('on'); $('button', x).setAttribute('aria-expanded', false); }); if (open) { l.classList.add('on'); b.setAttribute('aria-expanded', true); setPat([...l.parentNode.children].indexOf(l)); }
  setTimeout(() => ST && ST.refresh(), 700); });

/* ---------- type ---------- */
const split = (el, mask) => {
  if (el.dataset.done) return $$(mask ? '.wm>span' : '.wd', el); el.dataset.done = 1;
  const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w.trim()) { f.append(w); return; } const s = document.createElement('span'); if (mask) { s.className = 'wm'; const i = document.createElement('span'); i.textContent = w; s.append(i); } else { s.className = 'wd'; s.textContent = w; } f.append(s); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); };
  walk(el); return $$(mask ? '.wm>span' : '.wd', el);
};
// Hero lines are pulled to one measure with the font's width axis, like weft beaten to the edge.
const fit = () => { const ls = $$('.hero .ln'); if (!ls[0].offsetParent) return; if (innerWidth <= 760) { ls.forEach(l => l.style.fontStretch = ''); return; }
  const box = ls[0].closest('.w'), wide = l => { l.style.fontStretch = '125%'; return l.offsetWidth; };
  const goal = Math.min(box.clientWidth - 2 * parseFloat(getComputedStyle(box).paddingLeft), ...ls.map(wide));
  ls.forEach(l => { let a = 75, b = 125; for (let i = 0; i < 8; i++) { const c = (a + b) / 2; l.style.fontStretch = c + '%'; l.offsetWidth > goal ? b = c : a = c; } l.style.fontStretch = a + '%'; }); };

/* ---------- motion per page ---------- */
let ctx = null;
const motion = page => {
  if (ctx) ctx.revert(); ctx = null; if (!G || !ST || calm) { page.querySelectorAll('.jr li').forEach(l => l.style.setProperty('--p', 1)); return; }
  ctx = G.context(() => {
    const top = innerHeight * .9;
    $$('[data-split]', page).forEach(h => { const w = split(h, true), first = h.getBoundingClientRect().top < top; G.from(w, { yPercent: 118, rotate: 3, duration: 1.15, ease: 'power4.out', stagger: .055, delay: first ? .15 : 0, scrollTrigger: first ? undefined : { trigger: h, start: 'top 88%' } }); });
    $$('[data-words]', page).forEach(h => G.fromTo(split(h), { opacity: .16 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: h, start: 'top 82%', end: 'top 32%', scrub: .4 } }));
    $$('[data-mask]', page).forEach(m => { G.fromTo(m, { clipPath: 'inset(22% 9% 22% 9%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: m, start: 'top 98%', end: 'top 45%', scrub: .5 } }); });
    $$('[data-slide]', page).forEach(s => G.fromTo(s, { xPercent: +s.dataset.slide * 1.6 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'top 25%', scrub: .5 } }));
    $$('[data-thread]', page).forEach(s => G.fromTo(s, { clipPath: 'inset(-20% 100% -20% 0%)' }, { clipPath: 'inset(-20% 0% -20% 0%)', ease: 'none', scrollTrigger: { trigger: s, start: 'top 85%', end: 'top 25%', scrub: .6 } }));
    $$('.jr li', page).forEach(l => G.fromTo(l, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: l, start: 'top 75%', end: 'bottom 55%', scrub: .3 } }));
    if (page.dataset.page === 'home') {
      const ln = $$('.hero .ln', page);
      G.from(ln, { clipPath: 'inset(0% 100% 0% 0%)', duration: 1.3, ease: 'power3.inOut', stagger: .1, clearProps: 'clipPath' });
      if (innerWidth > 760) ln.forEach((l, i) => G.to(l, { x: () => (i % 2 ? -1 : 1) * innerWidth * .09, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .4 } }));
    }
  });
};

/* ---------- light and dark ---------- */
const root = document.documentElement, isDark = () => root.dataset.mode === 'dark';
const label = () => { $('#mode').setAttribute('aria-label', isDark() ? 'Switch to light mode' : 'Switch to dark mode'); $('meta[name=theme-color]').content = isDark() ? '#0E0B09' : '#FAF9F7'; dirty = true; };
$('#mode').onclick = () => {
  const next = isDark() ? 'light' : 'dark';
  const flip = () => { if (next === 'dark') root.dataset.mode = 'dark'; else delete root.dataset.mode; label(); };
  document.startViewTransition && !calm ? document.startViewTransition(flip) : flip();
  try { localStorage.setItem('wg-mode', next); } catch (e) {}
};
label();

/* ---------- router ---------- */
const pages = $$('[data-page]'); let cur = null, busy = false;
const find = h => { const id = h.replace('#', '') || 'home'; let pg = pages.find(p => p.dataset.page === id), el = null; if (!pg) { el = document.getElementById(id); pg = el && el.closest('[data-page]'); } return { pg: pg || (id === 'main' ? cur : pages[0]), el }; };
const jump = (el, smooth) => el ? el.scrollIntoView({ behavior: smooth && !calm ? 'smooth' : 'instant', block: 'start' }) : scrollTo({ top: 0, behavior: smooth && !calm ? 'smooth' : 'instant' });
const show = (pg, el) => {
  pages.forEach(p => p.hidden = p !== pg); cur = pg; document.title = pg.dataset.page === 'home' ? 'Weaveguys studio website' : pg.dataset.title + ' | Weaveguys';
  const n = pg.dataset.page.startsWith('work-') ? 'work' : pg.dataset.page;
  $$('.bar nav a,#menu nav a').forEach(a => a.getAttribute('href') === '#' + n ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  stages = $$('[data-pose]', pg); jump(null); if (n === 'home') fit(); motion(pg); if (el) jump(el); dirty = true; if (n === 'home' && !calm) grow = Math.min(grow, .1); ST && ST.refresh();
};
const go = () => {
  const { pg, el } = find(location.hash); if (location.hash === '#main') return; menu(false);
  if (pg === cur) { jump(el, true); return; }
  if (!cur || calm || !G) { const f = !!cur; show(pg, el); if (f) $('#main').focus({ preventScroll: true }); return; }
  if (busy) return; busy = true; const b = $$('#loom i');
  G.timeline({ onComplete() { busy = false; const n = find(location.hash); if (n.pg !== cur) go(); } })
    .set(b, { transformOrigin: i => i % 2 ? '50% 0%' : '50% 100%' }).to(b, { scaleY: 1, duration: .5, ease: 'power3.inOut', stagger: .035 })
    .add(() => { const n = find(location.hash); show(n.pg, n.el); $('#main').focus({ preventScroll: true }); })
    .set(b, { transformOrigin: i => i % 2 ? '50% 100%' : '50% 0%' }, '+=.06').to(b, { scaleY: 0, duration: .6, ease: 'power3.inOut', stagger: .035 });
};
const menu = o => { $('#menu').classList.toggle('open', o); $('#mb').setAttribute('aria-expanded', o); $('#mb').textContent = o ? 'Close' : 'Menu'; document.documentElement.style.overflow = o ? 'hidden' : ''; };
$('#mb').onclick = () => menu(!$('#menu').classList.contains('open'));
addEventListener('keydown', e => { if (e.key === 'Escape' && $('#menu').classList.contains('open')) { menu(false); $('#mb').focus(); } });
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const s = a.dataset.svc;
  if (s != null) { const c = $('#service-' + [1, 2, 3, 4, 6, 7][s]); if (c && !c.checked) c.click(); }
  if (a.getAttribute('href') === location.hash) { e.preventDefault(); go(); } });
addEventListener('hashchange', go);
let rw = innerWidth; addEventListener('resize', () => { W3 && W3.size(); dirty = true; if (rw !== innerWidth) { rw = innerWidth; fit(); if (rw > 960) menu(false); } });

/* ---------- pointer ---------- */
if (fine && !calm && G) {
  const r = $('#ring'), x = G.quickTo(r, 'x', { duration: .35, ease: 'power3' }), y = G.quickTo(r, 'y', { duration: .35, ease: 'power3' });
  addEventListener('pointermove', e => { r.classList.add('on'); x(e.clientX); y(e.clientY); const t = e.target; if (!t.closest) return; const v = t.closest('[data-view]'); r.classList.toggle('big', !!v); r.classList.toggle('hov', !v && !!t.closest('a,button,summary,label'));
    if (v) { const b = v.getBoundingClientRect(); v.style.transform = `perspective(1100px) rotateY(${((e.clientX - b.left) / b.width - .5) * 5}deg) rotateX(${(.5 - (e.clientY - b.top) / b.height) * 5}deg)`; } });
  document.addEventListener('pointerout', e => { const v = e.target.closest && e.target.closest('[data-view]'); if (v && !v.contains(e.relatedTarget)) v.style.transform = ''; });
  document.documentElement.addEventListener('pointerleave', () => r.classList.remove('on'));
  $$('[data-mag]').forEach(b => { b.addEventListener('pointermove', e => { const q = b.getBoundingClientRect(); G.to(b, { x: (e.clientX - q.left - q.width / 2) * .22, y: (e.clientY - q.top - q.height / 2) * .3, duration: .4 }); }); b.addEventListener('pointerleave', () => G.to(b, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.4)' })); });
}

/* ---------- inquiry form ---------- */
{
  const f = $('#inquiry'), out = $('#done'), t0 = Date.now(), val = n => (f.elements[n].value || '').trim(), many = n => $$(`[name=${n}]:checked`, f).map(x => x.value);
  const url = v => { try { return /\./.test(new URL(/^https?:\/\//i.test(v) ? v : 'https://' + v).hostname); } catch (e) { return false; } };
  const rules = { fullname: () => val('fullname') ? '' : 'Enter your name.', business: () => val('business') ? '' : 'Enter your business name.',
    email: () => !val('email') ? 'Enter your email address.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email')) ? '' : 'Check the email address. It should look like name@example.com.',
    phone: () => !val('phone') || /^[+()\d\s.\-x]{7,24}$/i.test(val('phone')) ? '' : 'Use digits, spaces and + only, or leave this empty.', website: () => !val('website') || url(val('website')) ? '' : 'Check the web address, or leave this empty.',
    service: () => many('service').length ? '' : 'Choose at least one.', budget: () => many('budget').length ? '' : 'Choose a range, or “Not sure yet”.', timeline: () => many('timeline').length ? '' : 'Choose a timeline.',
    description: () => val('description').length >= 20 ? '' : 'Add a sentence or two about the project.', consent: () => f.elements.consent.checked ? '' : 'Tick this box so we can reply to you.' };
  const check = n => { const m = rules[n](), e = $(`#${n}-e`); e.textContent = m; e.parentNode.classList.toggle('bad', !!m); $$(`[name=${n}]`, f).forEach(i => m ? i.setAttribute('aria-invalid', true) : i.removeAttribute('aria-invalid')); return !m; };
  f.addEventListener('focusout', e => { const n = e.target.name; if (rules[n] && val0(e.target)) check(n); });
  const val0 = i => /checkbox|radio/.test(i.type) ? i.checked : i.value;
  f.addEventListener('input', e => { const n = e.target.name; if (rules[n] && $(`#${n}-e`).textContent) check(n); });
  f.addEventListener('submit', async e => {
    e.preventDefault(); const bad = Object.keys(rules).filter(n => !check(n));
    if (bad.length) { $('#form-e').textContent = bad.length === 1 ? 'One answer needs attention.' : `${bad.length} answers need attention.`; const i = $(`[name=${bad[0]}]`, f); i.focus({ preventScroll: true }); i.closest('.fd,fieldset').scrollIntoView({ block: 'center', behavior: calm ? 'instant' : 'smooth' }); return; }
    $('#form-e').textContent = ''; if (val('companyfax') || Date.now() - t0 < 3000) { $('#form-e').textContent = 'That was very quick. Wait a moment, then send again.'; return; }
    const data = { 'Full name': val('fullname'), 'Business': val('business'), 'Email': val('email'), 'Phone': val('phone'), 'Website': val('website'), 'Services': many('service').join(', '), 'Budget': many('budget')[0], 'Timeline': many('timeline')[0], 'Project': val('description'), 'Also': val('extra') };
    const text = Object.entries(data).filter(x => x[1]).map(([k, v]) => `${k}: ${v}`).join('\n'); let sent = false;
    if (SITE.formEndpoint) { const b = $('[type=submit]', f); b.disabled = true; try { const r = await fetch(SITE.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }); if (!r.ok) throw 0; sent = true; } catch (x) { $('#form-e').textContent = 'The inquiry didn’t send. Check your connection and try again. Your answers are still here.'; b.disabled = false; return; } b.disabled = false; }
    out.innerHTML = `<h2 class="d d3">${sent ? 'Inquiry sent.' : 'Inquiry ready.'}</h2><p class="lead" style="margin-top:16px">${sent ? 'Thank you. We’ll read it and reply by email.' : 'Every answer checks out, but this form isn’t connected to an inbox yet, so nothing has been sent. You can copy the inquiry below.'}</p><pre></pre><div class="cta"><button class="btn a" id="copy">Copy inquiry</button><button class="btn b" id="again">Edit answers</button></div>`;
    $('pre', out).textContent = text; f.hidden = true; out.hidden = false; out.focus({ preventScroll: true }); out.scrollIntoView({ block: 'center' });
    if (sent) { f.reset(); $('#again').textContent = 'Send another'; }
    $('#copy').onclick = async () => { try { await navigator.clipboard.writeText(text); $('#copy').textContent = 'Copied'; } catch (x) { const s = getSelection(); s.selectAllChildren($('pre', out)); $('#copy').textContent = 'Selected. Press copy'; } };
    $('#again').onclick = () => { out.hidden = true; f.hidden = false; f.elements.fullname.focus(); };
  });
}

/* ---------- start ---------- */
go(); document.fonts && document.fonts.ready.then(() => { fit(); ST && ST.refresh(); });
}
