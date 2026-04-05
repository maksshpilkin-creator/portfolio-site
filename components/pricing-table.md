# Pricing Table Component

A 3-column pricing table with a featured/highlighted middle card. Responsive: single column on mobile (featured card first), 3 columns on desktop.

---

## HTML Structure

```html
<!-- Pricing Section -->
<section class="pricing" id="pricing" aria-label="Pricing Plans">
  <div class="container">
    <span class="section__label">Pricing</span>
    <h2 class="section__title">Simple, Transparent Pricing</h2>
    <p class="section__subtitle">Choose the plan that works for you. No hidden fees.</p>

    <div class="pricing__grid">

      <!-- Basic Plan -->
      <div class="pricing__card card">
        <h3 class="pricing__plan-name">Basic</h3>
        <div class="pricing__price">
          <span class="pricing__amount">$49</span>
          <span class="pricing__period">/session</span>
        </div>
        <ul class="pricing__features">
          <li class="pricing__feature">
            <span class="pricing__check" aria-hidden="true">✓</span>
            Standard service (30 min)
          </li>
          <li class="pricing__feature">
            <span class="pricing__check" aria-hidden="true">✓</span>
            Free consultation
          </li>
          <li class="pricing__feature">
            <span class="pricing__check" aria-hidden="true">✓</span>
            Follow-up email
          </li>
          <li class="pricing__feature">
            <span class="pricing__check" aria-hidden="true">✓</span>
            Online booking
          </li>
          <li class="pricing__feature pricing__feature--disabled">
            <span class="pricing__check" aria-hidden="true">✗</span>
            Priority scheduling
          </li>
        </ul>
        <a href="#contact" class="btn btn--outline pricing__cta">Get Started</a>
      </div>

      <!-- Standard Plan — FEATURED -->
      <div class="pricing__card pricing__card--featured card card--featured">
        <span class="pricing__badge">Most Popular</span>
        <h3 class="pricing__plan-name">Standard</h3>
        <div class="pricing__price">
          <span class="pricing__amount">$89</span>
          <span class="pricing__period">/session</span>
        </div>
        <ul class="pricing__features">
          <li class="pricing__feature">
            <span class="pricing__check" aria-hidden="true">✓</span>
            Full service (60 min)
          </li>
          <li class="pricing__feature">
            <span class="pricing__check" aria-hidden="true">✓</span>
            Free consultation
          </li>
          <li class="pricing__feature">
            <span class="pricing__check" aria-hidden="true">✓</span>
            Follow-up call
          </li>
          <li class="pricing__feature">
            <span class="pricing__check" aria-hidden="true">✓</span>
            Priority scheduling
          </li>
          <li class="pricing__feature">
            <span class="pricing__check" aria-hidden="true">✓</span>
            Satisfaction guarantee
          </li>
        </ul>
        <a href="#contact" class="btn btn--primary pricing__cta">Get Started</a>
      </div>

      <!-- Premium Plan -->
      <div class="pricing__card card">
        <h3 class="pricing__plan-name">Premium</h3>
        <div class="pricing__price">
          <span class="pricing__amount">$149</span>
          <span class="pricing__period">/session</span>
        </div>
        <ul class="pricing__features">
          <li class="pricing__feature">
            <span class="pricing__check" aria-hidden="true">✓</span>
            VIP service (90 min)
          </li>
          <li class="pricing__feature">
            <span class="pricing__check" aria-hidden="true">✓</span>
            Dedicated specialist
          </li>
          <li class="pricing__feature">
            <span class="pricing__check" aria-hidden="true">✓</span>
            Same-day availability
          </li>
          <li class="pricing__feature">
            <span class="pricing__check" aria-hidden="true">✓</span>
            Priority scheduling
          </li>
          <li class="pricing__feature">
            <span class="pricing__check" aria-hidden="true">✓</span>
            Complimentary add-on
          </li>
        </ul>
        <a href="#contact" class="btn btn--outline pricing__cta">Get Started</a>
      </div>

    </div>
  </div>
</section>
```

---

## CSS Styling

```css
/* Pricing Section */
.pricing {
  padding: var(--spacing-lg) 0;
  background-color: var(--color-bg);
}

.pricing__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-md);
  margin-top: var(--spacing-md);
  align-items: start;
}

@media (min-width: 1200px) {
  .pricing__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Pricing Card */
.pricing__card {
  padding: var(--spacing-md);
  border-radius: var(--radius);
  background: #fff;
  border: 2px solid rgba(0, 0, 0, 0.06);
  text-align: center;
  position: relative;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.pricing__card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

/* Featured Card */
.pricing__card--featured {
  border-color: var(--color-primary);
  order: -1; /* Show first on mobile */
}

@media (min-width: 1200px) {
  .pricing__card--featured {
    order: 0; /* Reset to center on desktop */
    transform: scale(1.05);
  }

  .pricing__card--featured:hover {
    transform: scale(1.07);
  }
}

/* Badge */
.pricing__badge {
  position: absolute;
  top: -14px;
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--color-primary);
  color: #fff;
  font-size: 0.8125rem;
  font-weight: 700;
  padding: 0.375rem 1.25rem;
  border-radius: 999px;
  white-space: nowrap;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Plan Name */
.pricing__plan-name {
  font-family: var(--font-heading);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: var(--spacing-sm);
  margin-top: var(--spacing-sm);
}

/* Price */
.pricing__price {
  margin-bottom: var(--spacing-md);
}

.pricing__amount {
  font-family: var(--font-heading);
  font-size: 3rem;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1;
}

.pricing__period {
  font-size: 1rem;
  color: var(--color-text-light);
}

/* Feature List */
.pricing__features {
  list-style: none;
  padding: 0;
  margin: 0 0 var(--spacing-md);
  text-align: left;
}

.pricing__feature {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.625rem 0;
  font-size: 0.9375rem;
  color: var(--color-text);
  border-bottom: 1px solid rgba(0, 0, 0, 0.04);
}

.pricing__feature:last-child {
  border-bottom: none;
}

.pricing__check {
  color: var(--color-primary);
  font-weight: 700;
  flex-shrink: 0;
}

.pricing__feature--disabled {
  color: var(--color-text-light);
  opacity: 0.5;
}

.pricing__feature--disabled .pricing__check {
  color: var(--color-text-light);
}

/* CTA Button */
.pricing__cta {
  width: 100%;
}
```

---

## Customization Notes

- Replace prices and feature text with actual business services
- Adjust `--color-primary` in your preset to change the featured card accent
- The featured card uses `order: -1` on mobile to appear first (most important plan)
- For a toggle between monthly/annual pricing, add JS to swap the `.pricing__amount` text
