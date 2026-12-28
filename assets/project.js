// Menu and films for the project pages.
const $ = (s) => document.querySelector(s);

const holder = $('.has-sub'), subBtn = holder.querySelector('button'), sub = holder.querySelector('.sub');
const setSub = (open) => { sub.hidden = !open; subBtn.setAttribute('aria-expanded', open); };
holder.addEventListener('mouseenter', () => setSub(true));
holder.addEventListener('mouseleave', () => setSub(false));
holder.addEventListener('focusout', (e) => { if (!holder.contains(e.relatedTarget)) setSub(false); });
holder.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setSub(false); subBtn.focus(); } });
// e.detail is 0 for a keyboard press; a mouse has already opened it on hover.
subBtn.addEventListener('click', (e) => setSub(e.detail === 0 ? sub.hidden : true));

const sheet = $('.sheet'), openBtn = $('.mob'), closeBtn = sheet.querySelector('button');
const setSheet = (open) => {
  sheet.hidden = !open;
  openBtn.setAttribute('aria-expanded', open);
  document.documentElement.style.overflow = open ? 'hidden' : '';
  (open ? closeBtn : openBtn).focus({ preventScroll: true });
};
openBtn.addEventListener('click', () => setSheet(true));
closeBtn.addEventListener('click', () => setSheet(false));
sheet.addEventListener('keydown', (e) => { if (e.key === 'Escape') setSheet(false); });

// The poster is a plain link to the film, so it still works without this script.
document.querySelectorAll('a.film').forEach((a) => a.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  const box = document.createElement('div'), f = document.createElement('iframe');
  box.className = 'film';
  f.src = a.dataset.embed;
  f.title = a.dataset.title;
  f.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
  f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  box.append(f);
  a.replaceWith(box);
  f.focus();
}));
