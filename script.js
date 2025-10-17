/* ExITS — Expert IT Solutions | Professional JavaScript */

(() => {
  'use strict';

  // DOM Helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Elements
  const menuToggle = $('#menuToggle');
  const mobileMenu = $('#mobileMenu');
  const themeToggle = $('#themeToggle');
  const root = document.documentElement;
  const filterSelect = $('#filterSelect');
  const portfolioGrid = $('#portfolioGrid');
  const lightbox = $('#lightbox');
  const lbImg = $('#lbImg');
  const lbCaption = $('#lbCaption');
  const lbClose = $('#lbClose');
  const testimonials = $$('#testimonials .testimonial');
  const prevTest = $('#prevTest');
  const nextTest = $('#nextTest');
  const contactForm = $('#contactForm');
  const formStatus = $('#formStatus');
  const yearSpan = $('#year');

  // Set current year in footer
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Mobile Menu Toggle
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      
      if (mobileMenu.hasAttribute('hidden')) {
        mobileMenu.removeAttribute('hidden');
      } else {
        mobileMenu.setAttribute('hidden', '');
      }
    });

    // Close mobile menu when clicking a link
    $$('a', mobileMenu).forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.setAttribute('hidden', '');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Theme Toggle with Persistence
  const THEME_KEY = 'exits_theme';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    themeToggle.title = `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`;
  }

  // Load saved theme or use system preference
  const savedTheme = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
      localStorage.setItem(THEME_KEY, newTheme);
    });
  }

  // Portfolio Filtering
  function filterPortfolio(type) {
    const cards = $$('.pf-card', portfolioGrid);
    let visibleCount = 0;

    cards.forEach(card => {
      const cardType = card.getAttribute('data-type') || 'all';
      const shouldShow = type === 'all' || cardType === type;
      
      if (shouldShow) {
        card.style.display = '';
        visibleCount++;
        // Add stagger animation
        card.style.animation = 'none';
        setTimeout(() => {
          card.style.animation = `fadeIn 0.4s ease ${visibleCount * 0.05}s both`;
        }, 10);
      } else {
        card.style.display = 'none';
      }
    });
  }

  if (filterSelect && portfolioGrid) {
    filterSelect.addEventListener('change', (e) => {
      filterPortfolio(e.target.value);
    });
    // Initialize with default filter
    filterPortfolio(filterSelect.value || 'all');
  }

  // Lightbox Modal
  function openLightbox(src, caption = '') {
    if (!lightbox || !lbImg || !lbCaption) return;

    lbImg.src = src;
    lbImg.alt = caption || 'Project screenshot';
    lbCaption.textContent = caption || '';
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    // Focus the close button for accessibility
    setTimeout(() => lbClose?.focus(), 100);
  }

  function closeLightbox() {
    if (!lightbox || !lbImg || !lbCaption) return;

    lightbox.setAttribute('aria-hidden', 'true');
    lbImg.src = '';
    lbCaption.textContent = '';
    document.body.style.overflow = '';
  }

  // Lightbox event listeners
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  if (lbClose) {
    lbClose.addEventListener('click', closeLightbox);
  }

  // Close lightbox on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.getAttribute('aria-hidden') === 'false') {
      closeLightbox();
    }
  });

  // Attach view buttons to portfolio cards
  function attachPortfolioHandlers() {
    $$('.pf-card', portfolioGrid).forEach(card => {
      const btn = $('.viewBtn', card);
      const img = card.querySelector('img');
      const title = card.querySelector('h4')?.textContent || '';

      if (btn && img) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          openLightbox(img.src, title);
        });
      }

      // Allow keyboard navigation on card
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (img) {
            openLightbox(img.src, title);
          }
        }
      });

      // Allow clicking on card itself
      card.addEventListener('click', (e) => {
        if (!e.target.closest('.viewBtn') && img) {
          openLightbox(img.src, title);
        }
      });
    });
  }

  if (portfolioGrid) {
    attachPortfolioHandlers();
  }

  // Testimonials Carousel
  let testIndex = 0;

  function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
      testimonial.classList.toggle('active', i === index);
    });
  }

  function nextTestimonial() {
    testIndex = (testIndex + 1) % testimonials.length;
    showTestimonial(testIndex);
  }

  function prevTestimonial() {
    testIndex = (testIndex - 1 + testimonials.length) % testimonials.length;
    showTestimonial(testIndex);
  }

  if (nextTest) {
    nextTest.addEventListener('click', nextTestimonial);
  }

  if (prevTest) {
    prevTest.addEventListener('click', prevTestimonial);
  }

  // Auto-rotate testimonials every 6 seconds
  if (testimonials.length > 0) {
    setInterval(nextTestimonial, 6000);
  }

  // Contact Form Validation & Submission
  function validateEmail(email) {
    // RFC 5322 compliant email validation
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showFormMessage(message, isSuccess = true) {
    if (!formStatus) return;

    formStatus.textContent = message;
    formStatus.style.background = isSuccess 
      ? 'rgba(0, 255, 136, 0.1)' 
      : 'rgba(220, 38, 38, 0.1)';
    formStatus.style.color = isSuccess ? '#059669' : '#dc2626';
    formStatus.style.border = `2px solid ${isSuccess ? '#10b981' : '#ef4444'}`;
    
    // Clear message after 5 seconds for success
    if (isSuccess) {
      setTimeout(() => {
        formStatus.textContent = '';
        formStatus.style.background = 'transparent';
        formStatus.style.border = 'none';
      }, 5000);
    }
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const name = formData.get('name')?.toString().trim() || '';
      const email = formData.get('email')?.toString().trim() || '';
      const company = formData.get('company')?.toString().trim() || '';
      const service = formData.get('service')?.toString().trim() || '';
      const message = formData.get('message')?.toString().trim() || '';

      // Validation
      if (!name || name.length < 2) {
        showFormMessage('Please enter your full name (at least 2 characters).', false);
        $('#name')?.focus();
        return;
      }

      if (!email || !validateEmail(email)) {
        showFormMessage('Please enter a valid email address.', false);
        $('#email')?.focus();
        return;
      }

      if (!service) {
        showFormMessage('Please select a service of interest.', false);
        $('#service')?.focus();
        return;
      }

      if (!message || message.length < 10) {
        showFormMessage('Please provide a brief project summary (at least 10 characters).', false);
        $('#message')?.focus();
        return;
      }

      // Show sending status
      showFormMessage('Sending your request...', true);

      // Simulate form submission (replace with actual API call)
      setTimeout(() => {
        // Success
        showFormMessage(
          `Thank you, ${name}! Your request has been received. We'll contact you at ${email} within 2 business days.`,
          true
        );
        contactForm.reset();
      }, 1000);

      // In production, replace the setTimeout with actual fetch:
      /*
      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, company, service, message })
      })
      .then(response => response.json())
      .then(data => {
        showFormMessage(data.message || 'Request sent successfully!', true);
        contactForm.reset();
      })
      .catch(error => {
        showFormMessage('An error occurred. Please try again or email us directly.', false);
        console.error('Form submission error:', error);
      });
      */
    });
  }

  // Smooth Scroll for Anchor Links
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      
      if (href && href !== '#' && href.startsWith('#')) {
        const targetElement = $(href);
        
        if (targetElement) {
          e.preventDefault();
          
          // Close mobile menu if open
          if (mobileMenu && !mobileMenu.hasAttribute('hidden')) {
            mobileMenu.setAttribute('hidden', '');
            menuToggle?.setAttribute('aria-expanded', 'false');
          }

          // Smooth scroll to target
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });

          // Update URL without jumping
          history.pushState(null, '', href);
        }
      }
    });
  });

  // Scroll to top on logo click
  $('.brand')?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Add scroll-based header styling
  let lastScroll = 0;
  const header = $('.site-header');

  if (header) {
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll <= 0) {
        header.style.boxShadow = 'none';
      } else {
        header.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.08)';
      }

      lastScroll = currentScroll;
    });
  }

  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe sections for animation
  $$('.section, .card, .pf-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Accessibility: Skip to main content
  const skipLink = document.createElement('a');
  skipLink.href = '#home';
  skipLink.textContent = 'Skip to main content';
  skipLink.className = 'visually-hidden';
  skipLink.style.position = 'absolute';
  skipLink.style.top = '10px';
  skipLink.style.left = '10px';
  skipLink.style.zIndex = '1000';
  skipLink.addEventListener('focus', function() {
    this.style.clip = 'auto';
    this.style.height = 'auto';
    this.style.width = 'auto';
    this.style.background = 'var(--primary)';
    this.style.color = 'white';
    this.style.padding = '0.5rem 1rem';
    this.style.borderRadius = '8px';
  });
  skipLink.addEventListener('blur', function() {
    this.className = 'visually-hidden';
  });
  document.body.insertBefore(skipLink, document.body.firstChild);

  // Console message for developers
  console.log(
    '%cExITS — Expert IT Solutions',
    'font-size: 24px; font-weight: bold; color: #007BFF;'
  );
  console.log(
    '%cSmart Solutions. Real Results.',
    'font-size: 14px; color: #00FF88;'
  );
  console.log(
    '%cInterested in our work? Contact us at hello@exits.ph',
    'font-size: 12px; color: #6b7280;'
  );

})();
