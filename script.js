/* ============================================
   AIKIDO DOJO - SCRIPT.JS
   Animations, Interactions & Form Handling
   ============================================ */

'use strict';

// =============================================
// NAVBAR - Scroll behavior & mobile menu
// =============================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  navLinks.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-label', isOpen ? 'Menu schließen' : 'Menu öffnen');
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close mobile menu when clicking a nav link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  }
});


// =============================================
// SMOOTH PARALLAX on sections
// =============================================
const heroBg = document.getElementById('hero-bg');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (heroBg && scrollY < window.innerHeight) {
    heroBg.style.transform = `translateY(${scrollY * 0.25}px) scale(1)`;
  }
}, { passive: true });


// =============================================
// INTERSECTION OBSERVER – Scroll animations
// =============================================
const revealElements = document.querySelectorAll('.reveal-fade, .reveal-up');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px',
  }
);

revealElements.forEach(el => revealObserver.observe(el));


// =============================================
// FAQ ACCORDION
// =============================================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const btn = item.querySelector('.faq-question');
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    // Close all open items
    faqItems.forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });

    // Toggle clicked item
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});


// =============================================
// COUNTER ANIMATION (Stats in hero)
// =============================================
function animateCounter(el, target, suffix = '', duration = 1800) {
  let start = null;
  const startVal = 0;

  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3); // easeOutCubic
    const current = Math.floor(ease * target);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

// Trigger counters when hero stats become visible
const statNums = document.querySelectorAll('.stat-num');
const statsData = [
  { el: statNums[0], target: 25,  suffix: '+' },
  { el: statNums[1], target: 300, suffix: '+' },
  { el: statNums[2], target: 12,  suffix: '+' },
];

let countersStarted = false;

const counterObserver = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting && !countersStarted) {
      countersStarted = true;
      statsData.forEach(({ el, target, suffix }) => {
        setTimeout(() => animateCounter(el, target, suffix), 600);
      });
      counterObserver.disconnect();
    }
  },
  { threshold: 0.5 }
);

if (statNums.length > 0) {
  counterObserver.observe(statNums[0].closest('.hero-stats'));
}


// =============================================
// FORM SUBMISSION HANDLER
// =============================================
function handleFormSubmit() {
  const name  = document.getElementById('form-name').value.trim();
  const email = document.getElementById('form-email').value.trim();

  if (!name) {
    shakeInput(document.getElementById('form-name'));
    return;
  }
  if (!email || !isValidEmail(email)) {
    shakeInput(document.getElementById('form-email'));
    return;
  }

  // Show success modal
  showModal();

  // Reset form
  document.getElementById('form-name').value = '';
  document.getElementById('form-email').value = '';
  document.getElementById('form-phone').value = '';
  document.getElementById('form-time').value = '';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakeInput(input) {
  input.style.borderColor = '#9b1a2a';
  input.style.animation = 'shake 0.4s ease';
  input.addEventListener('animationend', () => {
    input.style.animation = '';
  }, { once: true });
  input.focus();
}

// Add shake keyframe dynamically
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-6px); }
  40%, 80% { transform: translateX(6px); }
}`;
document.head.appendChild(shakeStyle);

// Allow Enter key on form
document.querySelectorAll('.form-input').forEach(input => {
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') handleFormSubmit();
  });
});


// =============================================
// MODAL
// =============================================
function showModal() {
  document.getElementById('success-modal').classList.add('show');
  document.getElementById('modal-backdrop').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('success-modal').classList.remove('show');
  document.getElementById('modal-backdrop').classList.remove('show');
  document.body.style.overflow = '';
}

// Close modal on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});


// =============================================
// ACTIVE NAV LINK on scroll
// =============================================
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-link');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinksAll.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === '#' + entry.target.id
          );
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(section => navObserver.observe(section));

// Add active link styles
const activeLinkStyle = document.createElement('style');
activeLinkStyle.textContent = `
.nav-link.active {
  color: #fff !important;
}
.nav-link.active::after {
  transform: scaleX(1) !important;
}`;
document.head.appendChild(activeLinkStyle);


// =============================================
// GALLERY – Lightbox hover polish
// =============================================
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('mouseenter', () => {
    item.style.zIndex = '2';
  });
  item.addEventListener('mouseleave', () => {
    item.style.zIndex = '';
  });
});


// =============================================
// SMOOTH CTA button ripple effect
// =============================================
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const circle = document.createElement('span');
    const diameter = Math.max(this.clientWidth, this.clientHeight);
    const radius = diameter / 2;
    const rect = this.getBoundingClientRect();

    circle.style.cssText = `
      position: absolute;
      width: ${diameter}px;
      height: ${diameter}px;
      left: ${e.clientX - rect.left - radius}px;
      top:  ${e.clientY - rect.top  - radius}px;
      background: rgba(255,255,255,0.2);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.55s ease-out forwards;
      pointer-events: none;
    `;

    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  });
});

// Add ripple keyframe
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
@keyframes ripple {
  to { transform: scale(2.5); opacity: 0; }
}`;
document.head.appendChild(rippleStyle);


// =============================================
// INITIAL PAGE LOAD FADE-IN
// =============================================
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';

  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });

  // Trigger hero animations immediately
  document.querySelectorAll('.hero .reveal-fade, .hero .reveal-up').forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('visible');
    }, 100 + i * 80);
  });
});
