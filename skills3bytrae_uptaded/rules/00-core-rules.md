# Core Development Rules

All rules below are mandatory. No exceptions.

---

## HTML Rules

### DO

- Use semantic HTML5 elements: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Use BEM-lite class naming: `.block__element`, `.block--modifier`
- Include accessibility attributes on every element that needs them
- Always set `lang="en"` on `<html>`

```html
<!-- ✅ CORRECT -->
<section class="services" aria-label="Our Services">
  <div class="container">
    <h2 class="services__title">What We Offer</h2>
    <div class="services__grid">
      <article class="service-card">
        <img src="cut.webp" alt="Professional haircut service" width="400" height="300">
        <h3 class="service-card__name">Classic Cut</h3>
      </article>
    </div>
  </div>
</section>

<!-- ❌ WRONG -->
<div class="stuff">
  <div class="inner">
    <div class="title">What We Offer</div>
    <div class="box">
      <img src="cut.jpg">
      <div>Classic Cut</div>
    </div>
  </div>
</div>
```

### DON'T

- Never use `<div>` when a semantic element exists
- Never omit `alt` attributes on images
- Never use inline styles (`style="..."`)
- Never nest more than 4 levels of HTML elements
- Avoid `<br>` for spacing — use CSS margins instead

### Accessibility Requirements

- Every `<img>` must have a descriptive `alt` attribute
- Icon-only buttons must have `aria-label`
- Interactive elements must have visible `:focus` states
- Use `role="navigation"`, `role="banner"`, `role="contentinfo"` where appropriate
- Color contrast must meet WCAG AA (4.5:1 for text)

---

## CSS Rules

### DO

- Always use `var(--...)` for colors, spacing, fonts, radius, and shadows
- Write mobile-first: base styles for 375px, then add media queries upward
- Only use these two breakpoints:
  - `@media (min-width: 768px)` — Tablet
  - `@media (min-width: 1200px)` — Desktop
- Use class selectors, not IDs for styling

```css
/* ✅ CORRECT — mobile-first with variables */
.hero__title {
  font-family: var(--font-heading);
  font-size: 2rem;
  color: var(--color-text);
  margin-bottom: var(--spacing-sm);
}

@media (min-width: 768px) {
  .hero__title {
    font-size: 2.5rem;
  }
}

@media (min-width: 1200px) {
  .hero__title {
    font-size: 3.5rem;
  }
}

/* ❌ WRONG — hardcoded values, wrong breakpoint */
.hero__title {
  font-family: 'Playfair Display', serif;
  font-size: 3.5rem;
  color: #1A1A1A;
  margin-bottom: 16px;
}

@media (max-width: 992px) {
  .hero__title {
    font-size: 2rem;
  }
}
```

### DON'T

- Never hardcode hex color values — always use CSS variables
- Never use `max-width` media queries — always `min-width` (mobile-first)
- Never use breakpoints other than 768px and 1200px
- Never use `!important` except for utility overrides
- Never use `#id` selectors for styling

---

## JS Rules

### DO

- Use vanilla JavaScript only — no frameworks, no jQuery
- Always load scripts with `defer`: `<script src="main.js" defer></script>`
- Use `querySelector` / `querySelectorAll` over `getElementById`
- Use event delegation for lists and repeated elements
- Use `const` by default, `let` when reassignment is needed

```javascript
// ✅ CORRECT — event delegation, querySelector, const
const faqList = document.querySelector('.faq__list');

faqList.addEventListener('click', (e) => {
  const item = e.target.closest('.faq__item');
  if (!item) return;
  item.classList.toggle('faq__item--active');
});

// ❌ WRONG — no delegation, getElementById, var
var items = document.getElementsByClassName('faq-item');
for (var i = 0; i < items.length; i++) {
  items[i].addEventListener('click', function() {
    this.classList.toggle('active');
  });
}
```

### DON'T

- Never use `var` — use `const` or `let`
- Never use `document.write()`
- Never use inline event handlers (`onclick="..."`)
- Never import external JS libraries

---

## Animation Rules

### DO

- Keep all animations under 400ms duration
- Use `transition` for state changes (hover, focus, active)
- Use `transform` and `opacity` for GPU-accelerated performance
- Always include `prefers-reduced-motion` media query

```css
/* ✅ CORRECT — subtle, performant, accessible */
.btn {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

/* Fade-in animation for sections */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-in {
  animation: fadeInUp 0.4s ease forwards;
}

/* ✅ ALWAYS include this */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* ❌ WRONG — too slow, not accessible */
.element {
  animation: bounce 2s infinite;
}
```

### DON'T

- Never use animations longer than 400ms
- Never use `infinite` animations (except subtle loaders)
- Never animate `width`, `height`, `top`, `left` — use `transform` instead
- Never skip the `prefers-reduced-motion` media query

---

## Layout Rules

### Container

Every section's content must be wrapped in a `.container`:

```css
.container {
  max-width: var(--container-width, 1200px);
  margin: 0 auto;
  padding: 0 1rem;
}
```

### Grid vs Flexbox

- **CSS Grid**: Use for page-level section layouts and multi-column content grids
- **Flexbox**: Use for component-level alignment (nav items, button groups, card internals)

```css
/* ✅ Grid for section layout */
.services__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-md);
}

@media (min-width: 768px) {
  .services__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1200px) {
  .services__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* ✅ Flexbox for component internals */
.nav__list {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}
```

### Section Spacing

- Use `padding: var(--spacing-lg) 0` for vertical section spacing
- Never use pixel values directly — always reference spacing variables