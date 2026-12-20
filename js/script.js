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

const allowMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');

// Scroll-drevne animationer (se style.css): tidslinjen og området sættes her og ikke i CSS, fordi W3C's CSS-validator ikke kender egenskaberne endnu.
const supportsScrollTimeline = CSS.supports('animation-timeline: view()');

function setScrollTimeline(element, range) {
  element.style.animationTimeline = 'view()';
  if (range) element.style.animationRange = range;
}

if (supportsScrollTimeline) {
  document.querySelectorAll('.reveal').forEach(element => {
    setScrollTimeline(element, 'entry calc(var(--i, 0) * 12%) entry calc(70% + var(--i, 0) * 12%)');
  });
  document.querySelectorAll('.about__tree, .projects__idea, .card-track__idea').forEach(element => setScrollTimeline(element));
}

// Ord for ord: teksten deles i <span class="word">, så hvert ord kan få sin egen scroll-animation (se style.css).
// Kun tekstnoderne deles, så fx <strong> bevares. Ordene er almindelige inline-elementer, så teksten læses som før.
if (supportsScrollTimeline && allowMotion.matches) {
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
        word.style.setProperty('--i', index);
        setScrollTimeline(word, `cover calc(14% + ${index} * .5%) cover calc(40% + ${index} * .5%)`);
        index++;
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

// Skærmbillederne øverst på casesiderne: på touchskærme (uden hover) åbner og lukker et tryk billedstakken (se case.css).
const noHover = window.matchMedia('(hover: none)');
document.querySelectorAll('.screenshot-stack').forEach(stack => {
  stack.addEventListener('click', () => {
    if (noHover.matches) stack.classList.toggle('is-open');
  });
});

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
