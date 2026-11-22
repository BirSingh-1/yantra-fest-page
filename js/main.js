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

// Footer year, so I don't have to edit it every January
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
