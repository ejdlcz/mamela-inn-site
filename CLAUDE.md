# Mamela's Inn website: design standards

Warm, boutique hospitality. It must look like the same business as the Mamela's Inn PMS.

## Brand
- Colors come only from `src/styles/variables.css` (rust `#b8420f`, ink `#231a12`, muted `#6b6156`, line `#e8e1d6`, tint `#f8ece7`).
- Use the logo files, never plain text: `logo.png` on light, `logo-light.png` on dark. Never stretch or recolor the portrait.
- Tagline: "At Home Tayo".

## Typography
- Headings: Fraunces (editorial serif), letter-spacing `-.02em`. UI, nav, rates and forms: Inter.
- Body text 16px with 1.6 line-height. Sentence case.

## Spacing and layout
- Section padding 56px on phones, 80–96px (never above 112px) on desktop. Content max-width 1200px.
- Clear hierarchy; no cluttered borders.

## No generic clutter
- No wireframe grids, heavy black borders, neon or over-saturated gradients.
- One button style (`.button`). Soft shadows, 1px hairline borders, warm neutral backgrounds.
- Real photos only. If one is missing, show "Photo coming soon", never another room's photo.

## Polish
- Sticky header with backdrop blur on scroll. Keep "Book Now" visible on phones.
- Align rate badges and booking inputs. Design mobile-first; respect reduced motion and keyboard focus.

## Facts
- Edit business details in `src/config/siteConfig.js`. Don't invent amenities, prices, policies or reviews.

## Page layout
- Full-bleed photo hero with dark overlay (no date bar); header is transparent until scrolled.
- Then amenities strip, about with offset photos, alternating room rows, location, booking.
- No testimonials, ratings or menus unless the owner supplies real ones.

## Design skill
- `.claude/skills/ui-ux-pro-max` is available for UX and accessibility checks.
- The brand rules above override its palette, font and style suggestions. No emoji as icons.
