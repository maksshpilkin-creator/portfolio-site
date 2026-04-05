# Gallery Component

Responsive Instagram-style photo gallery with hover overlays and a vanilla JS lightbox. Uses CSS Grid with auto-fill for a fluid, masonry-like layout.

---

## HTML Structure

```html
<!-- Gallery Section -->
<section class="gallery" id="gallery" aria-label="Photo Gallery">
  <div class="container">
    <span class="section__label">Our Work</span>
    <h2 class="section__title">See the Results</h2>
    <p class="section__subtitle">Browse our latest projects and transformations.</p>

    <div class="gallery__grid">

      <figure class="gallery__item">
        <img 
          src="assets/gallery-1.webp" 
          alt="[Descriptive alt text for image 1]" 
          class="gallery__img"
          width="600" 
          height="400"
          loading="lazy"
        >
        <figcaption class="gallery__overlay">
          <span class="gallery__icon" aria-hidden="true">🔍</span>
          <span class="gallery__label">View</span>
        </figcaption>
      </figure>

      <figure class="gallery__item">
        <img 
          src="assets/gallery-2.webp" 
          alt="[Descriptive alt text for image 2]" 
          class="gallery__img"
          width="600" 
          height="400"
          loading="lazy"
        >
        <figcaption class="gallery__overlay">
          <span class="gallery__icon" aria-hidden="true">🔍</span>
          <span class="gallery__label">View</span>
        </figcaption>
      </figure>

      <figure class="gallery__item">
        <img 
          src="assets/gallery-3.webp" 
          alt="[Descriptive alt text for image 3]" 
          class="gallery__img"
          width="600" 
          height="400"
          loading="lazy"
        >
        <figcaption class="gallery__overlay">
          <span class="gallery__icon" aria-hidden="true">🔍</span>
          <span class="gallery__label">View</span>
        </figcaption>
      </figure>

      <figure class="gallery__item">
        <img 
          src="assets/gallery-4.webp" 
          alt="[Descriptive alt text for image 4]" 
          class="gallery__img"
          width="600" 
          height="400"
          loading="lazy"
        >
        <figcaption class="gallery__overlay">
          <span class="gallery__icon" aria-hidden="true">🔍</span>
          <span class="gallery__label">View</span>
        </figcaption>
      </figure>

      <figure class="gallery__item">
        <img 
          src="assets/gallery-5.webp" 
          alt="[Descriptive alt text for image 5]" 
          class="gallery__img"
          width="600" 
          height="400"
          loading="lazy"
        >
        <figcaption class="gallery__overlay">
          <span class="gallery__icon" aria-hidden="true">🔍</span>
          <span class="gallery__label">View</span>
        </figcaption>
      </figure>

      <figure class="gallery__item">
        <img 
          src="assets/gallery-6.webp" 
          alt="[Descriptive alt text for image 6]" 
          class="gallery__img"
          width="600" 
          height="400"
          loading="lazy"
        >
        <figcaption class="gallery__overlay">
          <span class="gallery__icon" aria-hidden="true">🔍</span>
          <span class="gallery__label">View</span>
        </figcaption>
      </figure>

    </div>
  </div>
</section>

<!-- Lightbox (place before </body>) -->
<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" style="display:none;">
  <button class="lightbox__close" id="lightboxClose" aria-label="Close image viewer">&times;</button>
  <img class="lightbox__img" id="lightboxImg" src="" alt="">
</div>
```

---

## CSS Styling

```css
/* Gallery Section */
.gallery {
  padding: var(--spacing-lg) 0;
  background-color: var(--color-bg);
}

.gallery__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--spacing-sm);
  margin-top: var(--spacing-md);
}

/* Gallery Item */
.gallery__item {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius);
  cursor: pointer;
  margin: 0; /* Reset figure default margin */
  aspect-ratio: 3 / 2;
}

.gallery__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.gallery__item:hover .gallery__img {
  transform: scale(1.05);
}

/* Hover Overlay */
.gallery__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.5);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.gallery__item:hover .gallery__overlay {
  opacity: 1;
}

.gallery__icon {
  font-size: 1.5rem;
  margin-bottom: 0.25rem;
}

.gallery__label {
  color: #fff;
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* Lightbox */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-md);
}

.lightbox__img {
  max-width: 90vw;
  max-height: 90vh;
  object-fit: contain;
  border-radius: var(--radius);
}

.lightbox__close {
  position: absolute;
  top: 1rem;
  right: 1.5rem;
  background: none;
  border: none;
  color: #fff;
  font-size: 2.5rem;
  cursor: pointer;
  line-height: 1;
  padding: 0.5rem;
  min-width: 44px;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.3s ease;
}

.lightbox__close:hover {
  opacity: 0.7;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .gallery__img {
    transition: none;
  }
  .gallery__overlay {
    transition: none;
  }
}
```

---

## JavaScript

```javascript
/**
 * Gallery Lightbox
 * Click an image to open full-screen. Close with × button or ESC key.
 */

const galleryItems = document.querySelectorAll('.gallery__item');
const lightbox = document.querySelector('#lightbox');
const lightboxImg = document.querySelector('#lightboxImg');
const lightboxClose = document.querySelector('#lightboxClose');

if (lightbox && galleryItems.length > 0) {

  // Open lightbox on image click
  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('.gallery__img');
      if (!img) return;

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.style.display = 'flex';
      document.body.style.overflow = 'hidden'; // Prevent background scroll
      lightboxClose.focus(); // Focus the close button for accessibility
    });
  });

  // Close lightbox — close button
  lightboxClose.addEventListener('click', closeLightbox);

  // Close lightbox — click outside image
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Close lightbox — ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.style.display === 'flex') {
      closeLightbox();
    }
  });

  function closeLightbox() {
    lightbox.style.display = 'none';
    document.body.style.overflow = '';
    lightboxImg.src = '';
  }
}
```

---

## Customization Notes

- Replace `assets/gallery-*.webp` with actual project images
- Always set descriptive `alt` text for each image
- All images use `loading="lazy"` for performance
- The grid auto-fills based on available width — no fixed column count needed
- For a masonry effect with varying heights, remove `aspect-ratio` and let images define their own height
