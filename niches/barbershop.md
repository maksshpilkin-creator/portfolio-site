# Barbershop Niche Guide

## Design Aesthetics

- **Vibe**: Masculine, vintage-modern, bold, confident. Think exposed brick, leather chairs, brass fixtures.
- **Colors**:
    - `--color-primary`: Deep Amber (#C8820E), Burnt Orange (#CC5500), or Classic Red (#B22222).
    - `--color-bg`: Dark Charcoal (#1A1A1A) or Off-White (#F5F0EB) depending on preset.
    - `--color-text`: White (#FFFFFF) for dark themes, Charcoal (#222222) for light themes.
    - `--font-heading`: Strong sans-serif (e.g., Bebas Neue, Oswald) or bold serif.
    - `--font-body`: Clean sans-serif (e.g., Inter, Barlow).
- **Overall Feel**: Clean lines with vintage accents. Old-school meets modern precision.

## Key Sections

1. **Hero**: Strong, cinematic image of a barber at work or a fresh haircut close-up. Bold H1 with the barbershop name and city. Primary CTA: "Book Your Cut".
2. **Services with Prices**: Clear, scannable price list. Group by category (Haircuts, Beard, Combos, Kids). Show duration and price side by side.
3. **Barbers / The Team**: Individual cards with photo, name, specialty, and years of experience. Optional: "Book with [Name]" button per barber.
4. **Walk-in vs Appointment**: Clear note about policy. Example: "Walk-ins welcome. For guaranteed time with your preferred barber, book online."
5. **Gallery**: Before/after cuts, shop interior, team photos. Instagram-style grid (use `components/gallery.md`).
6. **Testimonials**: Google review quotes with star ratings.
7. **Contact / Location**: Map, address, hours. Saturday hours are important to highlight.

## Copywriting Examples

- **H1**: "Precision Cuts. Bold Style. Right Here in [City]."
- **H2**: "Our Services" / "Meet the Barbers" / "Walk In or Book Ahead"
- **CTA**: "Book Your Cut" / "Reserve Your Chair" / "Walk In Today"

## Specific Features

- **Online Booking**: Primary CTA everywhere. Link to booking system or use `components/contact-form.md`.
- **Loyalty Card / Rewards**: Mention a loyalty program if applicable. Example: "Every 10th cut is on us."
- **Instagram Feed**: Show latest work. Link to Instagram profile in footer and hero trust bar.
- **First Visit Offer**: Optional banner: "First visit? Get 15% off your first cut."

## Recommended Preset

Use `presets/dark.md` for a bold, masculine feel. Alternatively, use a custom warm palette with `--color-bg: #F5F0EB` for a classic barbershop look.
