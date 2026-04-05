(function() {
  'use strict';

  const App = {
    init() {
      this.cacheElements();
      this.bindEvents();
      this.initMobileMenu();
      this.initSmoothScroll();
      this.initContactForm();
    },

    cacheElements() {
      this.header = document.querySelector('.header');
      this.menuBtn = document.querySelector('.header__menu-btn');
      this.menu = document.querySelector('.header__menu');
      this.menuLinks = document.querySelectorAll('.header__link');
      this.contactForm = document.getElementById('contactForm');
      this.formStatus = document.getElementById('formStatus');
    },

    bindEvents() {
      if (this.menuBtn) {
        this.menuBtn.addEventListener('click', () => this.toggleMenu());
      }

      if (this.contactForm) {
        this.contactForm.addEventListener('submit', (e) => this.handleContactSubmit(e));
      }

      document.addEventListener('click', (e) => this.handleOutsideClick(e));
      window.addEventListener('scroll', () => this.handleScroll());
    },

    initMobileMenu() {
      if (!this.menuBtn || !this.menu) return;

      this.menuBtn.setAttribute('aria-expanded', 'false');
      this.menuBtn.setAttribute('aria-controls', 'primary-menu');
      this.menu.setAttribute('id', 'primary-menu');
    },

    toggleMenu() {
      if (!this.menu) return;

      const isOpen = this.menu.classList.toggle('is-open');
      this.menuBtn.setAttribute('aria-expanded', isOpen.toString());

      document.body.style.overflow = isOpen ? 'hidden' : '';
    },

    handleOutsideClick(e) {
      if (!this.menu || !this.menuBtn) return;

      const isClickInside = this.menu.contains(e.target) || this.menuBtn.contains(e.target);
      const isMenuOpen = this.menu.classList.contains('is-open');

      if (isMenuOpen && !isClickInside) {
        this.toggleMenu();
      }
    },

    closeMenu() {
      if (!this.menu || !this.menuBtn) return;

      this.menu.classList.remove('is-open');
      this.menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    },

    initSmoothScroll() {
      this.menuLinks.forEach(link => {
        const href = link.getAttribute('href');
        
        if (href && href.startsWith('#')) {
          link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = href.slice(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
              this.closeMenu();
              this.scrollToElement(targetElement);
            }
          });
        }
      });
    },

    scrollToElement(element) {
      const headerHeight = this.header ? this.header.offsetHeight : 0;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    },

    initContactForm() {
      if (!this.contactForm) return;

      const inputs = this.contactForm.querySelectorAll('input, textarea, select');
      
      inputs.forEach(input => {
        input.addEventListener('blur', () => this.validateField(input));
        input.addEventListener('input', () => this.clearFieldError(input));
      });
    },

    handleContactSubmit(e) {
      e.preventDefault();

      if (!this.validateForm()) {
        return;
      }

      const formData = new FormData(this.contactForm);
      const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        project: formData.get('project'),
        message: formData.get('message')
      };

      this.submitForm(data);
    },

    validateForm() {
      let isValid = true;
      const inputs = this.contactForm.querySelectorAll('input, textarea, select');

      inputs.forEach(input => {
        if (!this.validateField(input)) {
          isValid = false;
        }
      });

      return isValid;
    },

    validateField(input) {
      const value = input.value.trim();
      const name = input.name;

      this.clearFieldError(input);

      if (input.hasAttribute('required') && !value) {
        this.showFieldError(input, `${this.getFieldLabel(name)} is required`);
        return false;
      }

      if (name === 'email' && value && !this.isValidEmail(value)) {
        this.showFieldError(input, 'Please enter a valid email address');
        return false;
      }

      if (name === 'message' && value.length < 10) {
        this.showFieldError(input, 'Message must be at least 10 characters long');
        return false;
      }

      return true;
    },

    isValidEmail(email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    },

    getFieldLabel(name) {
      const labels = {
        name: 'Name',
        email: 'Email',
        project: 'Project type',
        message: 'Message'
      };
      return labels[name] || 'This field';
    },

    showFieldError(input, message) {
      input.style.borderColor = 'var(--color-error)';
      
      let errorElement = input.parentNode.querySelector('.field-error');
      
      if (!errorElement) {
        errorElement = document.createElement('span');
        errorElement.className = 'field-error';
        errorElement.style.color = 'var(--color-error)';
        errorElement.style.fontSize = '0.875rem';
        errorElement.style.display = 'block';
        errorElement.style.marginTop = '0.25rem';
        input.parentNode.appendChild(errorElement);
      }
      
      errorElement.textContent = message;
    },

    clearFieldError(input) {
      input.style.borderColor = '';
      
      const errorElement = input.parentNode.querySelector('.field-error');
      if (errorElement) {
        errorElement.remove();
      }
    },

    async submitForm(data) {
      const submitBtn = this.contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      
      this.hideFormStatus();

      try {
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        this.showFormStatus('Message sent successfully! I\'ll get back to you soon.', 'success');
        this.contactForm.reset();
      } catch (error) {
        this.showFormStatus('There was an error sending your message. Please try again.', 'error');
        console.error('Form submission error:', error);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    },

    showFormStatus(message, type) {
      if (!this.formStatus) return;

      this.formStatus.textContent = message;
      this.formStatus.className = `contact-form__status ${type}`;
      this.formStatus.style.display = 'block';

      if (type === 'success') {
        setTimeout(() => {
          this.hideFormStatus();
        }, 5000);
      }
    },

    hideFormStatus() {
      if (!this.formStatus) return;

      this.formStatus.style.display = 'none';
      this.formStatus.className = 'contact-form__status';
      this.formStatus.textContent = '';
    },

    handleScroll() {
      if (!this.header) return;

      const scrollY = window.scrollY;

      if (scrollY > 50) {
        this.header.style.boxShadow = 'var(--shadow-md)';
      } else {
        this.header.style.boxShadow = 'var(--shadow)';
      }
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
  } else {
    App.init();
  }

})();
