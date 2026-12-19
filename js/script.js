const root = document.documentElement;
const themeToggle = document.querySelector('[data-theme-toggle]');

function updateThemeControls() {
  const action = root.dataset.theme === 'dark' ? 'Skift til lyst tema' : 'Skift til mørkt tema';
  themeToggle.setAttribute('aria-label', action);
  document.querySelectorAll('[data-dark-src]').forEach(image => {
    image.src = root.dataset.theme === 'dark' ? image.dataset.darkSrc : image.dataset.lightSrc;
  });
}

updateThemeControls();
themeToggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  updateThemeControls();
  try {
    localStorage.setItem('portfolio-theme', root.dataset.theme);
  } catch { /* Temaet virker også, når browserlageret er blokeret. */ }
});

const header = document.querySelector('.site-header');
const menuToggle = header.querySelector('[data-menu-toggle]');
const navigation = document.getElementById('site-nav');
const mobileHeader = window.matchMedia('(max-width: 800px)');
const background = document.querySelectorAll('main, .site-footer, .skip-link, .scroll-top');
const scrollTopLink = document.querySelector('[data-scroll-top]');

// Border og glaseffekt vises først, når siden er scrollet.
// Til toppen-knappen vises, når siden er scrollet mere end én skærmhøjde ned.
function updateHeaderState() {
  header.toggleAttribute('data-scrolled', window.scrollY > 0);
  scrollTopLink?.toggleAttribute('data-visible', window.scrollY > window.innerHeight);
}
window.addEventListener('scroll', updateHeaderState, { passive: true });
window.addEventListener('resize', updateHeaderState);
updateHeaderState();

function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Luk menu' : 'Åbn menu');
  background.forEach(element => { element.inert = open; });
  if (open) navigation.querySelector('a').focus({ preventScroll: true });
}

menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'false';
  setMenu(open);
  if (!open) menuToggle.focus();
});

// Menulinket til den sektion, der er i fokus, markeres som aktivt (aria-current), så den tykke streg bliver stående.
const sectionLinks = [...navigation.querySelectorAll('a[href]')].map(link => {
  const url = new URL(link.href, window.location.href);
  if (url.pathname !== window.location.pathname || !url.hash) return null;
  const section = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  return section ? { link, section } : null;
}).filter(Boolean);
let sectionUpdateQueued = false;

function updateActiveSection() {
  sectionUpdateQueued = false;
  const line = window.innerHeight * 0.35;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const current = atBottom
    ? sectionLinks[sectionLinks.length - 1]
    : sectionLinks.find(({ section }) => {
      const rect = section.getBoundingClientRect();
      return rect.top <= line && rect.bottom > line;
    });
  sectionLinks.forEach(item => {
    if (item === current) item.link.setAttribute('aria-current', 'location');
    else item.link.removeAttribute('aria-current');
  });
}

function queueActiveSectionUpdate() {
  if (sectionUpdateQueued) return;
  sectionUpdateQueued = true;
  requestAnimationFrame(updateActiveSection);
}

if (sectionLinks.length) {
  window.addEventListener('scroll', queueActiveSectionUpdate, { passive: true });
  window.addEventListener('resize', queueActiveSectionUpdate);
  updateActiveSection();
}

header.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !document.body.classList.contains('menu-open')) return;
  setMenu(false);
  const target = document.querySelector(link.hash);
  if (target === document.body) header.querySelector('.logo').focus();
  else target.focus({ preventScroll: true });
});

header.addEventListener('keydown', event => {
  if (!document.body.classList.contains('menu-open')) return;
  if (event.key === 'Escape') {
    setMenu(false);
    menuToggle.focus();
  }
  if (event.key !== 'Tab') return;
  const logo = header.querySelector('.logo');
  if (event.shiftKey && document.activeElement === logo) {
    event.preventDefault();
    menuToggle.focus();
  } else if (!event.shiftKey && document.activeElement === menuToggle) {
    event.preventDefault();
    logo.focus();
  }
});

