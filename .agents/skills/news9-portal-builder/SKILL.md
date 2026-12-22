---
name: news9-portal-builder
description: >-
  Guides the planning, architecture, scaffolding, implementation, and QA of the
  NEWS9 – THE VOICE OF TRUTH professional news portal website. Use this skill when
  the user asks to start building, extending, structuring, or refining NEWS9 web pages,
  masthead, dynamic portrait gallery, breaking news ticker, category feeds, article
  templates, navigation, responsive layouts, metadata, or sample editorial content.
---

# NEWS9 Portal Builder

This skill provides the end-to-end engineering workflow for constructing the **NEWS9 – THE VOICE OF TRUTH** digital news portal—clean, fast, accessible, responsive, and faithful to the original brand identity.

Always pair this skill with:
- [news9-design-rules.md](../../rules/news9-design-rules.md) (mandatory design tokens, layout & preservation rules)
- [news9-brand-guardian/SKILL.md](../news9-brand-guardian/SKILL.md) (mandatory pre-handoff brand audit)

---

## Step 0 — Pre-Build Readiness Gate (Do Not Skip)

**Do NOT scaffold or write website code until the user explicitly instructs you to begin building** and these inputs are confirmed:

1. **Original Brand Assets:** Exact file paths/attachments of the user-supplied NEWS9 **logo** and **banner**. Never invent substitute logos.
2. **Tech Stack Preference:** Plain semantic HTML/CSS/JS, or a chosen framework (e.g., Next.js, Astro, React/Vite, WordPress theme, etc.).
3. **Editorial Scope & Sections:** Exact news categories/sections (e.g., Top News, National, World, Politics, Business, Technology, Sports, Entertainment, Opinion, Video/Live) and target edition/language/region.
4. **Content Mode:** Whether to use structured sample/mock editorial data initially or connect to a live CMS/RSS/API feed.

If any required item is missing when the user says "start building", ask concise clarifying questions (or clearly flag missing brand assets) before generating production UI.

---

## Recommended Project Architecture

Adapt cleanly to the user's chosen stack while keeping brand assets isolated and protected:

```text
news9/
├── .agents/
│   ├── rules/
│   │   └── news9-design-rules.md
│   └── skills/
│       ├── news9-brand-guardian/SKILL.md
│       └── news9-portal-builder/SKILL.md
├── assets/
│   ├── brand/                 # PROTECTED: Exact unmodified user-supplied logo & banner
│   │   ├── news9-logo.*       # (keep original filename/format as supplied)
│   │   └── news9-banner.*     # (keep original filename/format as supplied)
│   ├── portraits/             # Separate storage for Dynamic Portrait Gallery images
│   └── media/                 # Editorial photography placeholders/media (never mix with brand/)
├── styles/                    # Design tokens, base reset, layout & component stylesheets
│   ├── tokens.css             # NEWS9 Deep Red, Royal Navy Blue, White variables & typography
│   ├── base.css               # Reset, typography, focus rings, skip-link, utilities
│   ├── layout.css             # 12-column grid, masthead, portrait gallery, nav, footer, breakpoints
│   └── components.css         # Ticker, cards, portrait cards, hero, video rail, article view, forms
├── scripts/                   # Lightweight, progressive-enhancement interactions
│   ├── nav.js                 # Accessible mobile drawer & search overlay
│   ├── ticker.js              # Pausable breaking news ticker (reduced-motion safe)
│   ├── portrait-gallery.js    # Dynamic Portrait Gallery rendering & admin CRUD/ordering logic
│   └── app.js                 # Filtering, share actions, timestamps, data hydration
├── data/                      # Structured news & gallery schemas (clearly labeled samples)
│   ├── articles.json
│   └── portraits.json         # Unbounded ordered array of portrait gallery items
├── index.html                 # Flagship NEWS9 homepage
├── article.html               # Article detail template
├── category.html              # Section / category archive template
├── search.html                # Search results page
├── live.html                  # Optional Live TV / Live Updates hub
└── pages/                     # Trust & legal pages (About, Editorial Policy, Contact, Privacy, Terms)
```

---

## Step-by-Step Build Workflow

### Step 1 — Asset Intake & Design Tokens

1. Place the user-supplied logo and banner in `assets/brand/` **without modifying, recompressing, cropping, or converting them**. Record their original filenames, pixel dimensions, and aspect ratios (and SHA-256 hashes if useful for verifying integrity later).
2. Create the design token stylesheet strictly matching the **Deep Red**, **Royal Navy Blue**, and **White** palette and typography rules in `news9-design-rules.md`.
3. Define responsive spacing, container width (`1280px–1360px`), border radius (`0px–4px`), z-index layers, and typography scale tokens.

### Step 2 — Accessible Core Shell & Masthead

Build the global frame shared across every page:

