// Yantra '27 - nav toggle and countdown
// Everything here is plain JS, no dependencies.

const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');

navToggle.addEventListener('click', function () {
  const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!isOpen));
  siteNav.classList.toggle('is-open', !isOpen);
});

// Close the mobile menu after a link is clicked, otherwise it stays open
siteNav.addEventListener('click', function (event) {
  if (event.target.tagName === 'A' && siteNav.classList.contains('is-open')) {
    navToggle.setAttribute('aria-expanded', 'false');
    siteNav.classList.remove('is-open');
  }
});

// Countdown to the opening ceremony
const FEST_START = new Date('2027-03-12T09:00:00+05:30');
const pad = (n) => String(n).padStart(2, '0');

function tick() {
  const left = FEST_START - new Date();
  const box = document.getElementById('countdown');
  if (!box) return;

  if (left <= 0) {
    box.innerHTML = '<p class="countdown-over">The fest is on. See you there.</p>';
    clearInterval(timer);
    return;
  }

  const secs = Math.floor(left / 1000);
  document.getElementById('cd-days').textContent = pad(Math.floor(secs / 86400));
  document.getElementById('cd-hours').textContent = pad(Math.floor(secs / 3600) % 24);
  document.getElementById('cd-mins').textContent = pad(Math.floor(secs / 60) % 60);
  document.getElementById('cd-secs').textContent = pad(secs % 60);
}

const timer = setInterval(tick, 1000);
tick();

// Registration form. Fields are checked here and the entry is kept in
// localStorage; there is no backend yet, the council exports the list by hand.
const signupForm = document.getElementById('signupForm');

if (signupForm) {
  const showError = (field, message) => {
    const box = signupForm.querySelector(`[data-error-for="${field}"]`);
    const wrapper = box.closest('.field');
    box.textContent = message;
    wrapper.classList.toggle('has-error', Boolean(message));
  };

  signupForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const field = (id) => signupForm.elements[id].value.trim();
    const name = field('name');
    const email = field('email');
    const phone = field('phone');
    const choice = field('event');
    let valid = true;

    if (name.length < 3) {
      showError('name', 'Please write your full name.');
      valid = false;
    } else {
      showError('name', '');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('email', 'That does not look like an email address.');
      valid = false;
    } else {
      showError('email', '');
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      showError('phone', 'Enter a 10 digit Indian mobile number.');
      valid = false;
    } else {
      showError('phone', '');
    }

    if (!choice) {
      showError('event', 'Pick an event.');
      valid = false;
    } else {
      showError('event', '');
    }

    const status = document.getElementById('formStatus');

    if (!valid) {
      status.textContent = '';
      return;
    }

    const saved = JSON.parse(localStorage.getItem('yantraRegistrations') || '[]');
    saved.push({ name, email, phone, event: choice });
    localStorage.setItem('yantraRegistrations', JSON.stringify(saved));

    status.textContent = `Thanks ${name.split(' ')[0]}, your entry for ${choice} is saved.`;
    signupForm.reset();
  });
}

// Footer year, so I don't have to edit it every January
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
