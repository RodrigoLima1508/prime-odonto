(function () {
  'use strict';

  /* ------------------------------------------
     Header scroll effect
     ------------------------------------------ */
  const header = document.getElementById('header');
  let lastScroll = 0;

  function updateHeader() {
    const scrollY = window.scrollY;
    if (scrollY > 60) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
    lastScroll = scrollY;
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* ------------------------------------------
     Mobile menu
     ------------------------------------------ */
  const menuBtn = document.getElementById('menuBtn');
  const navClose = document.getElementById('navClose');
  const nav = document.getElementById('nav');
  const navLinks = nav.querySelectorAll('.header__nav-link');

  function openMenu() {
    nav.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    nav.classList.remove('active');
    document.body.style.overflow = '';
  }

  menuBtn.addEventListener('click', openMenu);
  navClose.addEventListener('click', closeMenu);

  navLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', function (e) {
    if (nav.classList.contains('active') && !nav.contains(e.target) && !menuBtn.contains(e.target)) {
      closeMenu();
    }
  });

  /* ------------------------------------------
     Scroll-triggered animations (Intersection Observer)
     ------------------------------------------ */
  const animateElements = document.querySelectorAll(
    '.about__content, .about__image, .specialty-card, .team-card, .diff-card, .testimonial-card, .faq-item'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    animateElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    animateElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ------------------------------------------
     Counter animation for stats
     ------------------------------------------ */
  var statObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var target = parseInt(el.getAttribute('data-count'), 10);
          animateCounter(el, target);
          statObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  var statNumbers = document.querySelectorAll('.about__stat-number');
  statNumbers.forEach(function (el) {
    statObserver.observe(el);
  });

  function animateCounter(el, target) {
    var duration = 1500;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var current = Math.floor(progress * target);
      el.textContent = current;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(step);
  }

  /* ------------------------------------------
     FAQ Accordion
     ------------------------------------------ */
  var faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    var question = item.querySelector('.faq-item__question');
    question.addEventListener('click', function () {
      var isActive = item.classList.contains('active');
      faqItems.forEach(function (other) {
        other.classList.remove('active');
      });
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  /* ------------------------------------------
     Smooth scroll for navigation links
     ------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var headerOffset = 80;
        var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth',
        });
      }
    });
  });

  /* ------------------------------------------
     Contact form
     ------------------------------------------ */
  var contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var btn = this.querySelector('.contact__form-btn');
      var originalText = btn.textContent;
      btn.textContent = 'Mensagem enviada!';
      btn.disabled = true;
      btn.style.opacity = '0.7';

      setTimeout(function () {
        btn.textContent = originalText;
        btn.disabled = false;
        btn.style.opacity = '1';
        contactForm.reset();
      }, 3000);
    });
  }
})();