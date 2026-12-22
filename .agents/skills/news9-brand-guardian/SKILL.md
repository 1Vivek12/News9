---
name: news9-brand-guardian
description: >-
  Audits and enforces strict brand fidelity for the NEWS9 – THE VOICE OF TRUTH news portal.
  Use this skill whenever reviewing, validating, designing, or modifying headers, mastheads,
  footers, logos, banners, dynamic portrait galleries, color palettes, typography, imagery,
  UI components, or editorial copy for NEWS9 to verify that the original user-supplied logo
  and banner are preserved exactly and that Deep Red, Royal Navy Blue, and White brand
  standards are upheld.
---

# NEWS9 Brand Guardian

This skill provides a repeatable brand-compliance audit and enforcement workflow for the **NEWS9 – THE VOICE OF TRUTH** news portal. It protects the exact integrity of the user-supplied logo and banner, enforces the approved color and typography system, verifies separation of the Dynamic Portrait Gallery from the untouched banner, and preserves broadcast-grade editorial credibility.

Always apply this skill alongside [news9-design-rules.md](../../rules/news9-design-rules.md).

---

## When to Activate

Activate this skill whenever:
- A header, masthead, navbar, hero, ticker, card set, or footer is created or updated.
- Brand assets (logo, banner, favicon, social preview image) are placed, referenced, or styled.
- Color tokens, CSS themes, fonts, or layout styles are introduced or refactored.
- Before handing off any completed NEWS9 page or milestone to the user.
- The user asks for a brand check, visual polish review, or design consistency audit.

---

## Core Non-Negotiables

1. **Brand Name & Tagline Exactness:** `NEWS9` (uppercase, no space) and `THE VOICE OF TRUTH` (exact wording — all caps, no trailing full stop).
2. **Original Asset Sanctity:** The user-supplied NEWS9 logo and banner must be preserved **byte-for-byte / visually unmodified**. Never redraw, vectorize, filter, tint, recolor, crop, stretch, fade, overwrite, or overlay elements on them.
3. **Banner & Portrait Gallery Separation:** The Dynamic Portrait Gallery must always remain a separate component positioned next to or immediately below the original masthead banner—never merged into or altering the banner itself.
4. **Color Discipline:** Strictly **Deep Red**, **Royal Navy Blue**, and **White** (plus minimal neutral grays for reading ink, borders, and light surfaces).
5. **Editorial Authority:** Sharp, calm, trustworthy newsroom presentation—zero playful/gimmicky visuals or clickbait UI clutter.

---

## Brand Audit Workflow

Run every step in order and record findings as `PASS`, `WARN`, `FAIL`, or `BLOCKED`.

### Step 1 — Inventory & Verify Original Brand Assets

1. Locate the user-supplied NEWS9 logo and banner files in the workspace (expected under a dedicated folder such as `assets/brand/`).
2. Confirm every reference in HTML, JSX, CSS, or templates points directly to those original files.
3. Scan for **unauthorized substitutes**:
   - Inline `<svg>` elements drawing a NEWS9 wordmark or box logo.
   - Styled `<span>`/`<div>`/`<h1>` text attempting to mimic the NEWS9 badge/logo.
   - AI-generated or placeholder image files masquerading as the NEWS9 logo or banner.
4. **If original assets are not yet supplied:** Mark asset placement as `BLOCKED — MISSING ORIGINAL ASSETS`, verify no fake substitute was created, and instruct the agent/user to supply the exact original files before finalizing the masthead.

### Step 2 — Inspect Logo & Banner Technical Integrity

For every instance of the NEWS9 logo or banner across code and styles, verify:

- [ ] **No Distortion:** Uses natural aspect ratio (`height: auto`, `max-width: 100%`, or `object-fit: contain`). Never stretched with mismatched fixed `width` and `height`, and never clipped with `object-fit: cover`.
- [ ] **No Visual Filters:** Zero `filter`, `backdrop-filter`, `mix-blend-mode`, `invert`, `brightness`, `contrast`, `hue-rotate`, `grayscale`, or reduced `opacity` applied to logo or banner elements.
- [ ] **No Overlays or Obstructions:** No text, breaking badges, search inputs, gradient scrims, buttons, or borders layered over top of the logo or banner.
- [ ] **Proper Clear Space:** Adequate padding surrounds the artwork on mobile, tablet, and desktop breakpoints without collisions or horizontal overflow.
- [ ] **Background Compatibility:** Placed on a clean background (typically White or matching Royal Navy Blue surface depending on the supplied asset) so edges look crisp and intentional—never creating harsh boxed clashes.
- [ ] **Accessible Attributes:** Includes accurate `alt` text (`"NEWS9 – THE VOICE OF TRUTH"` / `"NEWS9 – THE VOICE OF TRUTH banner"`), explicit dimensions to prevent layout shift, and `loading="eager"` when above the fold.
- [ ] **No Unapproved File Modification:** Confirm the file was not re-encoded, resized destructively, or overwritten by a build script.
- [ ] **Dynamic Portrait Gallery Isolation:** Verify the Dynamic Portrait Gallery is rendered as an independent sibling/section next to or immediately below the banner, uses separate asset storage (`assets/portraits/`), supports indefinite additions, editable names/captions, display-order control, and desktop/mobile layouts—without touching the original banner.

