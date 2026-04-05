# Contact / Booking Form Component

A two-column contact form designed for local businesses. Left column: form. Right column: contact info. Stacks vertically on mobile.

---

## HTML Structure

```html
<!-- Contact / Booking Form Section -->
<section class="contact" id="contact" aria-label="Contact Us">
  <div class="container">
    <span class="section__label">Get In Touch</span>
    <h2 class="section__title">Book Your Appointment</h2>
    <p class="section__subtitle">Fill out the form below and we'll get back to you within 24 hours.</p>

    <div class="contact__grid">
      <!-- Form Column -->
      <form class="contact__form" id="contactForm" action="YOUR_N8N_WEBHOOK_URL" method="POST" novalidate>
        
        <!-- Honeypot field for spam protection — hidden from real users -->
        <div class="contact__honeypot" aria-hidden="true">
          <label for="website">Website</label>
          <input type="text" id="website" name="website" tabindex="-1" autocomplete="off">
        </div>

        <div class="form__group">
          <label for="name" class="form__label">Full Name *</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            class="form__input" 
            placeholder="John Smith" 
            required
            autocomplete="name"
          >
          <span class="form__error" id="nameError">Please enter your name</span>
        </div>

        <div class="form__group">
          <label for="phone" class="form__label">Phone Number *</label>
          <input 
            type="tel" 
            id="phone" 
            name="phone" 
            class="form__input" 
            placeholder="+1 (555) 123-4567" 
            required
            autocomplete="tel"
          >
          <span class="form__error" id="phoneError">Please enter a valid phone number</span>
        </div>

        <div class="form__group">
          <label for="service" class="form__label">Service *</label>
          <select id="service" name="service" class="form__input form__select" required>
            <option value="" disabled selected>Choose a service…</option>
            <option value="consultation">Initial Consultation</option>
            <option value="standard">Standard Service</option>
            <option value="premium">Premium Package</option>
          </select>
          <span class="form__error" id="serviceError">Please select a service</span>
        </div>

        <div class="form__group">
          <label for="message" class="form__label">Message</label>
          <textarea 
            id="message" 
            name="message" 
            class="form__input form__textarea" 
            placeholder="Tell us about your needs…"
            rows="4"
          ></textarea>
        </div>

        <button type="submit" class="btn btn--primary contact__submit" id="submitBtn">
          <span class="contact__submit-text">Send Request</span>
          <span class="contact__submit-loading" aria-hidden="true" style="display:none;">Sending…</span>
        </button>

        <!-- Success / Error Messages -->
        <div class="contact__message contact__message--success" id="formSuccess" style="display:none;" role="alert">
          ✓ Thank you! We'll be in touch shortly.
        </div>
        <div class="contact__message contact__message--error" id="formError" style="display:none;" role="alert">
          Something went wrong. Please call us directly.
        </div>
      </form>

      <!-- Contact Info Column -->
      <div class="contact__info">
        <div class="contact__info-item">
          <h3 class="contact__info-title">📍 Address</h3>
          <p class="contact__info-text">[Street Address], [City], [State] [ZIP]</p>
        </div>
        <div class="contact__info-item">
          <h3 class="contact__info-title">📞 Phone</h3>
          <a href="tel:+15551234567" class="contact__info-link">(555) 123-4567</a>
        </div>
        <div class="contact__info-item">
          <h3 class="contact__info-title">📧 Email</h3>
          <a href="mailto:info@example.com" class="contact__info-link">info@example.com</a>
        </div>
        <div class="contact__info-item">
          <h3 class="contact__info-title">🕐 Hours</h3>
          <p class="contact__info-text">Mon–Fri: 9:00 AM – 6:00 PM</p>
          <p class="contact__info-text">Sat: 10:00 AM – 4:00 PM</p>
          <p class="contact__info-text">Sun: Closed</p>
        </div>
      </div>
    </div>
  </div>
</section>
```

---

## CSS Styling

