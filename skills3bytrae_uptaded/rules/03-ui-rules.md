# UI & Visual Design Rules

This file covers visual design decisions only. For copywriting and content tone, see `05-content-rules.md`.

---

## Visual Hierarchy

Establish clear importance through size, weight, and spacing.

### Heading Scale

| Element     | Mobile Size | Desktop Size | Weight | Line-Height |
| :---------- | :---------- | :----------- | :----- | :---------- |
| `h1`        | 2rem        | 3.5rem       | 700    | 1.1         |
| `h2`        | 1.5rem      | 2.25rem      | 700    | 1.2         |
| `h3`        | 1.25rem     | 1.5rem       | 600    | 1.3         |
| Body text   | 1rem        | 1.125rem     | 400    | 1.6         |
| Small/Label | 0.875rem    | 0.875rem     | 500    | 1.4         |

### Hierarchy Pattern

Every section follows this flow:

1. **Small label** — uppercase, letter-spacing, secondary color (e.g., "OUR SERVICES")
2. **Large title** — `h2`, bold, primary text color
3. **Short subtitle** — 1-2 lines max, lighter color, `max-width: 60ch`
4. **Content** — cards, lists, or body text

```html
<span class="section__label">What We Do</span>
<h2 class="section__title">Professional Services in [City]</h2>
<p class="section__subtitle">Trusted by hundreds of local clients since 2015.</p>
```

---

## Color Application — 60-30-10 Rule

See `design/color-system.md` for full details. Apply consistently:

| Percentage | Usage                  | Variable              |
| :--------- | :--------------------- | :-------------------- |
| **60%**    | Background, whitespace | `--color-bg`          |
| **30%**    | Text, cards, sections  | `--color-text`        |
| **10%**    | Accents, CTAs, links   | `--color-primary`     |

### Rules

- The primary color is for **CTAs and highlights only** — never for large background areas
- Use `--color-text-light` for secondary text (subtitles, descriptions, metadata)
- Maintain contrast ratio of 4.5:1 minimum for all text (WCAG AA)
- Never use more than 3 colors in a single section

---

## Spacing

Always use the CSS spacing variables. Never write arbitrary pixel values.

| Variable         | Value | Usage                            |
| :--------------- | :---- | :------------------------------- |
| `--spacing-xs`   | 8px   | Gaps between inline elements     |
| `--spacing-sm`   | 16px  | Padding inside cards, form gaps  |
| `--spacing-md`   | 32px  | Section internal spacing         |
| `--spacing-lg`   | 64px  | Section vertical padding         |
| `--spacing-xl`   | 128px | Hero-level breathing room        |

### Rules

- Section padding: `padding: var(--spacing-lg) 0`
- Card padding: `padding: var(--spacing-sm)` or `padding: var(--spacing-md)`
- Gap between grid items: `gap: var(--spacing-md)`
- Never use `margin-top` on the first child — use parent padding instead

---

## Typography

### Font Pairing Rules

| Preset    | Heading Font              | Body Font         | When to Use                        |
| :-------- | :------------------------ | :---------------- | :--------------------------------- |
| Luxury    | Serif (Playfair Display)  | Sans (Lato)       | Salons, law firms, high-end dining |
| Modern    | Sans (Inter)              | Sans (Inter)      | Tech, solar, medical, startups     |
| Minimal   | Sans (Inter)              | Sans (Inter)      | Clean, content-focused sites       |
| Dark      | Sans (Space Grotesk)      | Sans (Inter)      | Barbershops, nightlife, creative   |

### Line-Height Standards

- **Headings**: `line-height: 1.1` to `1.3` (tight)
- **Body text**: `line-height: 1.6` (comfortable reading)
- **Buttons/Labels**: `line-height: 1` (no extra space)

### Maximum Line Width

- Body text: `max-width: 65ch`
- Subtitles: `max-width: 50ch`
- Never let text span the full container width on desktop

---

## Card Design

### When to Use Shadows

- Premium, elevated feel — cards that "float" above the background
- Light backgrounds (`--color-bg: #FFFFFF` or similar)

```css
.card {
  background: #fff;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: var(--spacing-md);
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
  transition: all 0.3s ease;
}
```

### When to Use Borders

- Flat, clean, modern feel
- Dark backgrounds or when shadows would be invisible
- Inside grids where too many shadows create visual noise

```css
.card {
  background: var(--color-bg);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: var(--radius);
  padding: var(--spacing-md);
}
```

### Rule

Never mix shadow cards and border cards in the same section. Pick one style per page.

---

## Button Styles

### Three Button Types

| Type              | Class          | When to Use                        |
| :---------------- | :------------- | :--------------------------------- |
| **Primary**       | `.btn--primary`  | Main CTA (Book Now, Get Quote)     |
| **Outline**       | `.btn--outline`  | Secondary action (View Services)   |
| **Text Link**     | `.btn--text`     | Tertiary action (Learn More →)     |

### Base Button CSS

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 1rem;
  padding: 0.875rem 1.75rem;
  border-radius: var(--radius);
  border: none;
  cursor: pointer;
  text-decoration: none;
  min-height: 44px;    /* Minimum tap target */
  min-width: 44px;     /* Minimum tap target */
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.btn--primary {
  background-color: var(--color-primary);
  color: #fff;
}

.btn--primary:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.btn--outline {
  background: transparent;
  border: 2px solid var(--color-primary);
  color: var(--color-primary);
}

.btn--text {
  background: transparent;
  padding: 0;
  color: var(--color-primary);
  font-weight: 500;
}
```

### Tap Target Rule

Every button and clickable element must have a minimum size of **44×44px** (Apple HIG / WCAG 2.5.5). This is non-negotiable for mobile usability.