/* ============================================================
   main.js — MediCare Plus Hospital Website
   Features:
     1. Theme Switcher  (4 themes + localStorage)
     2. Mobile Menu     (toggle, ESC, outside click)
     3. Navbar Scroll Shrink
     4. Active Nav Link Highlight
     5. Counter Animation (stats numbers)
     6. Hero Search
============================================================ */

/* ============================================================
   1. THEME SWITCHER
============================================================ */
const THEME_KEY = 'medicare-theme';
const THEMES    = ['blue', 'green', 'dark', 'purple'];
const themeDots = document.querySelectorAll('.theme-dot');

function applyTheme(theme) {
  // Remove all theme classes, add the chosen one
  document.body.classList.remove(...THEMES.map(t => 'theme-' + t));
  document.body.classList.add('theme-' + theme);

  // Update active dot highlight
  themeDots.forEach(d => d.classList.toggle('active', d.dataset.theme === theme));

  // Save to localStorage
  localStorage.setItem(THEME_KEY, theme);
}

// Click each dot
themeDots.forEach(dot => {
  dot.addEventListener('click', () => applyTheme(dot.dataset.theme));
});

// Restore saved theme on load
applyTheme(localStorage.getItem(THEME_KEY) || 'blue');


/* ============================================================
   2. MOBILE MENU
============================================================ */
const menuToggle = document.getElementById('menu-toggle');
const navMobile  = document.getElementById('nav-mobile');

function toggleMenu() {
  const isOpen = navMobile.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

// Expose to HTML onclick
window.toggleMenu = toggleMenu;

// Close on outside click
document.addEventListener('click', e => {
  if (!e.target.closest('#navbar') && navMobile.classList.contains('open')) {
    navMobile.classList.remove('open');
    menuToggle.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// Close on ESC key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    navMobile.classList.remove('open');
    menuToggle.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// Close after selecting a mobile link
document.querySelectorAll('#nav-mobile a').forEach(link => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('open');
    menuToggle.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Wire hamburger button
if (menuToggle) {
  menuToggle.addEventListener('click', toggleMenu);
}


/* ============================================================
   3. NAVBAR SCROLL SHRINK
============================================================ */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });


/* ============================================================
   4. ACTIVE NAV LINK HIGHLIGHT
============================================================ */
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});


/* ============================================================
   5. COUNTER ANIMATION (Stats in Hero)
      - Counts up from 0 to target number
      - Triggered once when stats bar enters the viewport
============================================================ */
function animateCounter(el, target, duration = 1800) {
  let start     = 0;
  const step    = target / (duration / 16); // ~60fps
  const timer   = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start).toLocaleString();
    }
  }, 16);
}

// Use IntersectionObserver so counters only fire when visible
const counterEls = document.querySelectorAll('.stat-num[data-target]');

if (counterEls.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target, 10);
        animateCounter(el, target);
        observer.unobserve(el); // run only once
      }
    });
  }, { threshold: 0.3 });

  counterEls.forEach(el => observer.observe(el));
}


/* ============================================================
   6. HERO SEARCH
      - Basic validation + logs result (ready for back-end)
============================================================ */
const btnSearch       = document.getElementById('btn-search');
const searchSpecialty = document.getElementById('search-specialty');
const searchName      = document.getElementById('search-name');

if (btnSearch) {
  btnSearch.addEventListener('click', () => {
    const specialty = searchSpecialty ? searchSpecialty.value.trim() : '';
    const name      = searchName      ? searchName.value.trim()      : '';

    if (!specialty && !name) {
      // Simple shake feedback if nothing entered
      btnSearch.style.transform = 'translateX(-6px)';
      setTimeout(() => { btnSearch.style.transform = 'translateX(6px)'; },  80);
      setTimeout(() => { btnSearch.style.transform = 'translateX(0)';    }, 160);
      return;
    }

    // Navigate to Find a Doctor page with search params
    const params = new URLSearchParams();
    if (specialty) params.set("specialty", specialty);
    if (name) params.set("name", name);
    window.location.href = "../find doc page/doc.html?" + params.toString();
  });
}
/* =========================
   LOGIN SYSTEM (HOME PAGE)
========================= */

const currentUser = localStorage.getItem("currentUser");

const welcomeUser = document.getElementById("welcomeUser");
const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");
const logoutBtn = document.getElementById("logoutBtn");

if (currentUser) {

  // user logged in
  welcomeUser.style.display = "inline";
  welcomeUser.textContent = "👋 Hello, " + currentUser;

  if(loginBtn) loginBtn.style.display = "none";
  if(registerBtn) registerBtn.style.display = "none";
  if(logoutBtn) logoutBtn.style.display = "inline-block";

 }// else {

//   // مش عامل login → رجعه
//   window.location.href = "../login page/login.html";
// }

// logout
if (logoutBtn) logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("currentUser");
  window.location.href = "../login page/login.html";
});