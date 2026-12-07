// mobile menu
const toggle = document.querySelector('.menu-toggle');
toggle?.addEventListener('click', () => document.querySelector('.nav>ul').classList.toggle('open'));

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

const fine = window.matchMedia('(pointer:fine)').matches;
const calm = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

// 3D hero stack follows the mouse
const stage = document.querySelector('.stage');
if (stage && fine && !calm) {
  const stack = stage.querySelector('.stack');
  document.querySelector('.hero').addEventListener('mousemove', e => {
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    stack.style.transform = `rotateY(${-14 + x * 22}deg) rotateX(${6 - y * 16}deg)`;
  });
}

// tilt cards
if (fine && !calm) document.querySelectorAll('.tilt').forEach(c => {
  c.addEventListener('mousemove', e => {
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(10px)`;
  });
  c.addEventListener('mouseleave', () => c.style.transform = '');
});

// flip cards: tap to flip on touch screens
document.querySelectorAll('.flip').forEach(f => f.addEventListener('click', e => {
  if (!fine && !e.target.closest('a')) f.classList.toggle('flipped');
}));

// 3D carousel layout
document.querySelectorAll('.carousel').forEach(c => {
  const items = c.querySelectorAll('figure'), n = items.length;
  const w = c.offsetWidth, radius = Math.round((w / 2) / Math.tan(Math.PI / n)) + 40;
  items.forEach((f, i) => f.style.transform = `rotateY(${i * 360 / n}deg) translateZ(${radius}px)`);
});

// before / after slider
document.querySelectorAll('.ba').forEach(b => {
  const input = b.querySelector('input'), wrap = b.querySelector('.before-wrap'), h = b.querySelector('.handle');
  const set = v => { wrap.style.clipPath = `inset(0 ${100 - v}% 0 0)`; h.style.left = v + '%'; };
  input.addEventListener('input', () => set(input.value)); set(input.value);
});

// contact form -> WhatsApp
const form = document.getElementById('contact-form');
form?.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form);
  const msg = `Hi City Sunny Services! My name is ${d.get('name')}.\nService: ${d.get('service')}\nPhone: ${d.get('phone')}\n${d.get('date') ? 'Preferred date: ' + d.get('date') + '\n' : ''}${d.get('message')}`;
  window.open('https://wa.me/27679747656?text=' + encodeURIComponent(msg), '_blank');
});
const pre = new URLSearchParams(location.search).get('service');
if (pre && form) form.service.value = pre;

// ---------- 3D background objects ----------
(() => {
  const small = innerWidth < 640;
  const mk = (type, s, pos, opts = {}) => {
    const o = document.createElement('div');
    o.className = 'o3d' + (opts.hideSm ? ' hide-sm' : '');
    Object.assign(o.style, pos);
    o.dataset.depth = opts.depth ?? (0.2 + Math.random() * 0.6);
    const p = document.createElement('div');
    p.className = 'p';
    p.style.setProperty('--dur', (9 + Math.random() * 8).toFixed(1) + 's');
    p.style.setProperty('--del', (-Math.random() * 10).toFixed(1) + 's');
    const el = document.createElement('div');
    const [cls, variant] = type.split('.');
    el.className = cls + (variant ? ' ' + variant : '');
    el.style.setProperty('--s', Math.round(s * (small ? .6 : 1)) + 'px');
    el.style.setProperty('--spin', (12 + Math.random() * 14).toFixed(0) + 's');
    if (cls === 'cube') el.innerHTML = '<i></i>'.repeat(6);
    if (cls === 'pyramid') el.innerHTML = '<i></i>'.repeat(4);
    p.appendChild(el); o.appendChild(p);
    return o;
  };
  const layer = (host, items) => {
    const d = document.createElement('div'); d.className = 'deco'; d.setAttribute('aria-hidden', 'true');
    items.forEach(a => d.appendChild(mk(...a)));
    host.prepend(d);
  };

  // home hero: rich scene
  const hero = document.querySelector('.hero');
  if (hero) layer(hero, [
    ['cube', 86, { top: '9%', left: '44%' }, { depth: .9 }],
    ['ring', 170, { bottom: '4%', left: '36%' }, { depth: .5, hideSm: true }],
    ['sphere', 78, { top: '7%', right: '3%' }, { depth: .7 }],
    ['sphere.lilac', 46, { bottom: '16%', left: '2%' }, { depth: .6 }],
    ['sphere.gold', 30, { top: '22%', left: '30%' }, { depth: 1.1, hideSm: true }],
    ['heart3d', 30, { top: '64%', left: '50%' }, { depth: 1, hideSm: true }],
    ['pyramid', 70, { bottom: '8%', right: '4%' }, { depth: .8 }],
    ['bubble', 60, { top: '4%', left: '4%' }, { depth: .4 }],
    ['bubble', 36, { top: '48%', left: '40%' }, { depth: .9, hideSm: true }],
    ['bubble', 90, { bottom: '-2%', right: '30%' }, { depth: .3, hideSm: true }],
    ['spark', 26, { top: '16%', left: '58%' }, { depth: 1.2 }],
    ['spark', 18, { bottom: '28%', left: '28%' }, { depth: 1.1, hideSm: true }],
  ]);

  // inner page heroes
  document.querySelectorAll('.page-hero').forEach(h => {
    const green = !!h.closest('.green');
    layer(h, [
      ['cube', 70, { top: '6%', left: '2%' }, { depth: .8 }],
      ['ring', 150, { bottom: '-6%', right: '5%' }, { depth: .5 }],
      [green ? 'sphere.green' : 'sphere', 64, { top: '12%', right: '10%' }, { depth: .7 }],
      ['sphere.lilac', 34, { bottom: '14%', left: '16%' }, { depth: 1, hideSm: true }],
      ['heart3d', 24, { top: '56%', right: '20%' }, { depth: 1, hideSm: true }],
      ['bubble', 54, { bottom: '10%', left: '3%' }, { depth: .4 }],
      ['bubble', 30, { top: '8%', left: '28%' }, { depth: .9, hideSm: true }],
      ['spark', 22, { top: '30%', right: '28%' }, { depth: 1.2, hideSm: true }],
    ]);
  });

  // every other section: a few subtle shapes at the edges
  const sets = [
    [['sphere', 54, { top: '8%', right: '3%' }], ['bubble', 70, { bottom: '6%', left: '2%' }], ['spark', 20, { top: '14%', left: '6%' }, { hideSm: true }]],
    [['cube', 60, { bottom: '10%', right: '4%' }], ['sphere.lilac', 36, { top: '10%', left: '3%' }], ['bubble', 44, { top: '40%', right: '1%' }, { hideSm: true }]],
    [['ring', 120, { top: '-3%', left: '-2%' }, { hideSm: true }], ['sphere.gold', 28, { bottom: '14%', right: '6%' }], ['heart3d', 22, { top: '12%', right: '8%' }]],
    [['pyramid', 56, { top: '10%', left: '3%' }], ['bubble', 60, { bottom: '8%', right: '3%' }], ['spark', 18, { bottom: '24%', left: '8%' }, { hideSm: true }]],
  ];
  document.querySelectorAll('main section:not(.hero):not(.page-hero)').forEach((s, i) => {
    const green = !!s.closest('.green');
    const set = sets[i % sets.length].map(a => green ? [a[0].replace(/^sphere$/, 'sphere.green'), ...a.slice(1)] : a);
    layer(s, set);
  });

  // parallax: scroll + mouse
  if (calm) return;
  const objs = [...document.querySelectorAll('.o3d')];
  let mx = 0, my = 0, ticking = false;
  const update = () => {
    const vh = innerHeight;
    objs.forEach(o => {
      const r = o.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const d = +o.dataset.depth;
      const sy = (r.top + r.height / 2 - vh / 2) * -0.12 * d;
      o.style.transform = `translate3d(${mx * 30 * d}px,${sy + my * 30 * d}px,0)`;
    });
    ticking = false;
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', req, { passive: true });
  if (fine) addEventListener('mousemove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; req(); });
  update();
})();

// ---------- custom cursor ----------
(() => {
  if (!fine) return;
  const root = document.documentElement;
  root.classList.add('has-cursor');
  const dot = Object.assign(document.createElement('div'), { className: 'cur-dot' });
  const ring = Object.assign(document.createElement('div'), { className: 'cur-ring', innerHTML: '<span></span>' });
  const label = ring.firstChild;
  document.body.append(ring, dot);
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
  addEventListener('mousemove', e => {
    x = e.clientX; y = e.clientY;
    dot.style.transform = `translate3d(${x}px,${y}px,0)`;
    root.classList.remove('cur-hidden');
  });
  const loop = () => {
    rx += (x - rx) * (calm ? 1 : .18); ry += (y - ry) * (calm ? 1 : .18);
    ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    requestAnimationFrame(loop);
  };
  loop();
  document.addEventListener('mouseleave', () => root.classList.add('cur-hidden'));
  addEventListener('mousedown', () => root.classList.add('cur-down'));
  addEventListener('mouseup', () => root.classList.remove('cur-down'));

  const labels = [['.ba', 'Drag'], ['.flip', 'Flip'], ['.carousel-wrap', 'Pause'], ['.wa-float, .btn.wa', 'Chat'], ['.photo, .round, .flyer-img', 'View']];
  document.addEventListener('mouseover', e => {
    const t = e.target;
    const lab = labels.find(([sel]) => t.closest(sel) && !(sel === '.flip' && t.closest('a')));
    root.classList.toggle('cur-label', !!lab);
    label.textContent = lab ? lab[1] : '';
    root.classList.toggle('cur-link', !lab && !!t.closest('a, button, summary, label, select'));
    root.classList.toggle('cur-text', !!t.closest('input:not([type=range]), textarea'));
    root.classList.toggle('cur-dark', !!t.closest('.dark, footer, .cta, .info, .plan'));
  });

  // little heart burst on click
  if (!calm) addEventListener('click', e => {
    for (let i = 0; i < 5; i++) {
      const h = Object.assign(document.createElement('div'), { className: 'cur-heart', textContent: '♥' });
      const a = (Math.PI * 2 * i) / 5 + Math.random() * .5, d = 18 + Math.random() * 16;
      h.style.left = e.clientX + 'px'; h.style.top = e.clientY + 'px';
      h.style.setProperty('--t', `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px)`);
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 900);
    }
  });
})();
