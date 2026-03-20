/* =====================================================
   MUKTINATH DARSHAN TOURS & TRAVEL - Main JavaScript
   ===================================================== */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. NAVBAR: scroll effect + hamburger ── */
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    backToTop.classList.toggle('show', window.scrollY > 400);
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });

  // Close mobile nav when a link is clicked
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });

  /* ── 2. SCROLL REVEAL ── */
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => revealObserver.observe(el));

  /* ── 3. ANIMATED COUNTERS ── */
  function animateCounter(el, target, suffix = '') {
    const duration = 2000;
    const start    = performance.now();
    const run = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(run);
    };
    requestAnimationFrame(run);
  }

  const statNums = document.querySelectorAll('.stat-num');
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        animateCounter(el, target, suffix);
        statsObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => statsObserver.observe(el));

  /* ── 4. TESTIMONIALS SLIDER ── */
  const track     = document.getElementById('testimonialsTrack');
  const prevBtn   = document.getElementById('prevTestimonial');
  const nextBtn   = document.getElementById('nextTestimonial');
  if (track) {
    let currentSlide = 0;
    const cards      = track.querySelectorAll('.testimonial-card');
    let slidesVisible = getSlidesVisible();

    function getSlidesVisible() {
      if (window.innerWidth <= 640)  return 1;
      if (window.innerWidth <= 900)  return 2;
      return 3;
    }

    function maxSlide() {
      return Math.max(0, cards.length - getSlidesVisible());
    }

    function updateSlider() {
      slidesVisible = getSlidesVisible();
      const cardW   = cards[0].offsetWidth + 24;
      track.style.transform = `translateX(-${currentSlide * cardW}px)`;
    }

    prevBtn.addEventListener('click', () => {
      currentSlide = Math.max(0, currentSlide - 1);
      updateSlider();
    });
    nextBtn.addEventListener('click', () => {
      currentSlide = Math.min(maxSlide(), currentSlide + 1);
      updateSlider();
    });

    window.addEventListener('resize', updateSlider);

    // Auto-play
    setInterval(() => {
      currentSlide = currentSlide >= maxSlide() ? 0 : currentSlide + 1;
      updateSlider();
    }, 5000);
  }

  /* ── 5. LIGHTBOX ── */
  const lightbox      = document.getElementById('lightbox');
  const lightboxImg   = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.querySelector('img').src;
      lightboxImg.src = src;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  /* ── 6. CONTACT FORM ── */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('.form-submit');
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        contactForm.style.display = 'none';
        formSuccess.classList.add('show');
      }, 1200);
    });
  }

  /* ── 7. BACK TO TOP ── */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── 8. SMOOTH ACTIVE NAV HIGHLIGHT ── */
  const sections    = document.querySelectorAll('section[id]');
  const navAnchors  = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--primary)' : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

});
