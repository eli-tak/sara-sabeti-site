// ===== Hamburger menu =====
const burger = document.querySelector('.burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') === 'true';
  burger.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('is-open', !open);
  document.body.style.overflow = open ? '' : 'hidden';
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  burger.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');
  document.body.style.overflow = '';
}));

// ===== Highlight the menu item of the section on screen =====
const links = [...nav.querySelectorAll('a[href^="#"]')];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main > section[id]').forEach(s => spy.observe(s));

// ===== Fade-in on scroll =====
const rev = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('is-in'); rev.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => rev.observe(el));

// ===== Project filters =====
const cards = [...document.querySelectorAll('.card')];
document.querySelectorAll('.filters button').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.filters button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
  const f = btn.dataset.filter;
  let first = true;
  cards.forEach(c => {
    const show = f === 'all' || c.dataset.cat === f;
    c.hidden = !show;
    c.classList.toggle('is-feature', show && first);
    if (show) first = false;
  });
}));

// Show the first category when the page opens
document.querySelector('.filters button[aria-pressed="true"]').click();

// ===== Lightbox: one function for every project =====
const lb = document.getElementById('lightbox');
const track = lb.querySelector('.lb__track');
const count = lb.querySelector('.lb__count');
let total = 0;

function current() { return Math.round(track.scrollLeft / track.clientWidth); }
function updateCount() { count.textContent = (current() + 1) + ' / ' + total; }
function go(step) { track.scrollTo({ left: (current() + step) * track.clientWidth, behavior: 'smooth' }); }

function openGallery(card, start) {
  const imgs = JSON.parse(card.dataset.imgs);
  total = imgs.length;
  lb.querySelector('h3').textContent = card.dataset.name;
  lb.querySelector('.lb__bar small').textContent = card.dataset.kind;
  track.innerHTML = imgs.map((s, i) =>
    `<figure><img src="img/${s}.webp" srcset="img/${s}-sm.webp 700w, img/${s}.webp 1600w" sizes="100vw"
      alt="${card.dataset.name}, ${card.dataset.kind}, image ${i + 1}" ${Math.abs(i - start) > 1 ? 'loading="lazy"' : ''}></figure>`).join('');
  lb.showModal();
  track.scrollLeft = start * track.clientWidth;
  updateCount();
}

cards.filter(c => c.dataset.imgs).forEach(card => card.addEventListener('click', e => {
  const thumb = e.target.closest('[data-i]');
  if (card.classList.contains('card--group') && !thumb) return;
  openGallery(card, thumb ? Number(thumb.dataset.i) : 0);
}));
track.addEventListener('scroll', () => requestAnimationFrame(updateCount));
lb.querySelector('.lb__prev').addEventListener('click', () => go(-1));
lb.querySelector('.lb__next').addEventListener('click', () => go(1));
lb.querySelector('.lb__close').addEventListener('click', () => lb.close());
lb.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') go(1);
  if (e.key === 'ArrowLeft') go(-1);
});

// Footer height, used so the Contact section can fill the screen
(function(){const f=document.querySelector('.footer');if(!f)return;const set=()=>document.documentElement.style.setProperty('--foot-h',f.offsetHeight+'px');set();addEventListener('resize',set);})();
