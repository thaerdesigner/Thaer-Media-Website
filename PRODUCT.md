# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: owners of small businesses in Palestine and the wider Arab world (shops, clinics, beauty and care centers, educational centers, study-abroad agencies, retail showrooms) who need a trusted designer for their social media accounts, visual identity, print materials, content and paid ads. They usually decide by browsing the portfolio and the published prices, then message on WhatsApp to place an order. Most read in Arabic; English is a full second language.

Secondary (confirmed by existing pages): learners who register for Thaer Media workshops and courses, such as "From Posts to Sales" / «من المنشور إلى المبيعات».

## Product Purpose

The site is the portfolio, price list and ordering front door for Thaer Media, the agency of designer Thaer AlQrenawi (ثائر القريناوي). It shows the work by category, publishes clear prices with a cart that sends the order by WhatsApp, and takes workshop registrations.

Success means:
- A visitor sends a WhatsApp message with a concrete request or a priced order from the pricing cart.
- A visitor trusts the studio's standard through the portfolio galleries and real client testimonials.

## Positioning

A personal designer and an agency at once: Thaer personally works on every project, while the studio covers design, content, motion and paid campaigns in one place. Prices are published openly, and the client talks to the designer directly on WhatsApp instead of going through account managers. The published track record is 12 years of experience, 500 completed projects and 100 clients (from `assets/js/data.js`; do not restate with different figures).

## Operating Context

- Visitors arrive mostly on phones, often from Instagram, Facebook, TikTok, X, Threads, LinkedIn and Behance profiles, or from a shared link previewed in WhatsApp (Open Graph previews matter).
- The conversion channel is WhatsApp with prefilled messages; there is no account or checkout on the site.
- Workshop registrations post to a Google Apps Script endpoint that writes to Google Sheets.
- Content is edited by hand in `assets/js/data.js` and in `data-ar`/`data-en` attributes, without a CMS.

## Capabilities and Constraints

- Static multi-page site in vanilla HTML, CSS and JavaScript, with no framework, bundler or build step. Hosted on GitHub Pages from `main` at the repository root under the custom domain thaerdesigner.com. Deployment settings, CNAME and domain are fixed.
- Routes: `/` home (services, work, about, process, testimonials), `/prices/` and its category sub-pages, `/contact/`, `/socialmedia.courses1/` workshop registration, `/courses.online` (served by `courses.online.html`), the galleries `/work.social/`, `/work.brand/`, `/work.ads/`, `/work.print/` and `/work.video/`, the standalone `/sponsor/`, and `404.html`. Legacy redirect routes also exist. Every route, canonical URL, SEO metadata, JSON-LD, Open Graph/Twitter tag, sitemap and robots entry must be preserved.
- Bilingual: Arabic (RTL, default) and English (LTR), with a language toggle, mirrored direction and language-specific assets (slides and covers have separate Arabic and English versions). Every text change updates both languages; no one-language-only UI strings.
- Dark and light themes, both first-class, with a theme toggle and theme-specific media (slides and video covers have light variants).
- Protected interactions: navigation and dropdowns, active states, theme and language toggles, floating WhatsApp button, forms and validation, WhatsApp prefilled messages, workshop registration, pricing cart and order flow, gallery tabs, lightboxes (arrows, swipe, pinch zoom), video player, and sponsor payment interactions.
- Shared code lives in `assets/css/site.css` and `assets/js/site.js`. The homepage uses `index.html`, `assets/css/home.css` and `assets/js/home.js`. Content data lives in `assets/js/data.js`, whose schema and bilingual data are preserved.
- `/sponsor/` is intentionally independent (`sponsor/sponsor.css`, `sponsor/sponsor.js`), is not linked from the site and keeps its own look. Its donation and payment content is never changed.
- Cache-busting query versions change only for files that actually changed, consistently on every page that loads them.
- No new dependencies.

## Brand Commitments

- Name: Thaer Media / وكالة ثائر ميديا, founded by Thaer AlQrenawi / ثائر القريناوي.
- Brand colors (immutable): primary green `#0F4A46`, gold `#E2B960`, off-white `#E9E7E6`, navy `#09204E`. Gold is an accent, not a dominant fill.
- Typefaces (immutable): Expo Arabic, hosted locally in `assets/fonts/` (weights 300 to 700), for Arabic; Manrope for English.
- The original logo (`assets/images/logo.webp`, `assets/images/logo-light.webp`) and all supplied images and artwork are preserved as-is: never recreated, replaced with generated approximations or cropped in ways that cut important content.
- Arabic tagline: «نوظِّفُ خبرتنا لنجاح علامتك التجارية، ونصنع لكَ حضوراً رقمياً متكاملاً.» It has no confirmed English tagline; the English site copy follows the same promise.
- Voice: warm, direct, first-person plural ("we listen, we plan, we create, we execute, we review and deliver"), and addresses the client personally.

## Evidence on Hand

- Portfolio artwork: `assets/gallery/social/` (with `thumbs/`), `assets/gallery/identity/`, `assets/gallery/ads/` (campaign result reports), `assets/gallery/print/covers/` and `print/artwork/`, and the short videos on `/work.video/`.
- Work-section covers in Arabic and English (`assets/work-covers/ar/`, `assets/work-covers/en/`), including an animated content cover with a light variant.
- Homepage slides and videos for the workshops (`assets/ad-slides/`), in Arabic, English and light versions.
- Portraits of Thaer for the home, contact and course pages, in dark and light variants, and a workspace photo (`assets/images/`).
- Real client testimonials with client logos (`assets/images/clients/`), stored verbatim in `assets/js/data.js` under `home.testimonials`. Clients include Golden Dent Clinic, Tuleen Hair & Skin Care Center, UniWay, Al-Saad Educational Center, Medical Store, Twix and Milano Youth Suits Showroom.
- Published prices and packages in `assets/js/data.js` under `pricing` (in USD with ILS equivalents).
- Metrics: 12 years, 500 projects, 100 clients (`home.metrics`).
- Do not invent or rewrite testimonials, project details, metrics, prices, service claims, registration data, or sponsorship and payment details. Registrant phone numbers and emails are private and never displayed.

## Product Principles

1. **The work is the proof.** Real portfolio artwork and real client words do the persuading; presentation serves them and never crops or competes with them.
2. **One clear path to WhatsApp.** Every surface should make it obvious how to ask, order or register, and the existing order and registration flows must keep working.
3. **Arabic first, English equal.** RTL Arabic is the default experience, and English, LTR, light and dark are each finished to the same standard.
4. **A person, not a faceless agency.** The studio shows Thaer's own direct, personal involvement as a strength.
5. **Honest and specific.** Published prices, real metrics and real client names; no inflated claims.

## Accessibility & Inclusion

- Keep semantic HTML, keyboard navigation, visible focus, accessible labels and sufficient color contrast in both themes and both languages.
- Respect `prefers-reduced-motion` everywhere; prefer subtle interaction states over continuous ambient motion.
- Mobile is composed intentionally, not squeezed desktop. Verify at 1440, 1280, 768, 390 and 360 px.
