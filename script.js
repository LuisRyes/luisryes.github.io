// Menú en celular
const toggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('menu');

function setMenu(open) {
  menu.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Borde del header al hacer scroll
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Aparición escalonada de elementos
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  // Retraso pequeño entre hermanos para que entren en cascada
  reveals.forEach((el) => {
    const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
    el.style.setProperty('--d', `${Math.min(siblings.indexOf(el), 4) * 0.08}s`);
    io.observe(el);
  });

  // Marcar la sección activa en el menú
  const links = [...menu.querySelectorAll('a[href^="#"]')];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s));
} else {
  reveals.forEach((el) => el.classList.add('is-in'));
}

// Respaldo: si el observer no se dispara (saltos con anclas, scroll muy rápido,
// navegadores raros), mostrar todo lo que ya está en pantalla o arriba de ella.
let ticking = false;
function revealVisible() {
  ticking = false;
  const limit = window.innerHeight * 0.95;
  document.querySelectorAll('.reveal:not(.is-in)').forEach((el) => {
    if (el.getBoundingClientRect().top < limit) el.classList.add('is-in');
  });
}
window.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(revealVisible); }
}, { passive: true });
window.addEventListener('load', revealVisible);
window.addEventListener('hashchange', () => setTimeout(revealVisible, 50));
// Último seguro: nada se queda invisible más de 4 s después de cargar.
setTimeout(() => reveals.forEach((el) => el.classList.add('is-in')), 4000);

document.getElementById('year').textContent = new Date().getFullYear();
