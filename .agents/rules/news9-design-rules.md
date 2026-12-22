---
trigger: always_on
description: Core design system, brand identity, color palette, typography, layout, accessibility, and original asset-preservation rules for the NEWS9 news portal.
---

# NEWS9 Design Rules

These rules govern every visual, structural, editorial, and frontend decision for the **NEWS9** professional news portal. Follow them unconditionally across all pages, templates, components, and revisions.

---

## 1. Brand Identity

- **Brand Name:** `NEWS9` (always uppercase, no space between `NEWS` and `9`).
- **Official Tagline:** `THE VOICE OF TRUTH` (exact visible wording — all caps, no trailing full stop).
- **Combined Lockup Reference:** `NEWS9 – THE VOICE OF TRUTH`
- **Brand Persona:** Authoritative, impartial, urgent when warranted, credible, and modern—modeled on a flagship broadcast and digital newsroom.
- **Editorial Tone:** Clear, direct, objective, fact-led journalism. Avoid sensationalist phrasing, slang, excessive exclamation marks, or clickbait styling in navigation, chrome, and UI labels.

---

## 2. Original Logo & Banner Preservation (Non-Negotiable)

The user-supplied original NEWS9 logo and banner are sacred brand assets and must remain **100% faithful to the originals**.

- **Exact Preservation:** Use the user's supplied logo and banner image files directly and unmodified.
- **Never Recreate:** Do **not** redraw, trace, approximate, or recreate the NEWS9 logo or banner using SVG shapes, HTML/CSS text boxes, icon fonts, canvas drawing, or AI-generated images.
- **Never Alter Appearance:**
  - Do **not** recolor, tint, invert, desaturate, or apply CSS `filter`, `mix-blend-mode`, `drop-shadow`, or `opacity` effects.
  - Do **not** stretch, skew, distort, or crop out any lettering, emblem, tagline, or border element.
  - Do **not** overlay text, breaking badges, buttons, search bars, gradients, or watermarks on top of the logo or banner.
  - Do **not** convert to low-quality lossy formats that blur crisp lettering or edges.
- **Sizing & Aspect Ratio:** Always lock the natural aspect ratio (`width`/`height` attributes paired with `height: auto` or `object-fit: contain` and `max-width: 100%`).
- **Clear Space & Framing:** Maintain generous unobstructed padding around the logo and banner so header chrome and navigation controls never crowd the artwork.
- **Accessibility:** Provide accurate, concise `alt` text:
  - Logo: `alt="NEWS9 – THE VOICE OF TRUTH"`
  - Banner: `alt="NEWS9 – THE VOICE OF TRUTH banner"`
- **Strict Separation from Dynamic Portrait Gallery:** Any portrait gallery or leadership/team/contributor portrait strip must be built as a completely separate component placed next to or immediately below the original masthead banner—never merged into, overlaid on, cropped with, or used to modify/overwrite the original banner asset.
- **Missing Assets Protocol:** If the user-supplied logo or banner files are not yet present in the workspace, **do not fabricate substitutes**. Use a clearly marked temporary comment/slot note and pause to request the original files before finalizing masthead or header visuals.
- **No Unapproved Asset Overwrites:** Store original supplied files in a dedicated protected folder (e.g., `assets/brand/`) and never run destructive image optimization scripts over them without explicit user approval.

---

## 3. Approved Color System

The portal strictly uses **Deep Red**, **Royal Navy Blue**, and **White**, supported only by minimal neutral grays for readable body copy, hairlines, and muted surfaces.

### Core Brand Tokens

```css
:root {
  /* Primary Brand — Deep Red */
  --news9-red: #9b111e;
  --news9-red-dark: #7a0c16;
  --news9-red-bright: #b71c1c;      /* Breaking/LIVE urgency accent only */
  --news9-red-soft: #fdf2f2;        /* Subtle alert/tint surface */

  /* Structural Authority — Royal Navy Blue */
  --news9-navy: #0a1e42;
  --news9-navy-mid: #142f63;        /* Hover / secondary nav / cards */
  --news9-navy-deep: #06132b;       /* Footer & deep chrome */
  --news9-navy-soft: #eef2f8;       /* Subtle section band tint */

  /* Canvas & Neutrals — White-led Editorial Clarity */
  --news9-white: #ffffff;
  --news9-surface: #f7f8fb;         /* Secondary background surface */
  --news9-border: #dce2ec;          /* Hairline rules & dividers */
  --news9-text: #162032;            /* Primary article body ink */
  --news9-text-muted: #4a5970;      /* Timestamps, captions, metadata */
}
```

