document.addEventListener('DOMContentLoaded', function () {
  /* ---------- Mobile navigation ---------- */
  var navToggle = document.getElementById('navToggle');
  var navMenu = document.getElementById('navMenu');
  var navbar = document.getElementById('navbar');

  function closeMobileMenu() {
    if (navMenu && navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
    }
    if (navToggle) {
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var open = navMenu.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    navMenu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        closeMobileMenu();
      }
    });
  }

  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll('.stat-num');

  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var duration = 1600;
    var start = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  if (counters.length) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach(function (c) {
      counterObserver.observe(c);
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealTargets = document.querySelectorAll(
    '.stat, .level-card, .feature-box, .gallery-item, .testimonial-card, .cta-section > .container'
  );

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealTargets.forEach(function (el) {
      el.classList.add('reveal');
      revealObserver.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ---------- Hide navbar on scroll down, show on scroll up ---------- */
  var lastScrollY = window.scrollY;
  var ticking = false;

  function handleScroll() {
    var currentScrollY = window.scrollY;

    if (navbar) {
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        navbar.classList.add('nav-hidden');
      } else {
        navbar.classList.remove('nav-hidden');
      }
    }

    var backToTop = document.getElementById('backToTop');
    if (backToTop) {
      if (currentScrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }

    closeMobileMenu();
    lastScrollY = currentScrollY;
    ticking = false;
  }

  window.addEventListener(
    'scroll',
    function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          handleScroll();
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  /* ---------- Back to top ---------- */
  var backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Contact form ---------- */
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = contactForm.querySelector('button[type="submit"]');
      var originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;

      var formData = new FormData(contactForm);

      fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      }).then(function (response) {
        if (response.ok) {
          btn.textContent = 'Message Sent!';
          contactForm.reset();
        } else {
          response.json().then(function (data) {
            if (Object.hasOwn(data, 'errors')) {
              btn.textContent = 'Oops! ' + data.errors.map(function (e) { return e.message; }).join(', ');
            } else {
              btn.textContent = 'Oops! Something went wrong.';
            }
          });
        }
        btn.disabled = false;
        setTimeout(function () { btn.textContent = originalText; }, 3000);
      }).catch(function () {
        btn.textContent = 'Network error. Try again.';
        btn.disabled = false;
        setTimeout(function () { btn.textContent = originalText; }, 3000);
      });
    });
  }

  /* ---------- Testimonial carousel ---------- */
  var track = document.querySelector('.testimonial-track');
  var prevBtn = document.querySelector('.carousel-btn.prev');
  var nextBtn = document.querySelector('.carousel-btn.next');

  if (track && prevBtn && nextBtn) {
    var cardWidth = track.querySelector('.testimonial-card').offsetWidth;
    var gap = 18;

    prevBtn.addEventListener('click', function () {
      track.scrollBy({ left: -(cardWidth + gap), behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', function () {
      track.scrollBy({ left: cardWidth + gap, behavior: 'smooth' });
    });

    window.addEventListener('resize', function () {
      cardWidth = track.querySelector('.testimonial-card').offsetWidth;
    });
  }

  /* ---------- FAQ accordion ---------- */
  var faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      var answer = btn.nextElementSibling;
      var toggle = btn.querySelector('.faq-toggle');

      faqQuestions.forEach(function (other) {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          var oAnswer = other.nextElementSibling;
          var oToggle = other.querySelector('.faq-toggle');
          if (oAnswer) oAnswer.hidden = true;
          if (oToggle) oToggle.textContent = '+';
        }
      });

      btn.setAttribute('aria-expanded', !expanded);
      if (answer) answer.hidden = expanded;
      if (toggle) toggle.textContent = expanded ? '+' : '–';
    });
  });
});
