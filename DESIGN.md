---
name: Thaer Media
description: "نوظِّفُ خبرتنا لنجاح علامتك التجارية، ونصنع لكَ حضوراً رقمياً متكاملاً."
colors:
  brand-green: "#0F4A46"
  brand-gold: "#E2B960"
  brand-off-white: "#E9E7E6"
  brand-navy: "#09204E"
  studio-teal: "#147467"
  studio-teal-deep: "#073237"
  night-green-bg: "#083f39"
  night-green-surface: "#0a463f"
  night-green-menu: "#05342f"
  lamp-gold: "#edbd4d"
  lamp-gold-soft: "#f3d27e"
  chalk-text: "#f4f7f3"
  chalk-text-muted: "rgba(244,247,243,.74)"
  chalk-text-subtle: "rgba(244,247,243,.56)"
  teal-border: "rgba(124,203,183,.22)"
  teal-border-strong: "rgba(124,203,183,.4)"
  ink-on-gold: "#1c1606"
  paper-bg: "#f4f9f5"
  paper-surface: "#ffffff"
  forest-text: "#073b36"
  forest-text-muted: "rgba(6,40,37,.76)"
  forest-accent: "#0b6b5b"
  forest-button: "#0b725e"
  forest-border: "rgba(7,80,71,.14)"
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
  md: "20px"
  lg: "28px"
  pill: "999px"
spacing:
  gutter: "clamp(24px, 6vw, 40px)"
  section: "clamp(48px, 6vw, 80px)"
  container: "1200px"
  header: "76px"
  grid-gap: "20px"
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
    backgroundColor: "rgba(255,255,255,.08)"
    textColor: "{colors.chalk-text}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-sm:
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "42px"
  icon-button:
    backgroundColor: "rgba(255,255,255,.08)"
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
    backgroundColor: "rgba(5,70,62,.72)"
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

<!-- Documented from the incumbent code (assets/css/site.css, home.css, gallery.css) on 2026-12-10. Product truth lives in PRODUCT.md; project rules live in CLAUDE.md. -->

## Overview

**Creative North Star: "The Designer's Studio"**

The site is a designer's own studio rather than a faceless agency lobby. Deep green is the room, gold is a small signature in the corner, and the work itself, meaning real social posts, identities, print pieces, campaign reports and short films, sits at the center of every wall. Visitors should feel they have walked into a confident, personal workspace where one experienced designer shows real projects and invites them to start a conversation on WhatsApp.

The incumbent implementation already sets that room: a dark green night theme with a fully equal light "paper" theme, Expo Arabic leading in right-to-left Arabic with Manrope as the English voice, pill-shaped controls, a soft grid texture and a gold call to action. It also carries more decoration than the North Star needs. Glass blur on the header and labels, layered radial gradients, ambient glows behind cards and CTAs, and always-on floating and pulsing animation all compete with the artwork. This document records that system exactly as it ships and states the direction CLAUDE.md sets for future work: calmer surfaces, fewer shadows and blurs, gold as an accent only, and motion that answers interaction instead of running in the background.

Confirmed rejections (from CLAUDE.md): a generic AI landing-page template; repetitive card grids; decorative blobs; always-on glow; excessive gradients and glassmorphism; large uniform corner radii; gratuitous shadows; random pills; meaningless animation; generated stand-ins for the logo or supplied artwork.

**Key Characteristics:**
- Arabic-first, right-to-left by default, with English, light and dark themes each finished to the same standard.
- Deep-green ground with gold reserved for the primary action, key numbers and small signatures.
- Portfolio imagery shown at its true aspect ratio and never cropped through important content.
- Rounded, pill-based controls and 20 to 28px rounded panels in the current code.
- Every path leads to WhatsApp: the floating button, CTA bands, pricing cart and contact form.

## Colors

The palette is a single family of deep greens lit by one warm gold, mirrored into a pale green-white paper theme for light mode.