### Color Balance Rule (60 / 30 / 10)

- **~60% White & Light Neutrals:** Primary page background, article reading canvas, card bodies, and whitespace for effortless readability.
- **~30% Royal Navy Blue:** Top utility bar, primary navigation, section headers, featured dark bands, headline ink, and footer chrome.
- **~10% Deep Red:** Active navigation underline, breaking news ticker label, `LIVE` indicator, category kickers, primary action buttons, and high-priority divider accents.

### Contrast & Usage Rules

- All body text and UI labels must meet **WCAG 2.1 AA** minimum contrast (`>= 4.5:1` for normal text; `>= 3:1` for large text and active UI components).
- **Approved High-Contrast Pairings:**
  - `--news9-white` on `--news9-navy` / `--news9-navy-deep`
  - `--news9-white` on `--news9-red` / `--news9-red-dark`
  - `--news9-navy` or `--news9-text` on `--news9-white` / `--news9-surface`
- **Avoid:**
  - Off-brand hues (purple, neon green, cyan, orange, pink, teal) unless strictly representing third-party data/charts with a legend.
  - Large solid Deep Red backgrounds behind long paragraphs of reading copy.
  - Heavy rainbow or glassmorphic gradients that undermine newsroom credibility.

---

## 4. Typography & Editorial Hierarchy

- **Font Strategy:** Pair an authoritative editorial headline typeface with a crisp, highly legible sans-serif for body copy, navigation, metadata, and tickers.
  - *Headlines (Editorial):* High-contrast serif or bold condensed editorial stack (e.g., `'Merriweather'`, `'Libre Baskerville'`, `Georgia`, `serif`) — or a clean broadcast sans-serif stack (`'Inter'`, `'Source Sans 3'`, system UI) if requested for a modern TV-news feel. Keep at most **two font families** total.
  - *Body & UI Chrome:* Clean sans-serif (`'Inter'`, `'Source Sans 3'`, `system-ui`, `-apple-system`, `sans-serif`).
- **Numeric Discipline:** Apply `font-variant-numeric: tabular-nums` to timestamps, ticker clocks, stock/score indicators, and edition numbers.
- **Hierarchy Scale:**
  - Hero / Lead Headline: `clamp(1.85rem, 3.2vw, 2.85rem)`, line-height `1.12`, bold.
  - Section Heading: `1.35rem–1.6rem`, uppercase or crisp title case with a Deep Red accent bar or Royal Navy underline rule.
  - Story Card Headline: `1rem–1.25rem`, line-height `1.28`, bold, capped cleanly at 2–3 lines where needed.
  - Category Kicker / Label: `0.72rem–0.8rem`, uppercase, letter-spacing `0.06em–0.08em`, bold (`--news9-red` or `--news9-navy`).
  - Article Body Copy: `1rem–1.125rem` (`16px–18px`), line-height `1.65–1.75`, max reading width `65ch–72ch`.
  - Bylines, Captions & Timestamps: `0.8125rem–0.875rem`, `--news9-text-muted`.
- Never use raw font sizes smaller than `12px` for any readable text.

---

## 5. Layout, Grid & Visual Restraint

- **Container & Grid:** Centered responsive container (`max-width: 1280px`–`1360px`) with a `12-column` desktop grid, `20px–24px` gutters, and balanced mobile padding (`16px`).
- **Canonical Page Rhythm (Homepage):**
  1. Compact Utility Bar (date, live/edition status, quick links, search trigger)
  2. Masthead with the **exact original NEWS9 banner / logo**
  3. Separate **Dynamic Portrait Gallery** component (next to or immediately below the untouched masthead banner)
  4. Sticky Primary Navigation Bar (Royal Navy Blue, Deep Red active indicator)
  5. Breaking News Ticker (Deep Red `BREAKING` badge, smooth accessible scroll, pause control)
  6. Lead Hero Band (dominant featured story + stacked Top Stories rail)
  7. Structured Category Bands (consistent grids with clear "View All" links)
  8. Multimedia / Broadcast Spotlight (optional Royal Navy Blue feature band)
  9. Opinion / Special Reports / Trending sidebar
  10. Authoritative Royal Navy Blue Footer (exact logo, tagline, section links, editorial policies, contact, copyright)
- **Breakpoints (Mobile-First):**
  - Base / Mobile: `< 640px` (single column, collapsible menu drawer)
  - Tablet: `640px–1023px` (2-column grids)
  - Desktop: `1024px–1279px` (3-column / lead + sidebar splits)
  - Wide: `>= 1280px` (full 12-column editorial layout)