mobileHeader.addEventListener('change', () => {
  if (!mobileHeader.matches && document.body.classList.contains('menu-open')) {
    setMenu(false);
    navigation.querySelector('a').focus({ preventScroll: true });
  }
});

// Close the menu when the browser restores a page from its history cache.
window.addEventListener('pageshow', event => {
  if (event.persisted && document.body.classList.contains('menu-open')) setMenu(false);
});

// Each showcase (homepage projects, case results) is a column of cards in the normal page flow, close enough to see the next one.
// The scroll position decides how clear each card is: the card in the middle of the view is fully visible,
// cards further away fade and shrink (see .project-panel in style.css).
function setupShowcase(showcase) {
  const markers = [...showcase.querySelectorAll('[data-project-marker]')];
  const panels = markers.map(marker => marker.nextElementSibling);
  // Only the homepage has a call to action directly after the showcase.
  const cta = showcase.nextElementSibling?.matches('.projects__cta') ? showcase.nextElementSibling : null;
  let cards = [];

  function updateShowcase() {
    if (document.body.classList.contains('menu-open')) return;
    // The visible area starts below the sticky header.
    const viewTop = Math.max(0, header.getBoundingClientRect().bottom);
    const viewHeight = window.innerHeight - viewTop;
    const middle = viewTop + viewHeight / 2;
    panels.forEach((panel, index) => {
      // The marker and the layout sizes give the card's place without its scaling.
      const card = cards[index];
      const distance = (markers[index].getBoundingClientRect().top + card.offset + card.height / 2 - middle) / viewHeight;
      // Fully clear near the middle, faintest one view away. Cards taller than the view stay clear.
      const amount = card.fits ? Math.min(1, Math.max(0, (Math.abs(distance) - 0.08) / 0.92)) : 0;
      panel.style.setProperty('--fade', amount.toFixed(3));
    });
  }

  // Ved stor tekst eller zoom skal også den nederste del af kortet kunne nås.
  function updateShowcaseLayout() {
    const viewHeight = window.innerHeight - (Number.parseFloat(getComputedStyle(root).scrollPaddingTop) || 0);
    cards = panels.map(panel => {
      const height = panel.firstElementChild.offsetHeight;
      return { height, offset: Number.parseFloat(getComputedStyle(panel).paddingTop), fits: height <= viewHeight };
    });
    // Links to a marker (e.g. #mokkabar) place the card in the middle of the view.
    markers.forEach((marker, index) => {
      const card = cards[index];
      marker.style.scrollMarginTop = card.fits ? `${(viewHeight - card.height) / 2 - card.offset}px` : '';
    });
    if (cta) {
      // Træk knappen op over den tomme plads under sidste kort, så afstanden følger CSS'ens padding.
      const lastPanel = panels[panels.length - 1];
      const emptySpace = (lastPanel.clientHeight - lastPanel.firstElementChild.offsetHeight) / 2;
      cta.style.marginTop = cards.at(-1).fits ? `-${Math.max(0, emptySpace)}px` : '';
    }
    updateShowcase();
  }

  const panelSizes = new ResizeObserver(updateShowcaseLayout);
  panels.forEach(panel => panelSizes.observe(panel));
  window.addEventListener('scroll', updateShowcase, { passive: true });
  window.addEventListener('resize', updateShowcaseLayout);
  window.addEventListener('pageshow', updateShowcaseLayout);
  updateShowcaseLayout();
}

document.querySelectorAll('.project-showcase').forEach(setupShowcase);

// Horizontal card track (mobile): the progress bar follows the native scroll position.
function setupCardTrack(track) {
  const viewport = track.querySelector('.card-track__viewport');
  const progress = track.querySelector('.card-track__progress');

  function updateTrack() {
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    const scrollable = maxScroll > 1;
    // Only a scrollable track needs to be reachable with the keyboard (arrow keys scroll it).
    if (scrollable) viewport.tabIndex = 0;
    else viewport.removeAttribute('tabindex');
    progress.style.setProperty('--progress', scrollable ? String(Math.min(1, Math.max(0, viewport.scrollLeft / maxScroll))) : '0');
  }

  viewport.addEventListener('scroll', updateTrack, { passive: true });
  new ResizeObserver(updateTrack).observe(viewport);
  updateTrack();
}

