# Thaer Media — Project Rules & Design Engineering Brief

## Project architecture
- This is a static multi-page website built with vanilla HTML, CSS, and JavaScript.
- Do not migrate to React, Next.js, TypeScript, a bundler, or a framework.
- No build step or package installation is required for normal development.
- Shared assets and behaviour live in assets/css/site.css and assets/js/site.js.
- Homepage implementation: index.html, assets/css/home.css, assets/js/home.js.
- Content data: assets/js/data.js. Preserve its schema and bilingual data.
- Inner pages use their own HTML/CSS/JS files.
- The /sponsor/ page is intentionally independent with sponsor/sponsor.css and sponsor/sponsor.js.

## Brand system — immutable
- Primary green: #0F4A46
- Gold: #E2B960
- Off-white: #E9E7E6
- Navy: #09204E
- Arabic typeface: locally hosted Expo Arabic in assets/fonts/.
- English typeface: Manrope.
- Preserve the original logo and all supplied images/artwork. Never recreate or replace them with generated approximations.
- Use brand colors through a coherent token system. Do not introduce unrelated palette colors.
- Gold is an accent, not a dominant fill everywhere.

## Language and direction
- Arabic is RTL; English is LTR.
- Preserve existing language toggle, translations, data-ar/data-en behaviour, direction mirroring, and language-specific assets.
- Any text/content correction must update Arabic and English together.
- Do not hard-code one-language-only UI strings.

## Protected content and functionality
- Preserve all existing page routes, canonical URLs, SEO metadata, JSON-LD, Open Graph/Twitter metadata, sitemap and robots configuration.
- Preserve navigation, dropdowns, active states, theme toggle, language toggle, floating WhatsApp, forms, validation, WhatsApp prefilled messages, workshop registrations, Google Sheets integration, pricing cart/order flow, gallery tabs, lightboxes, video player, and sponsor payment interactions.
- Never invent or rewrite client testimonials, project details, metrics, prices, service claims, registration data, or sponsorship/payment details.
- Never expose private registrant phone numbers or email addresses.
- Do not modify business content unless explicitly instructed.
- Preserve the homepage header, hero composition, and the approved services section structure. Improve styling and hierarchy without replacing their approved layout/content.
- Keep /sponsor/ visually independent. Do not force it into the main agency palette or modify its donation/payment content.

## Design direction
- Aim for a distinctive, editorial, premium creative-agency experience — not a generic AI landing-page template.
- Reduce repetitive card grids, decorative blobs, always-on glow, excessive gradients, excessive glassmorphism/backdrop blur, large uniform corner radii, gratuitous shadows, random pills, and meaningless animations.
- Use strong typography, deliberate spacing, editorial composition, image-led portfolio presentation, restrained contrast, and purposeful motion.
- Avoid making every section look alike. A component's visual treatment must follow its content and purpose.
- Preserve image aspect ratios and artwork composition; do not crop important content.
- Keep dark/light modes equally considered and accessible.
- Mobile must be intentionally composed, not merely squeezed desktop.

## Motion and accessibility
- Prefer subtle interaction states over continuous ambient animation.
- Respect prefers-reduced-motion everywhere.
- Preserve keyboard navigation, visible focus, semantic HTML, accessible labels, and sufficient color contrast.
- Do not remove accessibility features for visual minimalism.

## Technical and release rules
- Keep the vanilla HTML/CSS/JS architecture.
- Minimize changed files and avoid duplicated/overriding CSS.
- Prefer editing existing design tokens and relevant component rules over appending large override patches.
- Avoid new dependencies.
- Keep responsive breakpoints coherent and test 1440px, 1280px, 768px, 390px, and 360px.
- Update cache-busting query versions only for files actually changed, consistently across all pages that load them.
- GitHub Pages publishes from branch main, repository root. Never change deployment settings, CNAME, publishing source, branch, or domain.
- Work only on the designated feature branch unless explicitly instructed otherwise.
- Do not merge or deploy without explicit approval.

## Workflow
1. Inspect the exact files needed for the requested change; do not re-audit the entire repository for every task.
2. State a concise implementation plan and identify protected files/features.
3. Make the smallest coherent set of changes.
4. Verify affected pages, language/theme variants, responsive states, and interactions.
5. Report changed files, tests performed, and any unverified items.
