# Modern Preset

A clean, tech-forward visual theme. Bright whites, electric blue accent, minimal decoration. Best for businesses that want to look current, professional, and approachable.

**Best for**: IT services, solar companies, smart home installers, modern dental/medical offices, startups, SaaS-adjacent local businesses.

## CSS Variables

```css
:root {
  /* Colors */
  --color-bg: #FFFFFF;
  --color-text: #111827;
  --color-text-light: #6B7280;
  --color-primary: #0066FF; /* Electric Blue */
  --color-secondary: #E5EDFF; /* Light blue tint for backgrounds */

  /* Typography — Inter for everything */
  --font-heading: 'Inter', sans-serif;
  --font-body: 'Inter', sans-serif;

  /* Spacing — more breathing room */
  --spacing-md: 2.5rem;
  --spacing-lg: 5rem;
  --spacing-xl: 8rem;

  /* UI Elements */
  --radius: 8px; /* Subtle rounding, not pill-shaped */
  --shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 4px 12px rgba(0, 0, 0, 0.08);
}
```

## Component Overrides

```css
/* Buttons — no pill shape, clean and geometric */
.btn {
  border-radius: 8px;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none; /* Override luxury uppercase */
}

.btn--primary {
  background-color: var(--color-primary);
  box-shadow: 0 2px 8px rgba(0, 102, 255, 0.25);
}

.btn--primary:hover {
  background-color: #0052CC;
  box-shadow: 0 4px 16px rgba(0, 102, 255, 0.3);
}

/* Cards — subtle border, no shadow by default */
.card {
  background: #fff;
  border: 1px solid #E5E7EB;
  border-radius: 12px;
  box-shadow: none;
}

.card:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow);
}

/* Sections — extra breathing room */
section {
  padding: var(--spacing-lg) 0;
}

/* Hero — clean, confident */
.hero__title {
  font-weight: 800;
  font-style: normal;
  letter-spacing: -0.02em; /* Tight tracking for modern feel */
}

/* Section labels */
.section__label {
  color: var(--color-primary);
  font-weight: 600;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}
```

## Usage Notes

- Load Inter from Google Fonts: `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">`
- This preset pairs well with any niche that wants a "clean tech" feel
- Avoid serif fonts entirely with this preset — keep everything sans-serif
- Use `--color-secondary` (#E5EDFF) for alternating section backgrounds to create visual rhythm
