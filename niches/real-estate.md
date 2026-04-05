# Real Estate / Realtor Niche Guide

## Design Aesthetics

- **Vibe**: Professional, trustworthy, premium, aspirational. Every element should communicate confidence and expertise.
- **Colors**:
    - `--color-primary`: Deep Navy (#1B2A4A), Slate Blue (#3D5A80), or Gold Accent (#C9A84C).
    - `--color-bg`: Clean White (#FFFFFF) or Soft Grey (#F7F8FA).
    - `--color-text`: Dark Charcoal (#1A1A2E).
    - `--color-text-light`: Warm Grey (#6B7280).
    - `--font-heading`: Classic serif (e.g., Playfair Display, Cormorant Garamond) for premium feel.
    - `--font-body`: Clean sans-serif (e.g., Inter, Source Sans Pro).
- **Overall Feel**: Magazine-quality. Large property photos, generous whitespace, understated luxury.

## Key Sections

1. **Hero**: Full-width background image of a stunning property or neighborhood. Overlay with H1 and a prominent search bar or "Find Your Home" CTA. Include trust badges: "500+ Homes Sold", "Top 1% Agent".
2. **Featured Listings Grid**: 3-column card grid (use `components/services.md` structure adapted for properties). Each card: property photo, price, beds/baths/sqft, neighborhood, "View Details" link.
3. **Agent Profile**: Professional headshot, name, credentials, short bio (2-3 sentences max), years of experience, contact button, and social links. Feels personal and trustworthy.
4. **Testimonials**: Quotes from real buyers and sellers with full name, neighborhood, and year. Example: "Sarah & James, Riverside — 2024".
5. **Process Steps (3 Steps)**: Visual 3-step flow showing how easy it is to work with the agent:
    - Step 1: **Search** — "Browse listings or tell us what you need"
    - Step 2: **Offer** — "We handle negotiations and paperwork"
    - Step 3: **Close** — "Get your keys and move in"
6. **Contact**: Full contact form (`components/contact-form.md`), direct phone, email, and office address.

## Copywriting Examples

- **H1**: "Find Your Perfect Home in [City]"
- **H2**: "Featured Properties" / "Why Work With [Agent Name]" / "How It Works"
- **CTA**: "Schedule a Showing" / "Get a Free Home Valuation" / "Explore Listings"

## Specific Features

- **Property Listing Cards**: Photo, price badge, key stats (beds/baths/sqft), neighborhood tag. Hover effect: slight zoom on image.
- **Mortgage Calculator**: Mention or embed a simple monthly payment calculator. Even a static "Estimate your payment" section with a CTA to a calculator tool adds value.
- **Virtual Tour**: Mention virtual tour availability on listings. Add a "Take a Virtual Tour" button on featured property cards.
- **Market Stats**: Optional section with local market data: median home price, days on market, inventory count. Builds authority.

## Recommended Preset

Use `presets/luxury.md` with a navy + gold color scheme for maximum professionalism. For a cleaner, more modern feel, use `presets/minimal.md` with charcoal text on white.
