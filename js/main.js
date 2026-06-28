/**
 * main.js — Application Initialization
 * Lenis smooth scroll, custom cursor, nav, scroll progress
 */

'use strict';

/* =============================================
   LOADER
   ============================================= */
(function initLoader() {
  const loader = document.querySelector('.loader');
  const counter = document.querySelector('.loader__counter');
  if (!loader) return;

  let count = 0;
  const interval = setInterval(() => {
    count = Math.min(count + Math.floor(Math.random() * 8) + 3, 100);
    if (counter) counter.textContent = count + '%';
    if (count >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('exit');
        loader.addEventListener('animationend', () => {
          loader.remove();
          document.body.classList.remove('page-loading');
          // Trigger hero animations after load
          window.dispatchEvent(new CustomEvent('appReady'));
        }, { once: true });
      }, 300);
    }
  }, 40);
})();

/* =============================================
   SMOOTH SCROLL — Lenis
   ============================================= */
let lenis;

(function initSmoothScroll() {
  // Dynamically load Lenis
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/dist/lenis.min.js';
  script.onload = () => {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Stop lenis on mobile (let native scroll handle it)
    if (window.innerWidth <= 480) {
      lenis.destroy();
    }
  };
  document.head.appendChild(script);
})();

/* =============================================
   CUSTOM CURSOR
   ============================================= */
(function initCursor() {
  if (window.innerWidth <= 480) return;

  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  // Smooth follower with RAF
  function animateFollower() {
    const ease = 0.12;
    followerX += (mouseX - followerX) * ease;
    followerY += (mouseY - followerY) * ease;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover states
  const hoverEls = document.querySelectorAll(
    'a, button, .service-card, .work-card, .faq-item__header, .testimonial-dot'
  );
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  // Dark sections
  const darkSections = document.querySelectorAll('.testimonials, .cta-banner, .footer');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.body.classList.add('cursor-dark');
      } else {
        document.body.classList.remove('cursor-dark');
      }
    });
  }, { threshold: 0.3 });

  darkSections.forEach(s => observer.observe(s));

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    follower.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    follower.style.opacity = '0.6';
  });
})();

/* =============================================
   NAV — Scroll behavior & Mobile Menu
   ============================================= */
(function initNav() {
  const nav = document.querySelector('.nav');
  const menuBtn = document.querySelector('.nav__menu-btn');
  const mobileMenu = document.querySelector('.nav__mobile');
  if (!nav) return;

  // Scrolled state
  const scrollThreshold = 80;
  window.addEventListener('scroll', () => {
    if (window.scrollY > scrollThreshold) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });

  // Mobile menu toggle
  if (menuBtn && mobileMenu) {
    let isOpen = false;

    menuBtn.addEventListener('click', () => {
      isOpen = !isOpen;
      menuBtn.classList.toggle('active', isOpen);
      mobileMenu.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    mobileMenu.querySelectorAll('.nav__mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        isOpen = false;
        menuBtn.classList.remove('active');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.5, offset: -80 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();

/* =============================================
   SCROLL PROGRESS BAR
   ============================================= */
(function initScrollProgress() {
  const bar = document.querySelector('.scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / total) * 100;
    bar.style.width = progress + '%';
  }, { passive: true });
})();

/* =============================================
   HORIZONTAL GALLERY DRAG SCROLL
   ============================================= */
(function initGalleryDrag() {
  const track = document.querySelector('.work__track');
  if (!track) return;

  let isDown = false;
  let startX;
  let scrollLeft;

  track.addEventListener('mousedown', (e) => {
    isDown = true;
    track.style.cursor = 'grabbing';
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
  });

  document.addEventListener('mouseup', () => {
    isDown = false;
    track.style.cursor = 'none';
  });

  track.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 2;
    track.scrollLeft = scrollLeft - walk;
  });

  // Touch support
  let touchStartX;
  let touchScrollLeft;

  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].pageX;
    touchScrollLeft = track.scrollLeft;
  }, { passive: true });

  track.addEventListener('touchmove', (e) => {
    const x = e.touches[0].pageX;
    const walk = (touchStartX - x) * 1.5;
    track.scrollLeft = touchScrollLeft + walk;
  }, { passive: true });

  // Make outer container scroll horizontally
  const outer = document.querySelector('.work__track-outer');
  if (outer) {
    outer.style.overflowX = 'auto';
    outer.style.scrollbarWidth = 'none';
    outer.style.msOverflowStyle = 'none';
  }
})();

/* =============================================
   TESTIMONIAL ROTATOR
   ============================================= */
(function initTestimonials() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  if (!slides.length) return;

  let current = 0;
  let timer;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
  }

  function start() {
    timer = setInterval(() => goTo(current + 1), 5000);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(timer);
      goTo(i);
      start();
    });
  });

  // Init
  goTo(0);
  start();
})();

/* =============================================
   FAQ ACCORDION
   ============================================= */
(function initFaq() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const header = item.querySelector('.faq-item__header');
    header?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all
      items.forEach(i => i.classList.remove('open'));
      // Toggle current
      if (!isOpen) item.classList.add('open');
    });
  });
})();

/* =============================================
   MAGNETIC BUTTONS
   ============================================= */
(function initMagnetic() {
  if (window.innerWidth <= 768) return;

  const magnets = document.querySelectorAll('.btn--primary, .btn--ghost');
  magnets.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.25;
      const dy = (e.clientY - cy) * 0.25;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
})();

/* =============================================
   COUNTER ANIMATION
   ============================================= */
window.animateCounters = function() {
  const counters = document.querySelectorAll('.intro__stat-number[data-target]');
  counters.forEach(counter => {
    const target = parseFloat(counter.dataset.target);
    const suffix = counter.dataset.suffix || '';
    const duration = 2000;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const value = target * ease;

      if (Number.isInteger(target)) {
        counter.textContent = Math.round(value) + suffix;
      } else {
        counter.textContent = value.toFixed(1) + suffix;
      }

      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  });
};