### Step 3 — Audit Color System & Balance

1. Inspect CSS custom properties, Tailwind/theme configs, and inline styles.
2. Check adherence to the approved NEWS9 palette:
   - **Deep Red** (`#9b111e`, `#7a0c16`, `#b71c1c`, `#fdf2f2`) — brand accent, active state, breaking/live indicators, CTAs.
   - **Royal Navy Blue** (`#0a1e42`, `#142f63`, `#06132b`, `#eef2f8`) — structural bars, navigation, headings, footer, authoritative feature bands.
   - **White & Editorial Neutrals** (`#ffffff`, `#f7f8fb`, `#dce2ec`, `#162032`, `#4a5970`) — reading canvas, card backgrounds, dividers, body ink, metadata.
3. Flag any **rogue off-brand colors** (neon hues, purples, oranges, pinks, unapproved blues/reds, rainbow gradients) or hardcoded hex values bypassing design tokens.
4. Check approximate **60 / 30 / 10 balance**:
   - ~60% White/light neutral reading surfaces
   - ~30% Royal Navy Blue structure & ink
   - ~10% Deep Red brand & breaking accents
5. Flag over-saturation (e.g., long prose placed directly on Deep Red backgrounds or excessive competing red buttons).

### Step 4 — Verify Typography, Tagline & Editorial Voice

1. Confirm brand string casing: `NEWS9` (never `News 9`, `news9`, or `NEWS 9` unless citing a raw filename/path/URL).
2. Confirm exact visible tagline wording, capitalization, and punctuation: `THE VOICE OF TRUTH` (all caps, **no trailing full stop**, no paraphrasing such as `"The Voice of Truth."`, `"Voice of Facts"`, or `"Your Truth Source"`).
3. Verify maximum of **two font families** (editorial headline + crisp body/UI sans-serif), readable body size (`16px–18px`, line-height `1.65–1.75`), and `tabular-nums` for clocks/timestamps/numbers.
4. Scan visible UI labels, navigation items, buttons, and footer copy for newsroom professionalism:
   - No slang, emoji spam, excessive exclamation marks (`!!!`), or misleading urgency badges on non-breaking items.
   - Clear attribution, timestamps, and section headings.
   - If mock/sample stories are used during development, verify they are clearly non-defamatory placeholder copy and not presented as real live news.

### Step 5 — Check Layout Restraint, Accessibility & Motion

1. Verify sharp, credible card geometry (`0px–4px` border radius), clean `1px` dividers, and consistent thumbnail aspect ratios (`16:9` / `4:3` / `1:1`) on editorial photos.
2. Verify WCAG 2.1 AA contrast (`>= 4.5:1` normal text, `>= 3:1` large text/UI controls) across header, ticker, cards, badges, buttons, and footer.
3. Confirm keyboard navigation (`:focus-visible` outlines, skip-to-content link, accessible mobile menu button) and single `<h1>` per page.
4. Confirm any breaking news ticker or `LIVE` indicator respects `prefers-reduced-motion: reduce` and provides pause capability.
5. Check responsiveness across mobile (`360px`), tablet (`768px`), and desktop (`1280px+`) so neither the logo nor banner clips, shrinks to illegibility, or triggers horizontal scroll.

### Step 6 — Produce the Brand Compliance Report

Output a concise, actionable report using this exact structure:

```markdown
## NEWS9 Brand Compliance Report

- **Overall Status:** `APPROVED` | `CHANGES REQUIRED` | `BLOCKED — MISSING ORIGINAL ASSETS`
- **Scope Reviewed:** <files, pages, or components inspected>

### Summary Matrix
| Area | Status | Notes |
| :--- | :--- | :--- |
| Original Logo & Banner Integrity | PASS / WARN / FAIL / BLOCKED | ... |
| Dynamic Portrait Gallery Separation | PASS / WARN / FAIL | ... |
| Color Palette & 60/30/10 Balance | PASS / WARN / FAIL | ... |
| Brand Name, Tagline & Voice | PASS / WARN / FAIL | ... |
| Typography & Editorial Hierarchy | PASS / WARN / FAIL | ... |
| Accessibility, Contrast & Motion | PASS / WARN / FAIL | ... |
| Responsive Framing & Layout | PASS / WARN / FAIL | ... |

### Required Fixes
1. **[Severity: Critical/Major/Minor]** `path/to/file:line` — Issue description and exact remediation.

### Confirmed Strengths
- Short list of compliant elements.
```

---

## Red-Flag Triggers (Instant Fail)

Immediately flag as `FAIL` (Critical) if any of the following occur:
- The NEWS9 logo or banner is recreated in SVG/HTML/CSS instead of using the user's original image file.
- Any CSS filter, blend mode, recolor, distortion, crop, or text overlay modifies the logo or banner.
- Off-brand primary colors replace Deep Red, Royal Navy Blue, or White.
- Brand name or tagline is altered, misspelled, or dropped from the primary identity lockup.
- Low-contrast unreadable text appears in navigation, breaking news ticker, hero headlines, or footer.
- Original user-supplied asset files are overwritten or deleted.
- The Dynamic Portrait Gallery modifies, crops, overlays, or replaces the original NEWS9 banner, or prevents unlimited portrait additions/admin editing/ordering.
