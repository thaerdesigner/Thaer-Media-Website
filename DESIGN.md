---
name: Thaer Media
description: "نوظِّفُ خبرتنا لنجاح علامتك التجارية، ونصنع لكَ حضوراً رقمياً متكاملاً."
colors:
  brand-green: "#0F4A46"
  brand-gold: "#E2B960"
  brand-off-white: "#E9E7E6"
  brand-navy: "#09204E"
  night-green-bg: "#041c1a"
  night-green-surface: "#0b2d2a"
  night-green-menu: "#0b2d2a"
  lamp-gold: "#e2b960"
  lamp-gold-soft: "#f3d27e"
  chalk-text: "#f3f2f1"
  chalk-text-muted: "rgba(233,231,230,.78)"
  chalk-text-subtle: "rgba(233,231,230,.62)"
  teal-border: "rgba(233,231,230,.13)"
  teal-border-strong: "rgba(233,231,230,.26)"
  ink-on-gold: "#0b2422"
  paper-bg: "#fcfcfb"
  paper-surface: "#ffffff"
  forest-text: "#0a1615"
  forest-text-muted: "rgba(10,22,21,.76)"
  forest-accent: "#0f4a46"
  forest-button: "#0f4a46"
  forest-border: "rgba(15,74,70,.16)"
  light-bottom-left: "#1f6a60"
  light-top-right: "#13584f"
  disc: "#f3f2f1"
  disc-light: "#0f4a46"
  whatsapp-green: "#25d366"
  error-light: "#b3261e"
  error-dark: "#ffb4a8"
