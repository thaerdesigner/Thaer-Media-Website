# Hallmark for Thaer Media

The project rules for every Hallmark run in this repository. Order of authority: the owner's words, `CLAUDE.md`, `PRODUCT.md`, `DESIGN.md`, this file, then the rest of Hallmark.

## What changes from stock Hallmark

- **The system is locked.** `DESIGN.md` is the design system: palette, Expo Arabic and Manrope, dark and light themes. Never deal a theme, scaffold a theme, add a font or use the photo library. A redesign changes composition, hierarchy, spacing and craft, inside the brand. Moving the brand itself (such as token values to the official hex) is an owner decision.
- **Real content only.** Copy, prices, reviews and artwork stay as they are unless the owner asks. Images are Thaer's own work, never stock or generated.
- **Arabic first.** Judge RTL Arabic first, then mirrored English, each in dark and light. Hallmark's copy and letter-spacing rules were written for English: apply them to Arabic with judgement, and never add letter-spacing to Arabic.
- **`/sponsor/` is out of scope.** Audit or change it only when the owner names it.
- **No stamp.** Do not write the Hallmark stamp, its waiver lines or its log into the site's CSS. Exceptions live in `thaer-gates.json`.
- **Vanilla stack.** No framework or build step. Edit existing rules and tokens; no override layers. Bump `?v=` for changed files on every page that loads them.
- **Release.** Work on a branch, show the owner, publish to `main` only on explicit approval.
- **Impeccable** stays the skill named in `CLAUDE.md`. On a Hallmark run use it for a second opinion; do not run two redesigns.

## Gates

`thaer-gates.json` sorts the linter's findings:

- **approved**: a documented or owner-approved choice. Do not report it as a fault or "fix" it.
- **owner**: Hallmark objects to something the live site uses on purpose. Report it with a recommendation; change it only on the owner's yes.
- Everything else binds as Hallmark wrote it. Contrast, focus, reduced motion, horizontal scroll and invented facts can never be listed as approved.

Add a gate to `approved` only when the owner approves that choice, with the reason.

## Audit

```
node .claude/skills/hallmark/scripts/thaer-audit.mjs / /prices/ /contact.html
```

It lints a temporary copy of the committed site (`--worktree` for uncommitted files), renders each route, and prints the findings in three groups. The folder it prints holds the screenshots and the full list. The repository is not touched. Then walk the judged gates (`gates.md` § 5) from the screenshots, in both languages and themes, and check each finding before reporting it: the linter gives false positives. The report to the owner is short, in Arabic, most important first.

## Whole-site redesign

1. **Audit every page** and agree with the owner on what stays and what is wrong. No edits yet.
2. **Direction**: one plan for the whole site, then the homepage only, on a branch, shown as before and after. Wait for approval.
3. **Shared parts** (tokens, header, footer, buttons, cards), then one page group at a time: home, portfolio, prices, courses, contact. Each group is approved before the next.
4. **Verify** each group at 1440, 1280, 768, 390 and 360px, both languages and themes, and test: WhatsApp links, registration forms and the Google Sheet request (intercept it, never send test rows without permission), the pricing order, galleries, video, language and theme toggles. URLs, SEO tags, JSON-LD and sitemap stay the same.

`redesign.md` still governs what a redesign keeps. Its scaffold and theme steps do not apply here.