1. **Skip Link:** First focusable item (`<a href="#main-content">Skip to main content</a>`).
2. **Top Utility Bar (Royal Navy Deep `#06132b` or Royal Navy `#0a1e42`):** Current date/edition clock (`tabular-nums`), optional `LIVE` badge (Deep Red `#b71c1c`), quick links (About / Contact / E-Paper / Subscribe), and social links.
3. **Masthead Header:** Showcase the **exact original user-supplied NEWS9 banner / logo** with crisp clear space, natural aspect ratio lock (`height: auto; max-width: 100%`), `loading="eager"`, exact `alt` text (`NEWS9 – THE VOICE OF TRUTH` / `NEWS9 – THE VOICE OF TRUTH banner`), and zero overlays/filters/cropping.
4. **Dynamic Portrait Gallery (Separate Component):**
   - Place immediately **next to** (desktop side-by-side layout when appropriate) or **immediately below** the untouched NEWS9 masthead banner—strictly outside the banner container so the original banner is never modified, cropped, redrawn, or overwritten.
   - Admin capabilities (via CMS/backend/admin panel or structured data manager depending on chosen stack):
     - Add new portrait images **indefinitely** (no fixed slot limit).
     - Edit **name** and **caption** for every portrait entry.
     - Control **display order** (e.g., numeric `displayOrder` field with move up/down or drag-and-drop sorting).
     - Archive/remove individual portraits without affecting the masthead banner or other entries.
   - Responsive behavior: clean multi-card row/strip or scrollable rail on desktop, and accessible wrapped grid or touch-friendly horizontal scroll strip on mobile (`360px+`) with zero page overflow.
   - Store portrait images exclusively in `assets/portraits/` (or dedicated upload storage), never inside `assets/brand/`.
5. **Sticky Primary Navigation Bar (Royal Navy Blue `#0a1e42`):**
   - Home + concise primary categories (6–9 max on desktop to prevent wrapping).
   - Active page indicator in Deep Red (`border-bottom: 3px solid var(--news9-red)`).
   - Accessible search trigger and mobile hamburger button (`aria-expanded`, `aria-controls`, focus-managed drawer).
6. **Breaking News Ticker:**
   - High-contrast Deep Red `BREAKING` label + clean Royal Navy or White headline strip.
   - Keyboard-accessible pause/play button + automatic pause on hover/focus.
   - Honor `prefers-reduced-motion: reduce` (no continuous scrolling animation).

### Step 3 — Homepage Editorial Composition

Assemble the flagship landing page with clear newsroom hierarchy:

1. **Lead Hero Band (12-col split: 8 cols Lead Story + 4 cols Top Stories Rail):**
   - Dominant `16:9` lead image (`fetchpriority="high"`), Deep Red kicker, authoritative `<h1>` headline, concise 1–2 sentence summary, byline/timestamp.
   - Compact stacked Top Stories rail with crisp horizontal hairline dividers and `tabular-nums` relative timestamps.