```css
/* Contact Section */
.contact {
  padding: var(--spacing-lg) 0;
  background-color: var(--color-bg);
}

.contact__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-lg);
  margin-top: var(--spacing-md);
}

@media (min-width: 1200px) {
  .contact__grid {
    grid-template-columns: 1.2fr 0.8fr;
    align-items: start;
  }
}

/* Honeypot — visually hidden from real users */
.contact__honeypot {
  position: absolute;
  left: -9999px;
  opacity: 0;
  height: 0;
  width: 0;
  overflow: hidden;
}

/* Form Styles */
.form__group {
  margin-bottom: var(--spacing-sm);
  position: relative;
}

.form__label {
  display: block;
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 0.875rem;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.form__input {
  width: 100%;
  padding: 0.875rem 1rem;
  font-family: var(--font-body);
  font-size: 1rem;
  color: var(--color-text);
  background-color: #fff;
  border: 2px solid rgba(0, 0, 0, 0.1);
  border-radius: var(--radius);
  outline: none;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.form__input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(var(--color-primary-rgb, 0, 0, 0), 0.1);
}

/* Error state */
.form__input.input--error {
  border-color: #E53E3E;
}

.form__error {
  display: none;
  font-size: 0.8125rem;
  color: #E53E3E;
  margin-top: 0.25rem;
}

.form__input.input--error ~ .form__error {
  display: block;
}

/* Select dropdown */
.form__select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpolyline points='6,9 12,15 18,9'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  padding-right: 2.5rem;
}

/* Textarea */
.form__textarea {
  resize: vertical;
  min-height: 100px;
}

/* Submit Button */
.contact__submit {
  width: 100%;
  margin-top: var(--spacing-xs);
}

@media (min-width: 768px) {
  .contact__submit {
    width: auto;
  }
}

/* Success / Error Messages */
.contact__message {
  padding: 1rem;
  border-radius: var(--radius);
  margin-top: var(--spacing-sm);
  font-weight: 500;
}

.contact__message--success {
  background-color: #F0FFF4;
  color: #276749;
  border: 1px solid #C6F6D5;
}

.contact__message--error {
  background-color: #FFF5F5;
  color: #C53030;
  border: 1px solid #FED7D7;
}

/* Contact Info */
.contact__info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.contact__info-item {
  padding: var(--spacing-sm);
  background: rgba(0, 0, 0, 0.02);
  border-radius: var(--radius);
}

.contact__info-title {
  font-family: var(--font-heading);
  font-size: 1.125rem;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.contact__info-text {
  font-size: 0.9375rem;
  color: var(--color-text-light);
  line-height: 1.6;
}

.contact__info-link {
  color: var(--color-primary);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.9375rem;
}

.contact__info-link:hover {
  text-decoration: underline;
}
```

---

## JavaScript

```javascript
/**
 * Contact Form Handler
 * 
 * HOW TO CONNECT TO N8N:
 * 1. Create a Webhook node in n8n
 * 2. Set the HTTP Method to POST
 * 3. Copy the webhook URL
 * 4. Replace "YOUR_N8N_WEBHOOK_URL" in the form's action attribute
 * 5. The form sends: name, phone, service, message as JSON
 */

const contactForm = document.querySelector('#contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Check honeypot — if filled, it's a bot
    const honeypot = contactForm.querySelector('[name="website"]');
    if (honeypot && honeypot.value) return;

    // Reset previous errors
    contactForm.querySelectorAll('.input--error').forEach(el => el.classList.remove('input--error'));

    // Validate required fields
    const name = contactForm.querySelector('#name');
    const phone = contactForm.querySelector('#phone');
    const service = contactForm.querySelector('#service');
    let isValid = true;

    if (!name.value.trim()) {
      name.classList.add('input--error');
      isValid = false;
    }

    if (!phone.value.trim() || phone.value.trim().length < 7) {
      phone.classList.add('input--error');
      isValid = false;
    }

    if (!service.value) {
      service.classList.add('input--error');
      isValid = false;
    }

    if (!isValid) return;

    // Show loading state
    const submitBtn = contactForm.querySelector('#submitBtn');
    const submitText = contactForm.querySelector('.contact__submit-text');
    const submitLoading = contactForm.querySelector('.contact__submit-loading');
    const successMsg = contactForm.querySelector('#formSuccess');
    const errorMsg = contactForm.querySelector('#formError');

    submitBtn.disabled = true;
    submitText.style.display = 'none';
    submitLoading.style.display = 'inline';

    // Collect form data
    const formData = {
      name: name.value.trim(),
      phone: phone.value.trim(),
      service: service.value,
      message: contactForm.querySelector('#message').value.trim(),
      submitted_at: new Date().toISOString()
    };

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error('Network response was not ok');

      // Show success
      successMsg.style.display = 'block';
      errorMsg.style.display = 'none';
      contactForm.reset();

    } catch (error) {
      // Show error
      errorMsg.style.display = 'block';
      successMsg.style.display = 'none';
      console.error('Form submission error:', error);

    } finally {
      submitBtn.disabled = false;
      submitText.style.display = 'inline';
      submitLoading.style.display = 'none';
    }
  });
}
```

---

## Integration Notes

- Replace `YOUR_N8N_WEBHOOK_URL` in the form `action` with your actual n8n webhook URL
- The honeypot field (`name="website"`) is hidden via CSS — bots fill it, humans don't
- The form submits JSON data. Configure your n8n Webhook node to accept `application/json`
- Customize the `<option>` values in the Service dropdown to match the business's actual services
- Phone validation is simple (7+ characters). Add regex if stricter validation is needed
