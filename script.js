const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
  siteNav.classList.toggle('is-open', !isOpen);
});

siteNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
  siteNav.classList.remove('is-open');
}));

document.querySelector('#themeBtn').addEventListener('click', () => document.body.classList.toggle('light-mode'));

window.addEventListener('load', () => { document.querySelector('#loader').style.display = 'none'; });

const lightbox = document.querySelector('#lightbox');
const lightboxImg = document.querySelector('#lightbox-img');
document.querySelectorAll('.gallery img').forEach((image) => image.addEventListener('click', () => {
  lightboxImg.src = image.src;
  lightboxImg.alt = image.alt;
  lightbox.style.display = 'flex';
  lightbox.setAttribute('aria-hidden', 'false');
}));
document.querySelector('#close').addEventListener('click', () => {
  lightbox.style.display = 'none';
  lightbox.setAttribute('aria-hidden', 'true');
});

document.querySelector('#bookingForm').addEventListener('submit', (event) => {
  event.preventDefault();
  window.open('https://wa.me/233539902439?text=Test%20Booking', '_blank');
});

document.querySelectorAll('.counter').forEach((counter) => {
  const target = Number(counter.dataset.target);
  const step = Math.max(1, Math.ceil(target / 100));
  const update = () => {
    const current = Number(counter.textContent);
    if (current < target) { counter.textContent = String(Math.min(target, current + step)); setTimeout(update, 20); }
  };
  update();
});
