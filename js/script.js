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
const background = document.querySelectorAll('main, .site-footer, .skip-link');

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

// Each showcase (homepage projects, case results) reads its own markers, panels and indicators.
// Markers occupy one grid row each, while all panels share the sticky area. Scrolling past half a step
// makes the next panel active: it slides up from below while the previous one leaves at the top.
function setupShowcase(showcase) {
  const markers = [...showcase.querySelectorAll('[data-project-marker]')];
  const panels = markers.map(marker => marker.nextElementSibling);
  const indicators = [...showcase.querySelectorAll('.project-pagination a')];
  // Only the homepage has a call to action directly after the showcase.
  const cta = showcase.nextElementSibling?.matches('.projects__cta') ? showcase.nextElementSibling : null;
  let current = -1;
  showcase.style.setProperty('--project-steps', markers.length - 1);
  markers.forEach((marker, index) => {
    marker.style.gridRowStart = index + 1;
  });

  function updateProject() {
    // Pinned: the panel changes halfway between two markers. Otherwise in the middle of the screen.
    let threshold = document.documentElement.clientHeight / 2;
    if (showcase.hasAttribute('data-pinned')) {
      threshold = (markers[1].getBoundingClientRect().top - markers[0].getBoundingClientRect().top) / 2;
    }
    let active = 0;
    markers.forEach((marker, index) => {
      if (marker.getBoundingClientRect().top <= threshold) active = index;
    });
    if (active === current) return;
    current = active;
    panels.forEach((panel, index) => {
      panel.toggleAttribute('data-current', index === current);
      panel.style.setProperty('--offset', index - current);
    });
    indicators.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
  }

  // Ved stor tekst eller zoom skal også den nederste del af kortet kunne nås.
  function updateProjectLayout() {
    const fits = panels.every(panel => {
      const viewportHeight = Number.parseFloat(getComputedStyle(panel).minHeight);
      return panel.offsetHeight <= Math.ceil(viewportHeight);
    });
    if (fits !== showcase.hasAttribute('data-pinned')) {
      // Panels jump to their new place when the layout changes, and only slide once it has settled.
      showcase.removeAttribute('data-animate');
      requestAnimationFrame(() => requestAnimationFrame(() => {
        showcase.toggleAttribute('data-animate', showcase.hasAttribute('data-pinned'));
      }));
    }
    showcase.toggleAttribute('data-pinned', fits);
    if (cta) {
      // Træk knappen op over den tomme plads under sidste kort, så afstanden følger CSS'ens padding.
      // The card is centred in its panel; layout sizes ignore the slide transform.
      const lastPanel = panels[panels.length - 1];
      const emptySpace = (lastPanel.clientHeight - lastPanel.firstElementChild.offsetHeight) / 2;
      cta.style.marginTop = fits ? `-${Math.max(0, emptySpace)}px` : '';
    }
    updateProject();
  }

  // Keyboard focus in a panel outside the view scrolls the page to that panel, so it slides in.
  showcase.addEventListener('focusin', event => {
    const index = panels.findIndex(panel => panel.contains(event.target));
    if (index < 0) return;
    // Waits for the browser's own focus scrolling, then corrects the position.
    requestAnimationFrame(() => {
      if (!showcase.hasAttribute('data-pinned')) return;
      const box = event.target.getBoundingClientRect();
      const inView = box.top >= header.getBoundingClientRect().bottom && box.bottom <= window.innerHeight;
      if (index !== current || !inView) markers[index].scrollIntoView({ block: 'start' });
    });
  });

  const panelSizes = new ResizeObserver(updateProjectLayout);
  panels.forEach(panel => panelSizes.observe(panel));
  window.addEventListener('scroll', updateProject, { passive: true });
  window.addEventListener('resize', updateProjectLayout);
  window.addEventListener('pageshow', updateProjectLayout);
  updateProjectLayout();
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
