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
