# Setup and Usage Instructions

## Project Overview

This is a professional web development portfolio website designed to showcase website creation capabilities and attract clients for custom website development services.

## Quick Start

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Code editor (VS Code recommended)
- Local web server (optional, but recommended for development)

### Installation

1. Clone or download the project
2. No build process required - this is a static site
3. For local development, use a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

4. Open `http://localhost:8000` in your browser

## Project Structure

```
project-root/
├── index.html              # Main portfolio page
├── styles/
│   └── main.css           # Complete stylesheet
├── scripts/
│   └── main.js            # Interactive functionality
├── assets/
│   ├── images/            # Add your WebP images here
│   └── fonts/             # Add custom fonts here
├── components/             # Component documentation
├── design/                 # Design system documentation
├── niches/                 # Niche-specific guides
├── templates/              # HTML templates
└── docs/                   # Project documentation
```

## File Naming Conventions

### HTML Files
- Use lowercase with hyphens: `about.html`, `contact-us.html`
- Index files: `index.html` (never `home.html`)

### CSS Files
- Use lowercase with hyphens: `main.css`, `responsive.css`

### JavaScript Files
- Use lowercase with hyphens: `main.js`, `form-handler.js`

### Asset Files
- Images: lowercase with hyphens, include dimensions: `hero-1200x600.webp`
- Use WebP format for all images

## Development Guidelines

### Code Style

**HTML**
- Use semantic HTML5 elements
- One `<h1>` per page
- Proper heading hierarchy (H1 → H2 → H3)
- All images must have `alt` attributes
- All forms must have accessible labels

**CSS**
- Use BEM-lite naming: `.block__element`, `.block--modifier`
- Use CSS variables for all colors, spacing, fonts
- Mobile-first approach
- Standard breakpoints: 768px (tablet), 1200px (desktop)
- Avoid inline styles

**JavaScript**
- Use vanilla JavaScript only (no frameworks)
- Use `const` by default, `let` when reassignment needed
- Use `querySelector`/`querySelectorAll` over `getElementById`
- Event delegation for lists and repeated elements
- All scripts must have `defer` attribute

### Adding Images

1. Compress images before adding
2. Convert to WebP format
3. Name with dimensions: `image-widthxheight.webp`
4. Add to `assets/images/` folder
5. Update HTML with proper `alt` text and `loading="lazy"` for below-fold images

### Adding Custom Fonts

1. Add font files to `assets/fonts/` folder
2. Update CSS `@font-face` declarations
3. Update CSS variables: `--font-heading`, `--font-body`

### Modifying Colors

Edit CSS variables in `styles/main.css`:

```css
:root {
  --color-primary: #2563eb;
  --color-secondary: #64748b;
  --color-bg: #ffffff;
  --color-text: #1e293b;
  /* ... */
}
```

## Testing

### Browser Testing
- Test on Chrome, Firefox, Safari, Edge
- Test on mobile (375px), tablet (768px), desktop (1200px)
- Verify responsive behavior

### Functionality Testing
- Test all interactive elements
- Verify form submissions
- Check mobile menu toggle
- Test smooth scrolling
- Verify no console errors

### Accessibility Testing
- Use screen reader to verify accessibility
- Check keyboard navigation
- Verify color contrast (minimum 4.5:1 for text)
- Test all interactive elements with keyboard

## Deployment

### Static Hosting Options

- **Netlify**: Drag and drop the project folder
- **Vercel**: Connect to Git repository
- **GitHub Pages**: Push to `gh-pages` branch
- **Cloudflare Pages**: Connect to Git repository

### Pre-deployment Checklist

- [ ] Code follows naming conventions
- [ ] No banned words used
- [ ] All images have alt text
- [ ] Forms have proper labels
- [ ] Mobile responsive tested
- [ ] Console is free of errors
- [ ] All functions are documented
- [ ] No hardcoded values (use variables)
- [ ] CSS uses variables for colors/spacing
- [ ] Images are compressed and WebP format
- [ ] Meta tags are unique and descriptive
- [ ] Canonical URLs added

## Common Issues

### Images Not Loading
- Check file paths are correct
- Verify images are in `assets/images/` folder
- Check file extensions (should be .webp)

### Styles Not Applying
- Verify `main.css` is linked in HTML
- Check CSS syntax for errors
- Clear browser cache

### JavaScript Not Working
- Verify `main.js` is linked with `defer` attribute
- Check browser console for errors
- Verify selectors are correct

### Mobile Menu Not Working
- Check that JavaScript is loaded
- Verify button has correct classes
- Check browser console for errors

## Support

For issues or questions:
1. Check this documentation
2. Review `.traerules` file for coding standards
3. Check `design/` folder for design system guidelines
4. Review `components/` for component examples

## Resources

- [MDN Web Docs](https://developer.mozilla.org/)
- [Web.dev](https://web.dev/)
- [Can I Use](https://caniuse.com/)
- [WebAIM Accessibility Checker](https://webaim.org/resources/contrastchecker/)
