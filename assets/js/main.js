/* ============================================
   IT GENIUS BD - MAIN JAVASCRIPT
   Modern IT Company Website
============================================ */

'use strict';

// ============================================
// PRELOADER
// ============================================
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 2200);
  document.body.style.overflow = 'hidden';
});

// ============================================
// NAVBAR SCROLL & ACTIVE LINKS
// ============================================
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Sticky navbar
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active nav link on scroll
  let currentSection = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });

  // Back to top
  const backToTop = document.getElementById('backToTop');
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

// ============================================
// MOBILE HAMBURGER MENU
// ============================================
const hamburger = document.getElementById('hamburger');
const navLinksMenu = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinksMenu.classList.toggle('open');
  document.body.style.overflow = navLinksMenu.classList.contains('open') ? 'hidden' : '';
});

// Close menu when nav link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinksMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !navLinksMenu.contains(e.target)) {
    hamburger.classList.remove('active');
    navLinksMenu.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ============================================
// BACK TO TOP
// ============================================
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// SMOOTH SCROLL FOR ALL ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const targetPos = target.offsetTop - offset;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  });
});

// ============================================
// COUNTER ANIMATION
// ============================================
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-count'));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, 16);
}

// Intersection Observer for counters
const counters = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
      entry.target.classList.add('counted');
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// ============================================
// AOS INITIALIZATION
// ============================================
AOS.init({
  duration: 900,
  easing: 'ease-out-cubic',
  once: true,
  offset: 60,
  disable: 'mobile'
});

// ============================================
// SWIPER TESTIMONIALS
// ============================================
const testimonialSwiper = new Swiper('.testimonial-swiper', {
  slidesPerView: 1,
  spaceBetween: 24,
  loop: true,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints: {
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 2 },
  },
});

// ============================================
// PORTFOLIO FILTER
// ============================================
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    portfolioItems.forEach(item => {
      const category = item.getAttribute('data-category');

      if (filter === 'all' || category === filter) {
        item.classList.remove('hidden');
        item.style.animation = 'fadeInUp 0.5s ease forwards';
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// ============================================
// EMAILJS CONFIGURATION
// ============================================
// Replace these with your actual EmailJS credentials
const EMAILJS_PUBLIC_KEY   = 'LaT6SReXk0L9W0nIx';    // Account > API Keys
const EMAILJS_SERVICE_ID   = 'service_v4fh41l';    // Email Services > Service ID
const EMAILJS_TEMPLATE_ID  = 'template_d84vqib';   // Email Templates > Template ID

emailjs.init(EMAILJS_PUBLIC_KEY);

// ============================================
// CONTACT FORM SUBMISSION
// ============================================
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    // Loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    const templateParams = {
      from_name : contactForm.querySelector('#name').value,
      from_email: contactForm.querySelector('#email').value,
      phone     : contactForm.querySelector('#phone').value || 'Not provided',
      service   : contactForm.querySelector('#service').value || 'Not specified',
      subject   : contactForm.querySelector('#subject').value,
      message   : contactForm.querySelector('#message').value,
    };

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
      .then(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        formSuccess.classList.add('show');
        contactForm.reset();
        setTimeout(() => formSuccess.classList.remove('show'), 6000);
      })
      .catch((error) => {
        console.error('EmailJS error:', error);
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-exclamation-circle"></i> Failed! Try again';
        setTimeout(() => { submitBtn.innerHTML = originalText; }, 3000);
      });
  });
}

// ============================================
// FOOTER YEAR
// ============================================
const yearEl = document.getElementById('currentYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ============================================
// NEWSLETTER FORM
// ============================================
const newsletterForms = document.querySelectorAll('.newsletter-form');
newsletterForms.forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    const btn = form.querySelector('button');

    if (!input.value.trim()) return;

    btn.innerHTML = '<i class="fas fa-check"></i>';
    btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
    input.value = '';

    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-paper-plane"></i>';
      btn.style.background = '';
    }, 3000);
  });

  const form2 = form;
  form2.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      form2.dispatchEvent(new Event('submit'));
    }
  });
});

// ============================================
// TYPING EFFECT FOR HERO TITLE (Optional Enhancement)
// ============================================
function typeWriter(element, text, speed = 80) {
  element.textContent = '';
  let i = 0;
  const timer = setInterval(() => {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(timer);
    }
  }, speed);
}

// ============================================
// PARALLAX HERO GLOW ON MOUSE MOVE
// ============================================
const heroSection = document.querySelector('.hero-section');
if (heroSection) {
  heroSection.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;

    const x = (clientX / innerWidth - 0.5) * 30;
    const y = (clientY / innerHeight - 0.5) * 30;

    const glow1 = document.querySelector('.hero-glow-1');
    const glow2 = document.querySelector('.hero-glow-2');

    if (glow1) glow1.style.transform = `translate(${x * 0.8}px, ${y * 0.8}px)`;
    if (glow2) glow2.style.transform = `translate(${-x * 0.5}px, ${-y * 0.5}px)`;
  });
}

// ============================================
// SERVICE CARD HOVER TILT EFFECT
// ============================================
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;

    card.style.transform = `translateY(-8px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ============================================
// SCROLL PROGRESS INDICATOR
// ============================================
function createScrollProgress() {
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(135deg, #6366f1, #06b6d4);
    z-index: 9999;
    transition: width 0.1s ease;
    width: 0%;
  `;
  document.body.prepend(progressBar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressBar.style.width = `${progress}%`;
  });
}

createScrollProgress();

// ============================================
// FADE IN UP KEYFRAME (for portfolio filter)
// ============================================
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);

// ============================================
// TECH ITEM STAGGER ANIMATION
// ============================================
const techItems = document.querySelectorAll('.tech-item');
const techObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      techItems.forEach((item, index) => {
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateY(0)';
        }, index * 80);
      });
      techObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

if (document.querySelector('.tech-grid')) {
  techItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  });
  techObserver.observe(document.querySelector('.tech-grid'));
}

// ============================================
// INIT LOG
// ============================================
console.log('%c IT Genius ', 'background: linear-gradient(135deg, #6366f1, #06b6d4); color: white; font-size: 14px; padding: 6px 16px; border-radius: 4px; font-weight: bold;');
console.log('%c Website loaded successfully!', 'color: #06b6d4; font-size: 12px;');