document.querySelectorAll('[data-card-track]').forEach(setupCardTrack);

// Proceslinjen fyldes med streg i --strong-border, efterhånden som der scrolles forbi trinene.
function setupProcess(list) {
  const steps = [...list.querySelectorAll('.process__step')];
  const numbers = steps.map(step => step.querySelector('.process__number'));
  let queued = false;

  const clamp = value => Math.min(1, Math.max(0, value));

  function updateProcess() {
    queued = false;
    const viewportHeight = window.innerHeight;
    const first = numbers[0].getBoundingClientRect();
    const second = numbers[1].getBoundingClientRect();
    const vertical = second.top > first.top + 1;
    const listRect = list.getBoundingClientRect();
    const fills = [];

    steps.slice(0, -1).forEach((step, index) => {
      let fill;
      if (vertical) {
        // Mobil: linjen løber fra ét tals midte til det næstes.
        const from = numbers[index].getBoundingClientRect();
        const to = numbers[index + 1].getBoundingClientRect();
        const start = from.top + from.height / 2;
        const end = to.top + to.height / 2;
        fill = clamp((viewportHeight * 0.6 - start) / (end - start));
      } else {
        // Desktop: de tre linjer fyldes efter hinanden, mens listen scrolles op gennem skærmen.
        const progress = clamp((viewportHeight * 0.8 - listRect.top) / (viewportHeight * 0.5));
        fill = clamp(progress * (steps.length - 1) - index);
      }
      step.style.setProperty('--fill', fill.toFixed(3));
      fills.push(fill);
    });

    // Et trin markeres, når linjen foran det er nået helt frem. Det første markeres, når linjen starter.
    steps.forEach((step, index) => {
      const active = index === 0 ? fills[0] > 0 : fills[index - 1] >= 0.999;
      step.toggleAttribute('data-active', active);
    });
  }

  function queueUpdate() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(updateProcess);
  }

  window.addEventListener('scroll', queueUpdate, { passive: true });
  window.addEventListener('resize', queueUpdate);
  updateProcess();
}

const processList = document.querySelector('.process');
if (processList) setupProcess(processList);

// Formularen simulerer prototypeforløbet lokalt. Ingen beskeder sendes eller gemmes.
const form = document.querySelector('[data-contact-form]');
if (form) setupContactForm(form);

function setupContactForm(form) {
  const submit = form.querySelector('button');
  const status = form.querySelector('[role="status"]');
  const fields = [...form.querySelectorAll('input, textarea')];
  const requiredMessages = {
    'first-name': 'Skriv dit fornavn.',
    'last-name': 'Skriv dit efternavn.',
    email: 'Skriv din e-mailadresse.',
    message: 'Skriv en besked.'
  };

  function validateField(field) {
    let message = '';
    if (!field.value.trim()) message = requiredMessages[field.id];
    else if (field.validity.typeMismatch) message = 'Skriv en gyldig e-mailadresse.';
    field.setAttribute('aria-invalid', String(Boolean(message)));
    document.getElementById(field.id + '-error').textContent = message;
    return !message;
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const invalid = fields.filter(field => !validateField(field));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }
    status.textContent = 'Tak for din besked!';
    const check = document.createElement('img');
    check.src = 'images/check.svg';
    check.alt = '';
    status.append(check);
    status.tabIndex = -1;
    status.focus({ preventScroll: true });
    submit.hidden = true;
  });

  form.addEventListener('input', event => {
    status.replaceChildren();
    submit.hidden = false;
    if (event.target.getAttribute('aria-invalid') === 'true') validateField(event.target);
  });
  submit.disabled = false;
}