typography:
  display:
    fontFamily: "Expo Arabic, Tahoma, Segoe UI, sans-serif"
    fontSize: "clamp(1.85rem, 1rem + 3.3vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "0em"
  display-en:
    fontFamily: "Manrope, Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "clamp(1.6rem, .7rem + 3.6vw, 3.4rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Expo Arabic, Tahoma, Segoe UI, sans-serif"
    fontSize: "clamp(1.7rem, 1.2rem + 1.9vw, 2.6rem)"
    fontWeight: 800
    lineHeight: 1.35
  title:
    fontFamily: "Expo Arabic, Tahoma, Segoe UI, sans-serif"
    fontSize: "clamp(1.45rem, 1.1rem + 1.25vw, 2.15rem)"
    fontWeight: 800
    lineHeight: 1.35
  subtitle:
    fontFamily: "Expo Arabic, Tahoma, Segoe UI, sans-serif"
    fontSize: "clamp(1.12rem, 1.05rem + .3vw, 1.3rem)"
    fontWeight: 800
    lineHeight: 1.35
  lead:
    fontFamily: "Expo Arabic, Tahoma, Segoe UI, sans-serif"
    fontSize: "clamp(1rem, .96rem + .25vw, 1.12rem)"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Expo Arabic, Tahoma, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  body-en:
    fontFamily: "Manrope, Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Expo Arabic, Tahoma, Segoe UI, sans-serif"
    fontSize: ".875rem"
    fontWeight: 700
    lineHeight: 1.4
  metric:
    fontFamily: "Expo Arabic, Tahoma, Segoe UI, sans-serif"
    fontSize: "clamp(1.7rem, 1.3rem + 1.4vw, 2.4rem)"
    fontWeight: 800
    lineHeight: 1.1
    fontFeature: "tnum"
rounded:
  sm: "12px"
  md: "24px"
  lg: "24px"
  pill: "999px"
spacing:
  gutter: "clamp(24px, 6vw, 40px)"
  section: "clamp(48px, 6vw, 80px)"
  container: "1200px"
  header: "76px"
  grid-gap: "12px"
components:
  button-primary:
    backgroundColor: "{colors.lamp-gold}"
    textColor: "{colors.ink-on-gold}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-primary-light:
    backgroundColor: "{colors.forest-button}"
    textColor: "{colors.paper-surface}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-ghost:
    backgroundColor: "rgba(125,190,181,.1)"
    textColor: "{colors.chalk-text}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-sm:
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "42px"
  icon-button:
    backgroundColor: "rgba(125,190,181,.1)"
    textColor: "{colors.chalk-text}"
    rounded: "{rounded.pill}"
    size: "42px"
  card:
    backgroundColor: "{colors.night-green-surface}"
    textColor: "{colors.chalk-text}"
    rounded: "{rounded.md}"
    padding: "24px"
  field-input:
    backgroundColor: "rgba(0,0,0,.18)"
    textColor: "{colors.chalk-text}"
    rounded: "{rounded.sm}"
    padding: "13px 16px"
    height: "52px"
  nav-bar:
    backgroundColor: "rgba(4,28,26,.6)"
    textColor: "{colors.chalk-text-muted}"
    rounded: "{rounded.pill}"
    height: "64px"
  work-card:
    backgroundColor: "{colors.night-green-surface}"
    rounded: "{rounded.lg}"
  floating-whatsapp:
    backgroundColor: "{colors.whatsapp-green}"
    textColor: "{colors.paper-surface}"
    rounded: "{rounded.pill}"
    size: "56px"
---

# Design System: Thaer Media

<!-- Site-wide style approved by the owner. Tokens and shared parts: assets/css/site.css. Product truth lives in PRODUCT.md; project rules live in CLAUDE.md. -->

## Overview

**Creative North Star: "The Designer's Studio"**

The site is a designer's own studio rather than a faceless agency lobby. Deep green is the room, gold is a small signature in the corner, and the work itself, meaning real social posts, identities, print pieces, campaign reports and short films, sits at the center of every wall. Visitors should feel they have walked into a confident, personal workspace where one experienced designer shows real projects and invites them to start a conversation on WhatsApp.

The room is calm and lit from two corners. Everything in it is made from a few repeated parts: one tile, one disc, one button. A page earns its look from type, spacing and the work itself, not from effects. The owner approved this style for the whole site; it is the starting point for every new page, section or edit.

Confirmed rejections (from CLAUDE.md): a generic AI landing-page template; repetitive card grids; decorative blobs; always-on glow; excessive gradients and glassmorphism; gratuitous shadows; random pills; meaningless animation; generated stand-ins for the logo or supplied artwork.

**Key Characteristics:**
- Arabic-first, right-to-left by default, with English, light and dark themes each finished to the same standard.
- Deep-green ground with gold reserved for the primary action, key numbers and small signatures.
- Portfolio imagery shown at its true aspect ratio and never cropped through important content.
- One tile (24px corners), one disc, one flat pill button, repeated on every page.
- Every path leads to WhatsApp: the floating button, CTA bands, pricing cart and contact form.

## Site Style (owner-approved, every page)

These rules apply to every page and to anything added or edited later. They win over any older habit found in the code. Two standalone pages follow the same style in one theme each, with no theme toggle: `/sponsor/` in light only (its own `sponsor/sponsor.css`, tokens copied from the light set) and `/make.portfolio/` in dark only (styles inside the page, tokens copied from the dark set). The sample portfolio inside the `/make.portfolio/` preview is the visitor's own design and stays outside the style.

- **Ground:** one deep, still green (#041c1a) with a brand-green light in the bottom-left and top-right corners. No grid lines, no texture. In light, near-white (#fcfcfb) with pale green lights. It lives on `body::before` in `site.css`; pages never paint their own ground.
- **Tile (`.card`):** every box shares 24px corners, a hairline border and a faint light on its top edge. Tiles in a group sit 12px apart (`--tile-gap`). No drop shadow.
- **Disc (`.disc`, `.disc--num`):** a solid circle carries section icons, item icons, step numbers and button arrows. Off-white in dark, brand green in light. No tinted squares, no outlined numbers.
- **Button:** one flat color, never a gradient or a glow. A primary button that leads somewhere ends with `.icon-arrow`, which sits in a disc.
- **Section head:** `.disc` with an icon, then the title, then one quiet line under the title.
- **Headline:** a small line leads into a larger line that carries the message.
- **Color in titles:** the key words in gold and the rest white on green; green and near-black on white. Use `.kicker` for the key words.
- **Hover:** the border takes the accent color. Boxes do not lift, grow a shadow or glow.
- **Fit:** a box is not much larger than its content, and a layout leaves no large empty area beside its text.

**Adding something new:** build it from `.card`, `.disc`, `.btn` and `.section-head` with the tokens in `site.css`. Write a new color, radius or shadow only when no token fits, and add it to `site.css` for both themes.

## Colors

The palette is a single family of deep greens lit by one warm gold, mirrored into a pale green-white paper theme for light mode.

### Brand reference (binding, from CLAUDE.md)
- **Brand Green** (#0F4A46): the official primary green of the identity.
- **Brand Gold** (#E2B960): the official gold; an accent, never a dominant fill.
- **Brand Off-White** (#E9E7E6): the official off-white.
- **Brand Navy** (#09204E): the official navy.

### Dark theme
- **Night Green** (#041c1a, `--bg`): the page ground, with corner lights #1f6a60 (`--glow-a`) and #13584f (`--glow-b`). Below 1100px the first light dims to #14594f so text over it stays readable.
- **Night Green Surface** (#0b2d2a, `--surface-solid`, `--menu-bg`): solid panels, menus, dialogs and toasts.
- **Tile** (`--surface`): a pale green veil over the ground, 15% to 6%.
- **Brand Gold** (#E2B960, `--gold`, `--accent-text`): key title words, prices, the active state, focus and the primary button, with **Ink on Gold** (#0b2422) text.
- **Chalk Text** (#f3f2f1) with muted (78%) and subtle (62%) steps. Borders are off-white at 13%, strong 26%.
- **Disc** (#f3f2f1) with ink #0b2422.

### Light theme
- **Paper** (#fcfcfb ground, white tiles) with pale green corner lights #b9d6d1 and #dfece9.
- **Brand Green** (#0F4A46): takes every role gold has in dark, including the primary button (white text) and the disc.
- **Ink Text** (#0a1615) with muted (76%) and subtle (66%) steps. Borders are brand green at 16%, strong 32%.

### Functional
- **WhatsApp Green** (#25d366): only on the floating WhatsApp button and the registration toast icon.
- **Error** (#ffb4a8 text and #f08a7a border in dark; #b3261e in light) and **Success** (#7ee2a6 in dark; #0b6b3a in light) for form status.

### Named Rules
**The Brand Reference Rule.** There is one gold (#E2B960) and one brand green (#0F4A46) in the code. Lighter and darker greens in the tokens are steps of that green. Colors change in the tokens in `site.css`, never as per-component overrides.

**The Lamp Rule.** Gold lights a few things at a time: the primary action, key numbers, the active nav item and focus. It is never a page or section background.

**The Two Rooms Rule.** Dark and light are separate, complete palettes defined by `:root` and `:root[data-theme="light"]` custom properties. A component that hard-codes a dark-theme value must also define its light-theme value.

## Typography

**Arabic Font:** Expo Arabic (locally hosted, weights 300 to 700, falling back to Tahoma and Segoe UI). It is the default voice of the site.
**English Font:** Manrope (Google Fonts, weights 400 to 800, falling back to Segoe UI, Roboto and Arial). It applies when `html[lang="en"]`.

Both families are binding brand choices. Section titles are bold (700), card titles heavy (800); body text is regular with generous Arabic line height.

### Hierarchy
- **Display** (700, up to 4.5rem in Arabic and 4rem in English): the large line of the homepage headline only. The line that leads into it is 1.375 to 2.125rem, weight 600.
- **Headline** (800, clamp 1.7 to 2.6rem, `--fs-h1`): inner-page hero titles.
- **Title** (700, clamp 1.45 to 2.15rem, `--fs-h2`): section headings and CTA headings.
- **Subtitle** (800, clamp 1.12 to 1.3rem, `--fs-h3`): card and component titles.
- **Lead** (400, clamp 1 to 1.12rem): section intros, capped at 62ch in muted text.
- **Body** (400, 1rem, line height 1.65 in Arabic and 1.55 in English).
- **Label** (600 to 800, .875rem, `--fs-small`): eyebrows, breadcrumbs, field labels, metric captions and footer copy.
- **Metric** (800, clamp 1.7 to 2.4rem, tabular numbers): the experience numbers, always set left-to-right.

### Named Rules
**The Mirrored Voice Rule.** Arabic and English are one hierarchy in two voices: every role exists in both, line heights and tracking are tuned per language, and numbers and amounts stay in their typed left-to-right order (`.num-ltr`, `direction:ltr` on metrics, phone and email fields).

## Layout

- **Container:** 1200px maximum, with side gutters of clamp(24px, 6vw, 40px) that also respect the phone's safe-area insets.
- **Vertical rhythm:** sections are padded by clamp(48px, 6vw, 80px), and consecutive sections drop their top padding. The homepage uses clamp(72px, 8vw, 112px). Section heads sit 24px above their content.
- **Grids:** services use 3 columns (bento and compact variants exist), the home work covers 2 columns of 3:2 cards with a full-width video cover, galleries 2 columns with clamp(10px, 2vw, 22px) gaps, and the footer 4 columns (1.5fr 1fr 1fr 1.2fr). The standard gap between tiles is 12px.
- **Header:** sticky, 76px tall, a floating pill-shaped bar inset 14px from the top.
- **Breakpoints in use:** 1080px (header collapses to a menu), 960px, 900px (footer goes to 2 columns), 700px, 640px, 600px, 560px (form rows stack), 520px, 480px (compact phone header and footer), 400px and 340px. CLAUDE.md requires verification at 1440, 1280, 768, 390 and 360px.
- **Direction:** layout uses logical properties (`inset-inline`, `margin-inline`, `padding-inline`), so RTL and LTR mirror without separate rules; directional icons are flipped with `scaleX(-1)` in RTL.

## Elevation & Depth

Depth comes from the lit ground, the tile veil and hairlines. Tiles carry no drop shadow.

- **Top light** (`--inset-highlight`): a faint 1px light on the top edge of every tile.
- **Floating shadow** (`--shadow`): only for layers that truly float: the scrolled header, menus, dialogs and toasts.
- **Focus ring** (`--focus-ring`): 3px, gold in dark and green in light.
- `--shadow-sm` and `--btn-primary-shadow` are `none` and stay so.

### Named Rules
**The Quiet Surface Rule.** No glow behind cards or bands and no shadow under resting tiles. Backdrop blur belongs to the header, small labels over photos and `.card--glass` forms.

## Shapes

- **Radii:** 12px (`--radius-sm`) for fields, form status and menu links; 24px (`--radius`, `--radius-lg`) for every tile, cover, menu and band; 16px for a small box inside a tile; fully round (999px) for buttons, the nav bar, eyebrows and icon buttons.
- **Signature shapes:** the portrait frame is a 4:5 pill (fully rounded) with a gold outer hairline ring 28px outside it; the online course photo is a 24px tile set at a slight tilt.
- **Borders:** 1px everywhere, with a normal and a strong alpha step per theme.
- **Media:** images keep their native aspect ratio inside fixed frames (4:5 for social, 4:3 for identity and print, 3:2 for work covers) with `object-fit: cover`. Supplied artwork that must not be cropped opens uncropped in the lightbox.

### Named Rules
**The Varied Corner Rule.** Corner radius follows purpose: tiles are 24px, a box inside a tile is 16px, fields are 12px, controls and discs are round. No other radius.

## Components

**Buttons.** Confident pills that carry the conversion path.
- Primary: 52px tall, weight 800, flat gold with ink text; flat brand green with white text in light. With an arrow, the arrow sits in a 38px disc at the end. Hover lightens the fill slightly.
- Ghost: translucent fill and a strong border; hover turns border and text to the accent color.
- Small (42px, 30px arrow disc) and block (full width, wraps long English labels) variants exist.
- Focus shows the theme focus ring around the pill.
- The sponsor button keeps its gradient ring and heart; it is the only exception.

**Icon buttons.** 42px circles (40px on phones) with a hairline border, used for the theme, language and menu toggles; hover turns them to the accent color.

**Navigation.** A floating pill bar with the logo (38px, 32px on phones), text links in muted weight 600, and toggles. The active page is shown in accent color with a 2px underline. Below 1080px the links become a dropdown panel (24px radius, solid menu color, floating shadow) that fades and slides 8px into place.

**Eyebrow.** A small pill label with a gold dot, used above headings. It currently carries a backdrop blur and a pulsing dot, and has an `--on-media` variant for use over imagery.

**Cards.** The tile: 24px radius, hairline border, top light, no shadow. On mouse devices a soft spotlight follows the cursor. Service buttons, price cards, facts, steps and forms are all this tile.

**Work covers.** 3:2 image or muted video covers with a 24px radius and a dark gradient scrim from the bottom for the title. The video cover spans the full row. Hover slowly scales the media by 3%.

**Gallery tiles and lightbox.** Tiles have an 8px padded frame (24px radius) around the artwork, with a zoom badge that appears on hover. Hover turns the border to the accent and scales the artwork 4%. The lightbox supports arrows, swipe and pinch zoom.

**Testimonials.** Tiles with the client's logo or initial, a large faint quote mark, the client's real words and the service provided. On laptops and tablets one review shows at a time.

**Metrics.** Three numbers in the hero (years, projects, clients) each in its own tile, set large in the text color with tabular figures.

**Inputs and forms.** 52px fields with a 12px radius, a dark translucent fill (white in light theme) and a hairline border. Hover strengthens the border, and focus turns it to the accent color with the focus ring. Phone and email fields are always left-to-right. Invalid fields show a coral (dark) or red (light) border with a message below. Form status messages show success in green and error in red.

**CTA band.** A centered closing tile holding a title, lead and primary and ghost buttons.

**Floating WhatsApp (signature).** A 56px WhatsApp-green circle fixed to the end-side bottom corner (52px on phones), respecting safe areas. It currently floats and pulses continuously, and hides while a form or the footer is on screen so it never covers a field or the footer's own links.

**Registration toast.** A bottom-centered notification card announcing workshop registrations (names only, never contact details), with a WhatsApp-green check icon and a small gold call-to-action pill. It enters with a spring.

**Portrait.** Thaer's photo in a 4:5 pill frame on a green gradient, with separate dark and light photos that cross-fade with the theme. It currently drifts and has floating badges.

## Do's and Don'ts

### Do:
- **Do** treat the four brand colors (#0F4A46, #E2B960, #E9E7E6, #09204E) as the binding reference, and change color only through the custom properties in `assets/css/site.css`.
- **Do** keep gold to a few accents per view: the primary action, key numbers, the active state and focus.
- **Do** define every new color or surface for both `:root` and `:root[data-theme="light"]`, and check it in both themes and both languages.
- **Do** use logical properties so RTL Arabic and LTR English mirror automatically, and keep numbers, amounts, phones and emails left-to-right.
- **Do** let portfolio artwork lead at its native aspect ratio, and use the original logo files (`logo.webp`, `logo-light.webp`) only.
- **Do** build new parts from `.card`, `.disc`, `.btn` and `.section-head`, and keep shadows for floating layers only.
- **Do** tie motion to interaction (hover, focus, open, reveal once) using `--ease` (cubic-bezier(.2,.8,.2,1)) at about .2 to .3s, and keep the `prefers-reduced-motion` reset working.
- **Do** keep the visible focus ring (`--focus-ring`) on every interactive element.

### Don't:
- **Don't** give one page its own ground, tile, radius or button style; change the shared part in `site.css` instead.
- **Don't** use gradients on buttons, or lift boxes on hover.
- **Don't** add new glow layers, radial-gradient blobs or backdrop blurs to components; the existing ones are not a pattern to extend.
- **Don't** add continuous ambient animation (floating, pulsing, drifting) to new elements.
- **Don't** use gold as a large background fill, or introduce colors outside the green and gold family, except the functional WhatsApp, error and success colors.
- **Don't** turn every label into a pill.
- **Don't** crop supplied artwork through important content or recreate the logo or artwork.
- **Don't** add a dark theme to `/sponsor/` or a light theme to `/make.portfolio/`, and never change the sponsorship payment content.