- **Sharp Editorial Geometry:** Prefer crisp square or subtly rounded corners (`0px–4px`). Avoid oversized pill cards, floating cartoon blobs, or heavy blur shadows. Use `1px solid var(--news9-border)` hairlines and whitespace to separate stories.
- **Consistent Media Framing:** Lock story thumbnails to clean editorial aspect ratios (`16:9` for hero/video/cards, `4:3` or `1:1` for compact rails) with `object-fit: cover` on **editorial photos only** (never on the NEWS9 logo or banner).

---

## 6. Component & Interaction Standards

- **Dynamic Portrait Gallery (Separate from Masthead Banner):**
  - Rendered as an independent component positioned **next to or immediately below** the unmodified NEWS9 masthead banner—never inside, over, or composited into the banner image.
  - **Admin-Managed & Unbounded:** Supports adding new portrait images indefinitely (no hardcoded fixed slot cap), editing each portrait's **name** and **caption**, and controlling **display order** (e.g., numeric sort order or drag-and-drop reordering).
  - **Separate Asset Storage:** Store uploaded/added portrait images in a dedicated directory (e.g., `assets/portraits/`), completely separate from `assets/brand/`.
  - **Responsive Layouts:** Must render cleanly on both **desktop** (e.g., structured horizontal strip/carousel or responsive multi-column grid) and **mobile** (e.g., accessible wrapped grid or touch-friendly horizontal scroll strip with zero page-level overflow).
  - **Editorial Framing:** Frame portrait photos consistently (e.g., `aspect-ratio: 1 / 1` or `4 / 5`, `object-fit: cover; object-position: top`) with clear names/captions and meaningful `alt` text. Never apply portrait cropping rules to the NEWS9 logo or banner.
- **Breaking News Ticker:** Must include a pause/play toggle or pause cleanly on hover/focus, and honor `@media (prefers-reduced-motion: reduce)` by switching to static or step-based display.
- **Live / Urgency Indicators:** Reserve pulsing dot animations strictly for genuine live-stream/live-blog markers, honoring `prefers-reduced-motion`.
- **Story Cards:** Consistent structure across sections—media thumbnail -> category kicker -> headline -> concise deck (optional) -> byline/timestamp. Make headline links unmistakable and interactive on hover (color shift to `--news9-red` or crisp underline).
- **Navigation:** Keep top-level links concise and scannable (6–9 primary categories max on desktop) to avoid wrapping or crowding. Ensure mobile navigation has a keyboard-accessible toggle button with `aria-expanded`.
- **Forms & Inputs:** Clear labels, high-contrast borders, visible focus states (`2px solid var(--news9-red)` or `--news9-navy` with offset), and accessible inline validation messages.
- **No Intrusive Dark Patterns:** No auto-playing unmuted audio/video, no full-screen spam popups blocking breaking news, and no flashing ad-like banners.

---

## 7. Accessibility, Performance & SEO Baseline

- **Semantic Landmarks:** Use `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, and `<footer>` properly, with a single `<h1>` per page.
- **Skip Link:** Provide a keyboard-focusable "Skip to main content" link as the first element in `<body>`.
- **Keyboard & Focus:** Every link, button, tab, search box, drawer, and carousel control must be keyboard operable with clearly visible focus outlines (`:focus-visible`).
- **Image Loading & CLS Prevention:**
  - Set `loading="eager"` and `fetchpriority="high"` on the hero image and masthead assets.
  - Set `loading="lazy"` on below-the-fold editorial thumbnails.
  - Always declare `width`/`height` or `aspect-ratio` to prevent Cumulative Layout Shift (`CLS < 0.1`).
- **Structured Metadata Readiness:** Prepare semantic `<title>`, `<meta name="description">`, Open Graph (`og:title`, `og:description`, `og:image`), Twitter Card tags, and JSON-LD schema placeholders (`NewsMediaOrganization`, `NewsArticle`).

---

## 8. Prohibited Patterns (Quick Check)

- ❌ Building or editing website code before the user explicitly asks to start implementation.
- ❌ Recreating, recoloring, stretching, cropping, or placing overlays on the original NEWS9 logo or banner.
- ❌ Merging portrait images into the original banner, overwriting the banner when updating portraits, or hardcoding a fixed maximum count in the Dynamic Portrait Gallery.
- ❌ Introducing off-brand colors, flashy gradients, or playful rounded consumer-app aesthetics.
- ❌ Using low-contrast text, missing `alt` attributes, unpausable tickers, or tiny `<12px` text.
- ❌ Publishing fabricated defamatory news stories about real people or presenting mock articles as real live reporting.