### Brand reference (binding, from CLAUDE.md)
- **Brand Green** (#0F4A46): the official primary green of the identity.
- **Brand Gold** (#E2B960): the official gold; an accent, never a dominant fill.
- **Brand Off-White** (#E9E7E6): the official off-white.
- **Brand Navy** (#09204E): the official navy.

### Primary (as implemented)
- **Studio Teal** (#147467, `--brand`): the mid green used for brand fills and glows.
- **Studio Teal Deep** (#073237, `--brand-deep`): the darkest green.
- **Night Green** (#083f39, `--bg`): the dark-theme page ground, under a fixed gradient with two soft radial washes and a 60px grid of hairlines.
- **Night Green Surface** (#0a463f, `--surface-solid`) and **Night Green Menu** (#05342f, `--menu-bg`): solid panels, the mobile menu and toasts.

### Secondary (as implemented)
- **Lamp Gold** (#edbd4d, `--gold`) and **Lamp Gold Soft** (#f3d27e, `--gold-soft`): dark-theme accent text, metric numbers, focus rings and the primary button, which is a gold gradient from #f1c64f to #d5a033 with **Ink on Gold** (#1c1606) text.
- **Forest Accent** (#0b6b5b): replaces gold as accent text in the light theme, and **Forest Button** (#0b725e to #075047 gradient) is the light-theme primary button.

### Neutral (as implemented)
- **Chalk Text** (#f4f7f3) with muted (74%) and subtle (56%) alpha steps for dark-theme text.
- **Forest Text** (#073b36) with muted (76%) and subtle (68%) alpha steps for light-theme text.
- **Paper** (#f4f9f5 ground, #ffffff surface): the light-theme page and panels.
- **Teal Border** (rgba(124,203,183,.22), strong .4) in dark; **Forest Border** (rgba(7,80,71,.14), strong .3) in light.

### Functional
- **WhatsApp Green** (#25d366): only on the floating WhatsApp button and the registration toast icon.
- **Error** (#ffb4a8 text and #f08a7a border in dark; #b3261e in light) and **Success** (#7ee2a6 in dark; #0b6b3a in light) for form status.

### Named Rules
**The Brand Reference Rule.** The four brand colors above are the binding reference. The current tokens are close variants (for example Lamp Gold #edbd4d instead of Brand Gold #E2B960), and Brand Navy and Brand Off-White are not used anywhere in the code yet. Aligning the tokens to the brand values is an open design decision: it is never done silently or as a side effect of another task, and any alignment happens in the tokens in `site.css`, not as per-component overrides.

**The Lamp Rule.** Gold lights a few things at a time: the primary action, key numbers, the active nav item and focus. It is never a page or section background.

**The Two Rooms Rule.** Dark and light are separate, complete palettes defined by `:root` and `:root[data-theme="light"]` custom properties. A component that hard-codes a dark-theme value must also define its light-theme value.

## Typography

**Arabic Font:** Expo Arabic (locally hosted, weights 300 to 700, falling back to Tahoma and Segoe UI). It is the default voice of the site.
**English Font:** Manrope (Google Fonts, weights 400 to 800, falling back to Segoe UI, Roboto and Arial). It applies when `html[lang="en"]`.

Both families are binding brand choices. Headings are heavy (800) and tight; body text is regular with generous Arabic line height.

### Hierarchy
- **Display** (800, clamp 1.85 to 3.5rem, line height 1.25 in Arabic; 1.12 with -0.02em tracking in English): the homepage hero headline only.
- **Headline** (800, clamp 1.7 to 2.6rem, `--fs-h1`): inner-page hero titles.
- **Title** (800, clamp 1.45 to 2.15rem, `--fs-h2`): section headings and CTA headings.
- **Subtitle** (800, clamp 1.12 to 1.3rem, `--fs-h3`): card and component titles.
- **Lead** (400, clamp 1 to 1.12rem): section intros, capped at 62ch in muted text.
- **Body** (400, 1rem, line height 1.65 in Arabic and 1.55 in English).
- **Label** (600 to 800, .875rem, `--fs-small`): eyebrows, breadcrumbs, field labels, metric captions and footer copy.
- **Metric** (800, clamp 1.7 to 2.4rem, tabular numbers): the experience numbers, always set left-to-right.

### Named Rules
**The Mirrored Voice Rule.** Arabic and English are one hierarchy in two voices: every role exists in both, line heights and tracking are tuned per language, and numbers and amounts stay in their typed left-to-right order (`.num-ltr`, `direction:ltr` on metrics, phone and email fields).

## Layout

- **Container:** 1200px maximum, with side gutters of clamp(24px, 6vw, 40px) that also respect the phone's safe-area insets.
- **Vertical rhythm:** sections are padded by clamp(48px, 6vw, 80px), and consecutive sections drop their top padding. Section heads sit clamp(22px, 3vw, 36px) above their content.
- **Grids:** services use 3 columns (bento and compact variants exist), the home work covers 2 columns of 3:2 cards with a full-width video cover, galleries 2 columns with clamp(10px, 2vw, 22px) gaps, and the footer 4 columns (1.5fr 1fr 1fr 1.2fr). The standard grid gap is 20px.
- **Header:** sticky, 76px tall, a floating pill-shaped bar inset 14px from the top.
- **Breakpoints in use:** 1080px (header collapses to a menu), 960px, 900px (footer goes to 2 columns), 700px, 640px, 600px, 560px (form rows stack), 520px, 480px (compact phone header and footer), 400px and 340px. CLAUDE.md requires verification at 1440, 1280, 768, 390 and 360px.
- **Direction:** layout uses logical properties (`inset-inline`, `margin-inline`, `padding-inline`), so RTL and LTR mirror without separate rules; directional icons are flipped with `scaleX(-1)` in RTL.

## Elevation & Depth

The current system is layered: panels are translucent gradients with a 1px top inner highlight, a small ambient shadow and, on the header and some labels, a frosted backdrop blur. Scrolling deepens the header shadow and makes its fill more opaque.

**Shadow Vocabulary:**
- **Small** (`--shadow-sm`: 0 4px 14px rgba(0,22,20,.22) in dark, rgba(14,48,39,.08) in light): cards, nav bar, gallery tiles, work covers.
- **Large** (`--shadow`: two stacked layers, 0 10px 24px and 0 24px 64px): scrolled header, menus, toasts, CTA band, hovered gallery tiles.
- **Inner highlight** (`--inset-highlight`: inset 0 1px 0 rgba(255,255,255,.14) in dark, .9 in light): the top edge of every card-like surface.
- **Gold button glow** (`--btn-primary-shadow`: 0 10px 26px rgba(213,160,51,.28)): the primary button only.
- **Focus ring** (`--focus-ring`: 0 0 0 3px gold at 55% in dark, forest at 45% in light).

### Named Rules
**The Quiet Surface Rule.** For new and revised work, depth comes from tonal steps between greens and from hairline borders first. Shadows stay at the small level unless an element truly floats (menu, toast, dialog). Backdrop blur is limited to the sticky header. Glow layers behind cards and CTAs are not extended to new components.

## Shapes

- **Radii:** 12px (`--radius-sm`) for fields, form status and menu links; 20px (`--radius`) for cards and gallery tiles; 28px (`--radius-lg`) for work covers, the mobile menu and the CTA band; fully round (999px) for buttons, the nav bar, eyebrows and icon buttons.
- **Signature shapes:** the portrait frame is a 4:5 pill (fully rounded) with a gold outer hairline ring 28px outside it; testimonial bubbles are speech-shaped, rounded 22px with one 6px corner on the speaker's side, mirrored for RTL and LTR.
- **Borders:** 1px everywhere, with a normal and a strong alpha step per theme.
- **Media:** images keep their native aspect ratio inside fixed frames (4:5 for social, 4:3 for identity and print, 3:2 for work covers) with `object-fit: cover`. Supplied artwork that must not be cropped opens uncropped in the lightbox.

### Named Rules
**The Varied Corner Rule.** Corner radius follows purpose: controls are round, media frames are softly rounded, and long editorial bands may be squarer. New work avoids putting the same large radius on everything.

## Homepage Rules (owner-approved, binding)

These rules were set by the owner for the homepage (`index.html`, `home.css`, `home.js`). On the homepage they win over any older rule in this file. Other pages keep their current design until the owner asks for a change there.

### Text
- **One-line titles.** A section title stays on one line. Only a title that would drop below 17px on a phone may take two lines, and then its first line is full.
- **The description matches the title.** It starts at the title's start edge and its first line ends at the title's end edge. A second line may be shorter. Text is justified. `data-fit` in `home.js` does the measuring; short copy that cannot reach the edge without being oversized stays shorter.
- **Text is live.** Slide text is written in the page in Arabic and English, never baked into an image.

### Color
- **On green:** title or title word in gold, everything else white.
- **On white (light theme):** the inverse. A calm white ground, title or title word in green, everything else near-black.

### Photos
- **Never crop the owner's photos.** They keep their own proportions at every width (hero 4:5, slide portraits 3:4, workspace photo 746:539).
- **A different shape is filled, not cropped.** When a frame needs another shape, show the whole photo and extend its own background into the empty sides.

### Space
- **No large negative space.** Text beside a photo fills the photo's height and width: group it (message, actions, numbers), put equal gaps between the groups, and line up its first and last edges with the photo. Grow the type before leaving a hole, and never add filler copy or crowd the elements.
- **Boxes fit their content.** A box is never much wider or taller than what is in it.
- **The hero is not a card.** Its text sits directly on the page.

### Glass
- **Liquid glass in three places only:** the scrolled header, its menus, and the capsule on the hero photo.

### Slides and work covers
- **One template for all slides:** media at the start edge, text beside it, the same height, margin and type.
- **Covers show real work only,** on one shared grid with equal margins and corners. No stock art and no generic mockups.

## Components

**Buttons.** Confident pills that carry the conversion path.
- Primary: 52px tall, 26px side padding, weight 800. Dark theme uses a gold gradient (#f1c64f to #d5a033) with ink text and a gold glow; light theme uses a forest gradient (#0b725e to #075047) with white text. Hover lifts 2px and adds a faint gold ring.
- Ghost: translucent fill and a strong border; hover lifts 2px and turns border and text to the accent color.
- Small (42px, 18px padding) and block (full width, wraps long English labels) variants exist. Arrow icons nudge 3px toward the reading direction on hover.
- Focus shows the theme focus ring around the pill.

**Icon buttons.** 42px circles (40px on phones) with a hairline border, used for the theme, language and menu toggles; hover turns them to the accent color.

**Navigation.** A floating pill bar with the logo (38px, 32px on phones), text links in muted weight 600, and toggles. The active page is shown in accent color with a 2px underline. Below 1080px the links become a dropdown panel (28px radius, solid menu color, large shadow) that fades and slides 8px into place.

**Eyebrow.** A small pill label with a gold dot, used above headings. It currently carries a backdrop blur and a pulsing dot, and has an `--on-media` variant for use over imagery.

**Cards.** Translucent gradient panels with a 20px radius, hairline border, inner highlight and small shadow. On mouse devices, a soft spotlight follows the cursor. Service cards add ambient glow layers that drift continuously.

**Work covers.** 3:2 image or muted video covers with a 28px radius and a dark gradient scrim from the bottom for the title. The video cover spans the full row. Hover slowly scales the media by 3%.

**Gallery tiles and lightbox.** Tiles have an 8px padded frame (20px radius) around the artwork, with a zoom badge that appears on hover. Hover lifts the tile 4px and scales the artwork 4%. The lightbox supports arrows, swipe and pinch zoom.

**Testimonials.** Speech-bubble cards with the client's logo or initial, a large faint quote mark, the client's real words and the service provided. On laptops and tablets one review shows at a time.

**Metrics.** Three numbers in the hero (years, projects, clients) separated by hairlines, set large in gold (forest in light theme) with tabular figures.

**Inputs and forms.** 52px fields with a 12px radius, a dark translucent fill (white in light theme) and a hairline border. Hover strengthens the border, and focus turns it to the accent color with the focus ring. Phone and email fields are always left-to-right. Invalid fields show a coral (dark) or red (light) border with a message below. Form status messages show success in green and error in red.

**CTA band.** A centered closing panel with a 28px radius on a deep green gradient with gold and teal washes and a slowly drifting glow, holding a title, lead and primary and ghost buttons. The light theme switches it to a white-to-mint panel.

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
- **Do** build depth with tonal green steps and 1px hairlines first, and keep shadows at the small level (`--shadow-sm`) except for floating layers.
- **Do** tie motion to interaction (hover, focus, open, reveal once) using `--ease` (cubic-bezier(.2,.8,.2,1)) at about .2 to .3s, and keep the `prefers-reduced-motion` reset working.
- **Do** keep the visible focus ring (`--focus-ring`) on every interactive element.

### Don't:
- **Don't** replace the incumbent tokens with the brand hex values, or the reverse, as a side effect of another task; it is an open decision.
- **Don't** add new glow layers, radial-gradient blobs or backdrop blurs to components; the existing ones are not a pattern to extend.
- **Don't** add continuous ambient animation (floating, pulsing, drifting) to new elements.
- **Don't** use gold as a large background fill, or introduce colors outside the green and gold family, except the functional WhatsApp, error and success colors.
- **Don't** apply the same large radius to every element, or turn every label into a pill.
- **Don't** crop supplied artwork through important content or recreate the logo or artwork.
- **Don't** bring `/sponsor/` into this system; it keeps its own independent styles.