2. **Latest News Strip / Grid:** Balanced 3- or 4-column card grid separated by `1px` borders and generous whitespace.
3. **Category Editorial Bands:** Dedicated sections (matching user's confirmed list) each headed by a bold section title, Deep Red accent rule, and `"View All"` link. Alternate subtle white and soft navy-tinted (`--news9-navy-soft`) bands carefully to preserve rhythm.
4. **Multimedia / Broadcast Spotlight (Optional Royal Navy Blue Band):** Video/special-report cards with clean `16:9` frames and crisp play icon overlays (never over brand logos).
5. **Opinion / Analysis & Trending Sidebar:** Authoritative editorial rail with numbered Most Read list (`01`–`05` in Deep Red or Navy tabular numerals).
6. **Authoritative Footer (Royal Navy Deep `#06132b`):**
   - Original unmodified NEWS9 logo (suited cleanly to the footer surface without CSS inversion/filters; if the supplied logo requires a white box or light surface, frame it cleanly with padding rather than modifying the image).
   - Exact tagline: `THE VOICE OF TRUTH` (all caps, no trailing full stop).
   - Organized columns: Sections, Network/About, Editorial Standards & Policies (Fact-Check Policy, Corrections, Privacy, Terms), Contact & Newsroom Tips.
   - Copyright line: `© <Year> NEWS9 – THE VOICE OF TRUTH | All rights reserved.`

### Step 4 — Inner Page Templates

1. **Article Detail Template:**
   - Breadcrumb navigation -> Category kicker -> `<h1>` headline -> Summary deck -> Author byline, location dateline, published & updated timestamps -> Share/print/bookmark controls.
   - Featured editorial image (`16:9`) with caption & photographer/source credit.
   - Single-column readable article body (`max-width: 65ch–72ch`, `16px–18px`, line-height `1.7`), styled blockquotes/pull-quotes with Deep Red left border, inline key-takeaways box (`--news9-navy-soft`), and topic tags.
   - Related Stories grid + Most Read sidebar.
2. **Category / Section Archive:** Section header with Deep Red accent, featured lead story, filter/sort controls, responsive story grid, and pagination / load-more control.
3. **Search Results Page:** Accessible search form, result count, highlighted matches, category filter chips, and clear empty-state message.
4. **Trust & Governance Pages:** About NEWS9, Editorial Policy & Ethics, Contact / Submit a News Tip, Privacy Policy, and Terms of Use.

### Step 5 — Content & Data Schema

Keep content separated from markup using a clean JSON/data model:

```json
{
  "id": "story-001",
  "slug": "sample-headline-slug",
  "category": "National",
  "headline": "Clear, objective, fact-led headline",
  "summary": "Concise 1-2 sentence editorial summary deck.",
  "body": ["Paragraph one...", "Paragraph two..."],
  "author": "NEWS9 Desk",
  "location": "City",
  "publishedAt": "2026-01-01T09:00:00Z",
  "updatedAt": "2026-01-01T09:30:00Z",
  "image": {
    "src": "assets/media/sample.jpg",
    "alt": "Descriptive alt text for editorial photo",
    "caption": "Caption describing the scene.",
    "credit": "NEWS9 / Source"
  },
  "isBreaking": false,
  "isFeatured": false,
  "readTimeMinutes": 4,
  "tags": ["Tag1", "Tag2"]
}
```

- Always clearly label mock/demo stories as sample placeholder content until the user supplies real journalism or connects a live feed.
- Never generate defamatory claims about real individuals or fabricate breaking emergencies presented as live truth.
- Render graceful loading, empty, and error states for every dynamic list or search query.

#### Dynamic Portrait Gallery Schema (`data/portraits.json`)

Use an unbounded, ordered array so admins can add, edit, and reorder portraits indefinitely:

```json
[
  {
    "id": "portrait-001",
    "imageSrc": "assets/portraits/sample-portrait.jpg",
    "alt": "Portrait of Name",
    "name": "Full Name",
    "caption": "Role or concise editorial caption",
    "displayOrder": 1,
    "isActive": true,
    "createdAt": "2026-01-01T09:00:00Z",
    "updatedAt": "2026-01-01T09:00:00Z"
  }
]
```

- Sort rendered portraits ascending by `displayOrder` (breaking ties by `createdAt`).
- Handle zero portraits gracefully (collapse or hide empty strip cleanly without breaking masthead layout) and handle large portrait counts (smooth wrapping grid or horizontal carousel/scroll rail with accessible keyboard controls).
- Admin edits to portraits must **never** touch, overwrite, crop, or regenerate the original banner file in `assets/brand/`.

### Step 6 — SEO, Structured Data & Performance

- Populate unique `<title>` (`Headline | NEWS9 – THE VOICE OF TRUTH`), `<meta name="description">`, canonical URL placeholder, Open Graph (`og:type`, `og:title`, `og:description`, `og:image`), and Twitter Card tags.
- Add valid JSON-LD `NewsMediaOrganization` on the homepage and `NewsArticle` on article detail pages.
- Declare explicit `width` and `height` (or CSS `aspect-ratio`) on every image to keep `CLS < 0.1`.
- Load hero/masthead assets eagerly (`fetchpriority="high"`); lazy-load below-the-fold media.
- Avoid heavy unnecessary JS bundles; keep progressive enhancement snappy on mobile networks.

### Step 7 — Verification & Brand Guardian Sign-Off

Before declaring any build step complete, verify all items:

1. **Asset Integrity Check:** Confirm original NEWS9 logo and banner files remain untouched (compare file size/hash against original intake if recorded) and render with zero cropping, distortion, filters, or overlays.
2. **Dynamic Portrait Gallery Check:** Confirm the gallery is completely separate from the untouched masthead banner, supports indefinite additions, editable names/captions, and `displayOrder` control, stores photos outside `assets/brand/`, and renders cleanly on desktop and mobile.
3. **Brand Guardian Audit:** Execute the full [news9-brand-guardian](../news9-brand-guardian/SKILL.md) checklist and resolve any `FAIL` or critical `WARN` items.
4. **Responsive Check:** Inspect layout at `360px`, `768px`, `1024px`, `1280px`, and `1440px`—confirm zero horizontal overflow, clean masthead scaling, and readable typography.
5. **Functional & Accessibility Check:** Verify mobile drawer, search UI, breaking news ticker pause control, `prefers-reduced-motion` behavior, keyboard tab order, visible focus outlines, semantic landmarks, single `<h1>`, and zero broken image/internal links.
6. **Summary Handoff:** Present the completed files, preview instructions, any pending placeholder data/assets, and the Brand Guardian compliance report.
