const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('#mobile-nav');
function setMenu(open) {
  menu.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menuButton.addEventListener('click', () => setMenu(menu.hidden));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuButton.focus(); }
});
matchMedia('(min-width: 761px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
const rituals = {
  bath: { description: 'Run a warm bath. Scatter the flakes into the water and swirl until they dissolve. Just here for a foot soak? A basin works beautifully, too.', product: 'flakes', link: 'Explore the bath flakes' },
  bedside: { description: 'Sit on the edge of the bed. Spray onto the soles of your feet and gently rub it in. Give your skin a moment to dry before slipping under the covers.', product: 'spray', link: 'Explore the body spray' }
};
const panel = document.querySelector('#ritual-panel');
document.querySelector('.ritual-switch').addEventListener('click', e => {
  const button = e.target.closest('[data-ritual]');
  if (!button) return;
  const ritual = rituals[button.dataset.ritual];
  document.querySelectorAll('[data-ritual]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  panel.querySelector('p').textContent = ritual.description;
  const link = panel.querySelector('a');
  link.href = '#product-' + ritual.product;
  link.dataset.product = ritual.product;
  link.textContent = ritual.link;
  displayRitualMedia(button.dataset.ritual);

});

const ritualMedia = {
  bath: {
    image: 'assets/ritual.webp', alt: 'Hands scattering magnesium flakes over a warm bath',
    title: 'The bath ritual', file: 'assets/bath-reel.mp4', button: 'Watch the bath ritual'
  },
  bedside: {
    image: 'assets/hero.webp', alt: 'A magnesium spray bottle on a lamplit bedside table',
    title: 'The bedside ritual', file: 'assets/spray-reel.mp4', button: 'Watch the spray ritual'
  }
};
const ritualPhoto = document.querySelector('.ritual-photo img');
const filmButton = document.querySelector('.watch-ritual');
const filmDialog = document.querySelector('.film-dialog');
const filmPlayer = filmDialog.querySelector('video');
let currentRitual = 'bath';
function displayRitualMedia(key) {
  currentRitual = key;
  const item = ritualMedia[key];
  ritualPhoto.src = item.image;
  ritualPhoto.alt = item.alt;
  ritualPhoto.style.objectPosition = key === 'bedside' ? '72% center' : 'center';
  filmButton.style.display = item.file ? '' : 'none';
  filmButton.lastElementChild.textContent = item.button;
}
filmButton.addEventListener('click', () => {
  const item = ritualMedia[currentRitual];
  if (!item.file) return;
  document.querySelector('#film-heading').textContent = item.title;
  filmPlayer.src = item.file;
  filmDialog.showModal();
  filmPlayer.play().catch(() => {});
});
filmDialog.querySelector('button').addEventListener('click', () => filmDialog.close());
filmDialog.addEventListener('close', () => { filmPlayer.pause(); filmPlayer.removeAttribute('src'); filmPlayer.load(); });
filmDialog.addEventListener('click', e => { if (e.target === filmDialog) filmDialog.close(); });
