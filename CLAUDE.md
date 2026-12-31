# Thaer Media — Project Rules & Design Engineering Brief

## Mandatory design references
Before any task that creates, edits, reviews, or refines the website's UI or visual assets:
1. Read `PRODUCT.md` for product purpose, audience, constraints, and protected functionality.
2. Read `DESIGN.md` as the binding design system: brand palette, typography, layout, components, themes, and named rules.
3. Read `.impeccable/design.json` when working with design tokens or components.
4. Use the installed `impeccable` skill for design work. Follow its setup and relevant playbook; do not skip its required context or craft-floor steps.
5. Treat these project references as authoritative. Do not invent a new visual direction, silently change brand tokens, or replace approved layouts. If a request conflicts with a documented rule, explain the conflict and ask before overriding it.

These references are project instructions, not optional background reading. Do not regenerate or rewrite them as part of an unrelated task.

## Project architecture
- Static multi-page website built with vanilla HTML, CSS, and JavaScript.
- Do not migrate to React, Next.js, TypeScript, a bundler, or a framework.
- No build step or package installation is required for normal development.
- Shared assets and behaviour: `assets/css/site.css`, `assets/js/site.js`.
- Homepage: `index.html`, `assets/css/home.css`, `assets/js/home.js`.
- Content data: `assets/js/data.js`; preserve its schema and bilingual data.
- Inner pages use their own HTML/CSS/JS files.
- `/sponsor/` loads only its own files, `sponsor/sponsor.css` and `sponsor/sponsor.js`; `/make.portfolio/` is one self-contained file. Both follow the site style: `/sponsor/` in light only, `/make.portfolio/` in dark only.

## Brand system — immutable
- Primary green: `#0F4A46`
- Gold: `#E2B960`
- Off-white: `#E9E7E6`
- Navy: `#09204E`
- Arabic typeface: locally hosted Expo Arabic in `assets/fonts/`.
- English typeface: Manrope.
- Preserve the original logo and all supplied images/artwork. Never recreate or replace them with generated approximations.
- Use brand colors through the documented token system. Do not introduce unrelated palette colors.
- Gold is an accent, not a dominant fill.

## Language and direction
- Arabic is RTL; English is LTR.
- Preserve language toggle, translations, `data-ar`/`data-en` behaviour, direction mirroring, and language-specific assets.
- Any text/content correction must update Arabic and English together.
- Do not hard-code one-language-only UI strings.

## Protected content and functionality
- Preserve all routes, canonical URLs, SEO metadata, JSON-LD, Open Graph/Twitter metadata, sitemap and robots configuration.
- Preserve navigation, dropdowns, active states, theme/language toggles, WhatsApp, forms, validation, registration, Google Sheets integration, pricing cart/order flow, galleries, lightboxes, video player, and sponsor payment interactions.
- Never invent or rewrite testimonials, project details, metrics, prices, service claims, registration data, or sponsorship/payment details.
- Never expose private registrant phone numbers or email addresses.
- Do not modify business content unless explicitly instructed.
- Preserve the approved homepage header, hero composition, and services section structure.
- Keep `/sponsor/` in the site style, light only; do not alter its donation/payment content.

## Design direction
- The owner approved one style for the whole site: the "Site Style" section of `DESIGN.md`. Every new page, section or edit uses it: `.card` tiles, `.disc` circles, flat `.btn` pills and the tokens in `assets/css/site.css`.
- Follow `DESIGN.md`; do not substitute personal taste for the approved design system.
- Avoid generic AI landing-page patterns, repetitive card grids, decorative blobs, always-on glow, excessive gradients/glassmorphism, gratuitous shadows, random pills, and meaningless animations.
- Use deliberate typography, spacing, hierarchy, editorial composition, real portfolio imagery, and purposeful motion.
- Preserve image aspect ratios and artwork composition; never crop important content.
- Keep dark/light modes equally considered and accessible.
- Mobile must be intentionally composed, not merely squeezed desktop.

## Motion and accessibility
- Prefer subtle interaction states over continuous ambient animation.
- Respect `prefers-reduced-motion`.
- Preserve keyboard navigation, visible focus, semantic HTML, accessible labels, and sufficient contrast.
- Do not remove accessibility features for visual minimalism.

## Technical and release rules
- Keep the vanilla HTML/CSS/JS architecture; avoid new dependencies.
- Minimize changed files and avoid duplicated/overriding CSS.
- Prefer editing existing design tokens and relevant component rules over appending large override patches.
- Verify at 1440px, 1280px, 768px, 390px, and 360px, in both languages and themes when affected.
- Update cache-busting query versions only for files actually changed, consistently across all pages.
- GitHub Pages publishes from `main`, repository root. Never change deployment settings, CNAME, publishing source, branch, or domain.
- Work only on a designated feature branch unless explicitly instructed otherwise.
- Do not merge or deploy without explicit approval.

## Working workflow
1. Understand the request and inspect only the files needed; do not re-audit the entire repository for every task.
2. Read the mandatory design references above for every UI/design task.
3. State a concise plan and identify protected files/features.
4. Make the smallest coherent change within scope.
5. Verify affected pages, language/theme variants, responsive states, and interactions.
6. Report changed files, tests performed, and anything not verified.

## Additional owner-specific rules
- Keep replies to the owner short, in Arabic, and without filler.
- In Arabic covers, align the main visual to the right and text to the left; mirror the composition for English.
- Keep cover text concise and avoid repeating information already shown on the page.
- Link-preview covers: 1200×800, white margin with a rounded frame (18px inset, 26px radius), under 300KB in `assets/previews/`; bump `?v=` when replaced. Keep about 120px safe margin around text. No logo on covers.
