/**
 * animations.js — GSAP ScrollTrigger Sequences
 * All scroll-driven animations for the luxury landing page
 */

'use strict';

/* =============================================
   WAIT FOR APP READY
   ============================================= */
function initGSAPAnimations() {
  // Register ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  /* ==========================================
     HERO ANIMATIONS (triggered after loader)
     ========================================== */
  function initHero() {
    const tl = gsap.timeline({ delay: 0.1 });

    // Hero text line reveal
    tl.to('.hero__title .line-inner', {
      y: 0,
      duration: 1.2,
      ease: 'expo.out',
      stagger: 0.08,
    })
    .from('.hero__eyebrow', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'expo.out',
    }, '-=0.8')
    .from('.hero__subtitle', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'expo.out',
    }, '-=0.6')
    .from('.hero__ctas', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'expo.out',
    }, '-=0.5')
    .from('.hero__scroll-indicator', {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
    }, '-=0.2');

    // Hero bg parallax (works for both video and img fallback)
    gsap.to('.hero__bg img, .hero__video', {
      y: '25%',
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });
  }

  /* ==========================================
     INTRO / MANIFESTO
     ========================================== */
  function initIntro() {
    // Word-by-word reveal for intro text
    const introText = document.querySelector('.intro__text');
    if (introText) {
      // Split into words
      const words = introText.querySelectorAll('.word-inner');
      if (words.length) {
        gsap.to(words, {
          y: 0,
          duration: 0.8,
          ease: 'expo.out',
          stagger: 0.04,
          scrollTrigger: {
            trigger: introText,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        });
      }
    }

    // Stats counter
    ScrollTrigger.create({
      trigger: '.intro__stats',
      start: 'top 80%',
      once: true,
      onEnter: () => window.animateCounters?.(),
    });

    // Stats reveal
    gsap.from('.intro__stat', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'expo.out',
      stagger: 0.15,
      scrollTrigger: {
        trigger: '.intro__stats',
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      }
    });
  }

  /* ==========================================
     SERVICES
     ========================================== */
  function initServices() {
    // Section header reveal
    gsap.from('.services__header .t-section', {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.services__header',
        start: 'top 80%',
      }
    });

    // Service cards stagger
    gsap.from('.service-card', {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: 'expo.out',
      stagger: 0.1,
      scrollTrigger: {
        trigger: '.services__grid',
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      }
    });
  }

  /* ==========================================
     GALLERY PARALLAX
     ========================================== */
  function initGallery() {
    // Section header
    gsap.from(['.work__header .t-section', '.work__header .work__scroll-hint'], {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'expo.out',
      stagger: 0.15,
      scrollTrigger: {
        trigger: '.work__header',
        start: 'top 85%',
      }
    });

    // Work cards
    gsap.from('.work-card', {
      opacity: 0,
      x: 40,
      duration: 0.9,
      ease: 'expo.out',
      stagger: 0.12,
      scrollTrigger: {
        trigger: '.work__track',
        start: 'top 85%',
      }
    });
  }

  /* ==========================================
     PROCESS — Animated line fill
     ========================================== */
  function initProcess() {
    const steps = document.querySelectorAll('.process-step');
    const lineFill = document.querySelector('.process__line-fill');

    // Header reveal
    gsap.from('.process__header .t-section', {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.process__header',
        start: 'top 80%',
      }
    });

    steps.forEach((step, i) => {
      // Dot activate
      ScrollTrigger.create({
        trigger: step,
        start: 'top 60%',
        end: 'bottom 60%',
        onEnter: () => {
          steps.forEach((s, j) => {
            s.classList.toggle('past', j < i);
            s.classList.toggle('active', j === i);
          });
        },
        onEnterBack: () => {
          steps.forEach((s, j) => {
            s.classList.toggle('past', j < i);
            s.classList.toggle('active', j === i);
          });
        }
      });

      // Step content reveal
      gsap.from(step.querySelectorAll('.process-step__num, .process-step__title, .process-step__desc, .process-step__detail'), {
        opacity: 0,
        x: 30,
        duration: 0.8,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: step,
          start: 'top 75%',
        }
      });
    });

    // Line fill animation
    if (lineFill) {
      gsap.to(lineFill, {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: '.process__steps',
          start: 'top 70%',
          end: 'bottom 50%',
          scrub: 1,
        }
      });
    }
  }

  /* ==========================================
     MATERIALS — Parallax image
     ========================================== */
  function initMaterials() {
    const img = document.querySelector('.materials__img-col img, .materials__video');

    if (img) {
      gsap.to(img, {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.materials__img-col',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });
    }

    // Badge rotation
    gsap.to('.materials__img-badge', {
      rotation: -360,
      ease: 'none',
      scrollTrigger: {
        trigger: '.materials',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2,
      }
    });

    // Text col reveal
    gsap.from([
      '.materials__overline',
      '.materials__title',
      '.materials__body',
    ], {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'expo.out',
      stagger: 0.12,
      scrollTrigger: {
        trigger: '.materials__text-col',
        start: 'top 80%',
      }
    });

    // List items
    gsap.from('.materials__list-item', {
      opacity: 0,
      x: 20,
      duration: 0.7,
      ease: 'expo.out',
      stagger: 0.08,
      scrollTrigger: {
        trigger: '.materials__list',
        start: 'top 80%',
      }
    });

    // Image reveal
    gsap.from('.materials__img-col', {
      clipPath: 'inset(0 100% 0 0)',
      duration: 1.4,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.materials__img-col',
        start: 'top 80%',
      }
    });
  }

  /* ==========================================
     TESTIMONIALS
     ========================================== */
  function initTestimonialsAnim() {
    gsap.from('.testimonials__label', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.testimonials',
        start: 'top 80%',
      }
    });
  }

  /* ==========================================
     FAQ
     ========================================== */
  function initFaqAnim() {
    gsap.from('.faq__sidebar .t-section', {
      opacity: 0,
      x: -30,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.faq',
        start: 'top 80%',
      }
    });

    gsap.from('.faq-item', {
      opacity: 0,
      y: 20,
      duration: 0.7,
      ease: 'expo.out',
      stagger: 0.08,
      scrollTrigger: {
        trigger: '.faq__items',
        start: 'top 80%',
      }
    });
  }

  /* ==========================================
     CTA BANNER
     ========================================== */
  function initCtaBanner() {
    // Parallax
    gsap.to('.cta-banner__bg img, .cta-banner__video', {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: '.cta-banner',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      }
    });

    // Content reveal
    gsap.from([
      '.cta-banner__eyebrow',
      '.cta-banner__title',
      '.cta-banner__subtitle',
      '.cta-banner__actions',
    ], {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.12,
      scrollTrigger: {
        trigger: '.cta-banner__content',
        start: 'top 75%',
      }
    });
  }

  /* ==========================================
     FOOTER
     ========================================== */
  function initFooterAnim() {
    gsap.from('.footer__top > *', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'expo.out',
      stagger: 0.1,
      scrollTrigger: {
        trigger: '.footer__top',
        start: 'top 85%',
      }
    });
  }

  /* ==========================================
     GENERIC SECTION TITLES
     ========================================== */
  function initGenericReveals() {
    gsap.utils.toArray('.reveal-up').forEach(el => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        }
      });
    });

    gsap.utils.toArray('.reveal-fade').forEach(el => {
      gsap.to(el, {
        opacity: 1,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        }
      });
    });
  }

  /* ==========================================
     INIT ALL
     ========================================== */
  window.addEventListener('appReady', () => {
    initHero();
  });

  // Fallback in case loader finishes before this script
  if (!document.querySelector('.loader')) {
    initHero();
  }

  initIntro();
  initServices();
  initGallery();
  initProcess();
  initMaterials();
  initTestimonialsAnim();
  initFaqAnim();
  initCtaBanner();
  initFooterAnim();
  initGenericReveals();

  // Refresh on images load
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
}

/* =============================================
   GSAP READY CHECK
   ============================================= */
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  initGSAPAnimations();
} else {
  document.addEventListener('DOMContentLoaded', () => {
    // Poll for GSAP
    const check = setInterval(() => {
      if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        clearInterval(check);
        initGSAPAnimations();
      }
    }, 50);
  });
}
