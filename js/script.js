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
const contactSection = document.getElementById('kontakt');

// Border og glaseffekt vises først, når siden er scrollet.
// Til toppen-knappen vises, når siden er scrollet mere end én skærmhøjde ned,
// og løftes op, så den stopper lige over kontaktsektionen i stedet for at ligge oven på den.
function updateHeaderState() {
  header.toggleAttribute('data-scrolled', window.scrollY > 0);
  if (!scrollTopLink) return;
  scrollTopLink.toggleAttribute('data-visible', window.scrollY > window.innerHeight);
  const contactOverlap = contactSection ? window.innerHeight - contactSection.getBoundingClientRect().top : 0;
  scrollTopLink.style.setProperty('--scroll-top-lift', `${Math.max(0, contactOverlap)}px`);
}

// LinkedIn-linket er en pladsholder: det kan hovers og fokuseres, men fører ingen steder hen.
document.querySelectorAll('[data-placeholder-link]').forEach(link => {
  link.addEventListener('click', event => event.preventDefault());
});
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

// Each showcase (case results) is a column of cards.
// When every card fits in the view, the showcase becomes a pinned stack: each panel sticks below the header,
// and the next card slides up over the previous one (see .project-showcase[data-stack] in style.css).
// Otherwise (reduced motion, large text or zoom) the cards simply scroll with the page.
const allowMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');

function setupShowcase(showcase) {
  const markers = [...showcase.querySelectorAll('[data-project-marker]')];
  const panels = markers.map(marker => marker.nextElementSibling);
  let cards = [];
  let panelHeights = [];
  let stacked = false;
  let queued = false;

  const clamp = value => Math.min(1, Math.max(0, value));

  function updateShowcase() {
    queued = false;
    if (!stacked || document.body.classList.contains('menu-open')) return;
    // Kortene står fast lige under headeren.
    const viewTop = Math.max(0, header.getBoundingClientRect().bottom);
    // How far each card has slid up over the one before it: 0 = below the view, 1 = fully in place.
    // The markers stay in the normal page flow, so they show where the panels would be without sticky.
    const covered = markers.map((marker, index) => {
      if (index === 0) return 0;
      const previousHeight = panelHeights[index - 1];
      return clamp((viewTop + previousHeight - marker.getBoundingClientRect().top) / previousHeight);
    });
    panels.forEach((panel, index) => {
      // Alle kort efter dette tæller med, så de nederste kort i bunken ligger længst tilbage.
      const stack = covered.slice(index + 1).reduce((sum, value) => sum + value, 0).toFixed(3);
      // Kun kort, hvis værdi har ændret sig, opdateres, så browseren ikke skal beregne alle kort forfra.
      if (panel.style.getPropertyValue('--stack') !== stack) panel.style.setProperty('--stack', stack);
    });
  }

  // Højst én opdatering pr. frame, lige før browseren tegner.
  function queueShowcaseUpdate() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(updateShowcase);
  }

  // Ved stor tekst eller zoom skal også den nederste del af kortet kunne nås.
  function updateShowcaseLayout() {
    const viewHeight = window.innerHeight - (Number.parseFloat(getComputedStyle(root).scrollPaddingTop) || 0);
    cards = panels.map(panel => {
      const height = panel.firstElementChild.offsetHeight;
      return { height, fits: height <= viewHeight };
    });
    stacked = allowMotion.matches && cards.every(card => card.fits);
    showcase.toggleAttribute('data-stack', stacked);
    // Panelernes højde ændrer sig kun ved resize, så den måles her og ikke ved hver scroll.
    panelHeights = panels.map(panel => panel.offsetHeight);
    if (!stacked) panels.forEach(panel => panel.style.removeProperty('--stack'));
    // Links to a marker (e.g. #mokkabar) place the card in the middle of the view.
    // In the stack, each marker is exactly where its card is in place, so the normal scroll padding is enough.
    markers.forEach((marker, index) => {
      const card = cards[index];
      const offset = Number.parseFloat(getComputedStyle(panels[index]).paddingTop);
      marker.style.scrollMarginTop = !stacked && card.fits ? `${(viewHeight - card.height) / 2 - offset}px` : '';
    });
    updateShowcase();
  }

  // Tastatur: et kort kan ligge under de næste kort i bunken. Når fokus flytter ind i det,
  // scrolles der til kortets plads, så det ligger øverst og er helt synligt.
  showcase.addEventListener('focusin', event => {
    if (!stacked || !event.target.matches(':focus-visible')) return;
    const marker = markers[panels.findIndex(panel => panel.contains(event.target))];
    if (!marker) return;
    const viewTop = Math.max(0, header.getBoundingClientRect().bottom);
    if (Math.abs(marker.getBoundingClientRect().top - viewTop) > 1) marker.scrollIntoView({ block: 'start' });
  });

  const panelSizes = new ResizeObserver(updateShowcaseLayout);
  panels.forEach(panel => panelSizes.observe(panel));
  window.addEventListener('scroll', queueShowcaseUpdate, { passive: true });
  window.addEventListener('resize', updateShowcaseLayout);
  window.addEventListener('pageshow', updateShowcaseLayout);
  allowMotion.addEventListener('change', updateShowcaseLayout);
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

// Ord for ord: teksten deles i <span class="word">, så hvert ord kan få sin egen scroll-animation (se style.css).
// Kun tekstnoderne deles, så fx <strong> bevares. Ordene er almindelige inline-elementer, så teksten læses som før.
if (CSS.supports('animation-timeline: view()') && allowMotion.matches) {
  document.querySelectorAll('[data-words]').forEach(paragraph => {
    const textNodes = [];
    const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    let index = 0;
    textNodes.forEach(node => {
      const parts = node.textContent.split(/(\s+)/);
      const fragment = document.createDocumentFragment();
      parts.forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          fragment.append(part);
          return;
        }
        const word = document.createElement('span');
        word.className = 'word';
        word.textContent = part;
        word.style.setProperty('--i', index++);
        fragment.append(word);
      });
      node.replaceWith(fragment);
    });
  });
}

// Fallback for browsere uden scroll-drevne animationer (klassen fx sættes i <head>):
// elementer med .reveal toner ind én gang, når de kommer til syne.
if (root.classList.contains('fx')) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
}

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
