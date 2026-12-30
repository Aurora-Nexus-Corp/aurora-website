// Aurora Nexus Marketing Site — Interactive Behaviors
// Works alongside vendor/aurora/aurora.min.js (theme toggle, accessible dropdown menus, dialogs).

document.addEventListener('DOMContentLoaded', function () {
  var mobileToggle = document.querySelector('.mobile-toggle');
  var navLinks = document.querySelector('.nav-links');
  var header = document.querySelector('.site-header');

  // Mobile navigation drawer toggle
  function setMobileMenu(open) {
    if (!mobileToggle || !navLinks) return;
    navLinks.classList.toggle('is-open', open);
    mobileToggle.setAttribute('aria-expanded', String(open));
  }

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.contains('is-open');
      setMobileMenu(!isOpen);
    });

    // Close menu when navigating to a real page link (not dropdown triggers)
    navLinks.querySelectorAll('a[href]').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 768) {
          setMobileMenu(false);
        }
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navLinks.classList.contains('is-open')) {
        setMobileMenu(false);
        mobileToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768 && navLinks.classList.contains('is-open')) {
        setMobileMenu(false);
      }
    });
  }

  // Header elevation on scroll via CSS class (never inline styles)
  if (header) {
    var updateHeaderShadow = function () {
      header.classList.toggle('scrolled', window.scrollY > 16);
    };
    updateHeaderShadow();
    window.addEventListener('scroll', updateHeaderShadow, { passive: true });
  }

  // Smooth scroll for in-page anchor links
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (event) {
      var href = this.getAttribute('href');
      if (!href || href === '#') return;
      var target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      var headerOffset = header ? header.offsetHeight + 16 : 80;
      var top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({
        top: top,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  });

  // Contact form handling with accessible inline validation & feedback
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    var params = new URLSearchParams(window.location.search);
    var preselectedInterest = params.get('interest');
    if (preselectedInterest === 'nexus-erp') {
      preselectedInterest = 'integrator-os';
    }
    var interestSelect = contactForm.querySelector('select[name="interest"]');
    var manufacturerFields = document.getElementById('manufacturer-fields');
    var catalogUrlInput = document.getElementById('catalogUrl');
    var requestBadgeInput = document.getElementById('requestBadge');
    var formHeading = document.getElementById('contact-card-heading');
    var companyLabel = document.getElementById('company-label');
    var companyInput = document.getElementById('company');
    var messageInput = document.getElementById('message');
    var submitBtnEl = document.getElementById('contact-submit-btn');
    var subjectInput = contactForm.querySelector('input[name="_subject"]');

    var defaultCopy = {
      heading: formHeading ? formHeading.textContent : 'Request beta access',
      companyLabel: companyLabel ? companyLabel.textContent : 'Organization name',
      companyPlaceholder: companyInput ? companyInput.getAttribute('placeholder') || '' : '',
      messagePlaceholder: messageInput ? messageInput.getAttribute('placeholder') || '' : '',
      submitText: submitBtnEl ? submitBtnEl.textContent : 'Request beta access',
      subject: subjectInput ? subjectInput.value : 'New Beta / Inquiry from Aurora Nexus Website',
    };

    var manufacturerControls = manufacturerFields
      ? Array.prototype.slice.call(manufacturerFields.querySelectorAll('input, select, textarea'))
      : [];

    if (preselectedInterest && interestSelect) {
      var matchingOption = interestSelect.querySelector(
        'option[value="' + preselectedInterest.replace(/"/g, '') + '"]',
      );
      if (matchingOption) {
        interestSelect.value = preselectedInterest;
      }
    }

    var feedbackEl = document.getElementById('form-feedback');
    var requiredFields = [
      { name: 'firstName', label: 'First name' },
      { name: 'lastName', label: 'Last name' },
      { name: 'email', label: 'Work email' },
      { name: 'company', label: 'Company name' },
      { name: 'interest', label: 'Product interest' },
    ];

    function setFieldError(input, message) {
      var field = input.closest('.an-field');
      var errorEl = field ? field.querySelector('.an-field__error') : null;
      var baseDescribedBy = input.getAttribute('data-base-describedby');
      if (baseDescribedBy === null) {
        baseDescribedBy = input.getAttribute('aria-describedby') || '';
        input.setAttribute('data-base-describedby', baseDescribedBy);
      }
      var ids = baseDescribedBy ? baseDescribedBy.split(/\s+/).filter(Boolean) : [];

      if (message) {
        input.setAttribute('aria-invalid', 'true');
        if (errorEl) {
          errorEl.textContent = message;
          errorEl.hidden = false;
          if (errorEl.id && ids.indexOf(errorEl.id) === -1) {
            ids.push(errorEl.id);
          }
        }
      } else {
        input.removeAttribute('aria-invalid');
        if (errorEl) {
          errorEl.textContent = '';
          errorEl.hidden = true;
        }
      }

      if (ids.length) {
        input.setAttribute('aria-describedby', ids.join(' '));
      } else {
        input.removeAttribute('aria-describedby');
      }
    }

    function syncInterestMode() {
      var isManufacturer = Boolean(interestSelect && interestSelect.value === 'manufacturer-catalog');
      if (manufacturerFields) {
        manufacturerFields.hidden = !isManufacturer;
        manufacturerControls.forEach(function (control) {
          control.disabled = !isManufacturer;
        });
        if (!isManufacturer && catalogUrlInput) {
          setFieldError(catalogUrlInput, '');
        }
      }

      if (formHeading) {
        formHeading.textContent = isManufacturer ? 'List your product catalog' : defaultCopy.heading;
      }
      if (companyLabel) {
        companyLabel.textContent = isManufacturer ? 'Manufacturer / brand name' : defaultCopy.companyLabel;
      }
      if (companyInput) {
        companyInput.setAttribute(
          'placeholder',
          isManufacturer ? 'Acme Security Hardware' : defaultCopy.companyPlaceholder,
        );
      }
      if (messageInput) {
        messageInput.setAttribute(
          'placeholder',
          isManufacturer
            ? 'Share any notes about your catalog size, datasheet links, MSRP/currency, or new product launches...'
            : defaultCopy.messagePlaceholder,
        );
      }
      if (submitBtnEl) {
        submitBtnEl.textContent = isManufacturer ? 'Submit catalog listing request' : defaultCopy.submitText;
      }
      if (subjectInput) {
        subjectInput.value = isManufacturer
          ? 'Manufacturer Catalog Listing Request (DSP & IntegratorOS)'
          : defaultCopy.subject;
      }
    }

    function isValidCatalogUrl(raw) {
      var candidate = /^https?:\/\//i.test(raw) ? raw : 'https://' + raw;
      try {
        var parsed = new URL(candidate);
        return (
          (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
          parsed.hostname.indexOf('.') !== -1
        );
      } catch (_err) {
        return false;
      }
    }

    syncInterestMode();
    if (
      requestBadgeInput &&
      interestSelect &&
      interestSelect.value === 'manufacturer-catalog' &&
      params.get('badge') === '1'
    ) {
      requestBadgeInput.checked = true;
    }

    if (interestSelect) {
      interestSelect.addEventListener('change', syncInterestMode);
    }

    function showFeedback(variant, title, message) {
      if (!feedbackEl) return;
      feedbackEl.hidden = false;
      feedbackEl.className = 'an-alert an-alert--' + variant + ' form-feedback';
      feedbackEl.setAttribute('role', variant === 'error' ? 'alert' : 'status');
      feedbackEl.textContent = '';

      var body = document.createElement('div');
      body.className = 'an-alert__body';
      var heading = document.createElement('div');
      heading.className = 'an-alert__title';
      heading.textContent = title;
      var text = document.createElement('div');
      text.textContent = message;
      body.appendChild(heading);
      body.appendChild(text);
      feedbackEl.appendChild(body);
    }

    // Clear field errors as the user types or selects
    requiredFields.forEach(function (item) {
      var input = contactForm.querySelector('[name="' + item.name + '"]');
      if (!input) return;
      var eventName = input.tagName === 'SELECT' ? 'change' : 'input';
      input.addEventListener(eventName, function () {
        if (input.value.trim() !== '') {
          setFieldError(input, '');
        }
      });
    });

    if (catalogUrlInput) {
      catalogUrlInput.addEventListener('input', function () {
        setFieldError(catalogUrlInput, '');
      });
    }

    contactForm.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (feedbackEl) feedbackEl.hidden = true;

      var formData = new FormData(contactForm);
      var firstInvalid = null;

      requiredFields.forEach(function (item) {
        var input = contactForm.querySelector('[name="' + item.name + '"]');
        if (!input) return;
        var val = String(formData.get(item.name) || '').trim();
        if (!val) {
          setFieldError(input, item.label + ' is required.');
          if (!firstInvalid) firstInvalid = input;
        } else if (item.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          setFieldError(input, 'Please enter a valid email address.');
          if (!firstInvalid) firstInvalid = input;
        } else {
          setFieldError(input, '');
        }
      });

      if (manufacturerFields && !manufacturerFields.hidden && catalogUrlInput) {
        var urlVal = String(formData.get('catalogUrl') || '').trim();
        if (urlVal && !isValidCatalogUrl(urlVal)) {
          setFieldError(catalogUrlInput, 'Please enter a valid website or catalog URL.');
          if (!firstInvalid) firstInvalid = catalogUrlInput;
        } else {
          setFieldError(catalogUrlInput, '');
        }
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var isManufacturerSubmit = Boolean(interestSelect && interestSelect.value === 'manufacturer-catalog');
      var submitBtn = contactForm.querySelector('button[type="submit"]');
      var originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      try {
        var response = await fetch(contactForm.action, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' },
        });

        if (!response.ok) {
          throw new Error('Request failed');
        }

        contactForm.reset();
        syncInterestMode();
        showFeedback(
          'success',
          isManufacturerSubmit ? 'Catalog request received' : 'Message received',
          isManufacturerSubmit
            ? 'Thanks for sharing your brand details. Our team will follow up and target getting your catalog live within 48 hours.'
            : 'Thanks for reaching out. Our team typically responds within one business day.',
        );
      } catch (_error) {
        showFeedback(
          'error',
          'Unable to send message',
          'Please try again or email us directly at info@auroranexus.ai.',
        );
      } finally {
        syncInterestMode();
        submitBtn.disabled = false;
      }
    });
  }

  // Subtle scroll reveal using CSS classes (never writes inline transform/transition)
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    } else {
      document.documentElement.classList.add('js-ready');
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
      );
      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    }
  }

  // Accessible interactive product screenshot tabs
  document.querySelectorAll('[data-walkthrough]').forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(root.querySelectorAll('[role="tabpanel"]'));
    if (!tabs.length || !panels.length) return;

    function activateTab(nextTab, focusTab) {
      var targetId = nextTab.getAttribute('aria-controls');
      tabs.forEach(function (tab) {
        var selected = tab === nextTab;
        tab.setAttribute('aria-selected', String(selected));
        tab.setAttribute('tabindex', selected ? '0' : '-1');
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.id !== targetId;
      });
      if (focusTab) nextTab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activateTab(tab, false);
      });
      tab.addEventListener('keydown', function (event) {
        var nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;
        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabs[nextIndex], true);
        }
      });
    });
  });
});
