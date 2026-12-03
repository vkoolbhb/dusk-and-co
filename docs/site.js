// Texts follow <html lang>; media paths are resolved relative to this script (works from docs/, docs/nl/, docs/de/).
const siteScriptSrc = document.currentScript?.src || document.baseURI;
const siteAsset = path => new URL(path, siteScriptSrc).href;
const siteLangRaw = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
const siteLang = ['en', 'nl', 'de'].includes(siteLangRaw) ? siteLangRaw : 'en';
const siteText = {
  en: {
    openMenu: 'Open navigation', closeMenu: 'Close navigation',
    rituals: {
      bath: { description: 'Run a warm bath. Scatter the flakes into the water and swirl until they dissolve. Just here for a foot soak? A basin works beautifully, too.', link: 'Explore the bath flakes',
        alt: 'Hands scattering magnesium flakes over a warm bath', title: 'The bath ritual', button: 'Watch the bath ritual' },
      bedside: { description: 'Take a seat for a moment. Spray onto the soles of your feet and let it absorb before putting on your socks.', link: 'Explore the body spray',
        alt: 'An amber magnesium spray bottle on a stone tray', title: 'The bedside ritual', button: 'Watch the spray ritual' }
    }
  },
  nl: {
    openMenu: 'Menu openen', closeMenu: 'Menu sluiten',
    rituals: {
      bath: { description: 'Laat een warm bad vollopen. Strooi de vlokken in het water en roer tot ze zijn opgelost. Liever alleen een voetenbad? Een teiltje werkt ook prachtig.', link: 'Ontdek de badvlokken',
        alt: 'Handen strooien magnesiumvlokken over een warm bad', title: 'Het badritueel', button: 'Bekijk het badritueel' },
      bedside: { description: 'Neem even plaats. Spray op je voetzolen en laat het intrekken voordat je je sokken aantrekt.', link: 'Ontdek de bodyspray',
        alt: 'Een amberkleurige fles magnesiumspray op een stenen plateau', title: 'Het ritueel op de rand van je bed', button: 'Bekijk het sprayritueel' }
    }
  },
  de: {
    openMenu: 'Menü öffnen', closeMenu: 'Menü schließen',
    rituals: {
      bath: { description: 'Lass dir ein warmes Bad ein. Streue die Flocken ins Wasser und rühre, bis sie sich aufgelöst haben. Lieber nur ein Fußbad? Eine Schüssel tut es auch wunderbar.', link: 'Entdecke die Badeflocken',
        alt: 'Hände streuen Magnesiumflocken über ein warmes Bad', title: 'Das Badritual', button: 'Badritual ansehen' },
      bedside: { description: 'Setz dich einen Moment hin. Sprüh das Spray auf deine Fußsohlen und lass es einziehen, bevor du Socken anziehst.', link: 'Entdecke das Körperspray',
        alt: 'Eine bernsteinfarbene Flasche Magnesiumspray auf einer Steinplatte', title: 'Das Ritual am Bett', button: 'Sprayritual ansehen' }
    }
  }
}[siteLang];
const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('#mobile-nav');
function setMenu(open) {
  menu.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? siteText.closeMenu : siteText.openMenu);
}
if (menuButton && menu) {
  menuButton.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuButton.focus(); }
  });
  matchMedia('(min-width: 1081px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
}
// The ritual section and film only exist on the home page; product pages skip this part.
if (document.querySelector('.ritual-switch')) {
const rituals = {
  bath: { description: siteText.rituals.bath.description, product: 'flakes', link: siteText.rituals.bath.link },
  bedside: { description: siteText.rituals.bedside.description, product: 'spray', link: siteText.rituals.bedside.link }
};
const panel = document.querySelector('#ritual-panel');
document.querySelector('.ritual-switch').addEventListener('click', e => {
  const button = e.target.closest('[data-ritual]');
  if (!button) return;
  const ritual = rituals[button.dataset.ritual];
  document.querySelectorAll('[data-ritual]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  panel.querySelector('p').textContent = ritual.description;
  const link = panel.querySelector('a');
  link.href = ritual.product + '.html';
  link.textContent = ritual.link;
  displayRitualMedia(button.dataset.ritual);

});

const ritualMedia = {
  bath: {
    image: siteAsset('assets/ritual.webp'), alt: siteText.rituals.bath.alt,
    title: siteText.rituals.bath.title, file: '' /* film paused: old label/text in video */, button: siteText.rituals.bath.button
  },
  bedside: {
    image: siteAsset('assets/hero-nightstand-nolabel.webp'), alt: siteText.rituals.bedside.alt,
    title: siteText.rituals.bedside.title, file: '', button: siteText.rituals.bedside.button
  }
};
const ritualPhoto = document.querySelector('.ritual-photo img');
const filmButton = document.querySelector('.watch-ritual');
const filmDialog = document.querySelector('.film-dialog');
const filmPlayer = filmDialog?.querySelector('video');
let currentRitual = 'bath';
function displayRitualMedia(key) {
  currentRitual = key;
  const item = ritualMedia[key];
  ritualPhoto.src = item.image;
  ritualPhoto.alt = item.alt;
  ritualPhoto.style.objectPosition = key === 'bedside' ? '88% center' : 'center';
  if (filmButton) {
    filmButton.style.display = item.file ? '' : 'none';
    filmButton.lastElementChild.textContent = item.button;
  }
}
if (filmButton && filmDialog) {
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
}
}
// Product pages: subtle fade-in of the "How to use" steps (skipped with reduced motion; visible without JS).
(() => {
  const howto = document.querySelector('.howto');
  if (!howto || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  howto.classList.add('reveal');
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
  }), {threshold: .2});
  howto.querySelectorAll('.howto-step').forEach(step => io.observe(step));
})();
