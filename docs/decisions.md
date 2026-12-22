# Decisions

This file is append-only. Add new entries at the bottom. Never edit or delete an old entry. If a decision is reversed, append the reversal and mark the original `superseded`.

Log a decision here when it is **right for now and wrong in the long term**. That covers:

- an expedient;
- a guess made to keep moving;
- an abstraction skipped on purpose;
- a page built without a reference image;
- a dependency added on a trial basis.

Ordinary changes do not belong here. If you cannot say what would undo a decision, it does not belong here.

Entry format:

```
## YYYY-MM-DD — <decision in one line>

**Status:** interim | settled | superseded

**Decision.** What was done.

**Why.** The reason at the time.

**Cost we are accepting.** What this makes worse.

**Revisit when.** The concrete condition that undoes it.

**Where it lives.** Files.
```

---

## 2026-09-28 — Articles are Markdown files in the repo, not a CMS

**Status:** superseded (by the block content model + Sveltia CMS decision below)

**Decision.** Insights posts live in `src/content/insights/` as Markdown with a typed front-matter schema. Publishing a post takes a commit.

**Why.** The Google Docs backend was removed. Mack's call was "take it off". Choosing a CMS was deferred so v1 can ship.

**Cost we are accepting.** Only someone with repo access can publish or edit a post.

**Revisit when.** Someone who is not a developer needs to publish, or the post cadence outgrows commits. Because every page reads the posts through the content collection, only the collection's loader has to change.

**Where it lives.** `src/content.config.ts`, `src/content/insights/`.

---

## 2026-09-28 — Page copy is a baseline to draft from, not verbatim source

**Status:** settled

**Decision.** The 2026-09-27 Drive docs (`sources.md` §1) become the *baseline* for page copy. Claude drafts, edits, restructures, and adds connective copy off them; Himanshu reviews and iterates. The claims policy is unchanged: no invented metric, client, testimonial, partnership, capability, date, or factual assertion about TLS. This reverses the earlier "use the copy verbatim" rule.

**Why.** Himanshu's call (2026-09-28): the Drive copy is a starting point, and a review loop is faster than treating it as fixed.

**Cost we are accepting.** Copy can drift from what leadership last approved in the docs; every page must be reviewed against a source of *facts* even though the *wording* is open.

**Revisit when.** Leadership wants copy locked to an approved doc again, or a review reveals drafted copy is straying from approved positioning.

**Where it lives.** `CLAUDE.md` §Sources item 2, §Hard rules.

---

## 2026-09-28 — Privacy Policy and Terms of Service ship from a template, pending clause approval

**Status:** interim

**Decision.** Both legal pages are in v1, drafted from a standard boilerplate template with clearly marked placeholders (legal entity name, jurisdiction, the exact contact-form data collected). They do **not** publish until Himanshu approves every clause.

**Why.** Himanshu added them to v1 scope and chose template output. Claude will not invent binding legal/factual terms, so a reviewed template is the safe path.

**Cost we are accepting.** Template legal text is generic and not a substitute for counsel; it can misstate real data-handling or liability terms until reviewed.

**Revisit when.** Counsel supplies real legal copy, or the data the site collects changes.

**Where it lives.** `src/pages/privacy-policy.astro`, `src/pages/terms-of-service.astro` (to build); footer links.

---

## 2026-09-28 — Launch service URLs clean, no redirects

**Status:** interim

**Decision.** v1 uses `/services/<slug>/` for all four services with no redirects from old URLs (`/services/software`, `/enterprise-ai/`). Provisional until the current live Google Sites site and the Phase 1 port are reviewed for inbound links worth preserving.

**Why.** Himanshu's steer: "launch clean, probably" — confirm against the old sites first.

**Cost we are accepting.** Any existing inbound link or indexed old URL 404s until a redirect is added.

**Revisit when.** The old-site review (links pending from Himanshu) finds a URL with traffic or backlinks; then append a redirect decision.

**Where it lives.** `astro.config.mjs`, `src/pages/services/`.

---

## 2026-09-28 — Layout widths: 1200 px sections, 680 px reading

**Status:** settled

**Decision.** Full-width multi-column sections cap at 1200 px; running text caps at 680 px. This follows mock-up 13 over v2.3 §18's 900 px, which described the old single-column site (per CLAUDE.md § Design tokens).

**Why.** The redesign is multi-column; 900 px cannot hold the 3–4 column grids.

**Cost we are accepting.** A wider content measure than the old site; must hold reading text to 680 px separately so line length stays under ~80 characters.

**Revisit when.** A future design system sets different container widths.

**Where it lives.** `src/styles/tokens.css` (`--wrap`, `--reading`), used via `.wrap` / `.reading` in `src/styles/global.css`.

---

## 2026-09-28 — Deploy base defaults to "/" until the repo name is known

**Status:** superseded 2026-09-29 (custom domain serves from the root; see below)

**Decision.** `astro.config.mjs` reads `base` from `SITE_BASE` (default `/`). Every internal link/asset goes through `href()` in `src/data/site.ts`, so switching the base later needs no code changes. `site` is the production canonical.

**Why.** The new GitHub repo name isn't set yet, so the GitHub Pages project path (`/<repo>/`) is unknown. Building against `/` unblocks local work.

**Cost we are accepting.** If deployed to a project path without setting `SITE_BASE`, links/assets 404. The deploy workflow must set it.

**Revisit when.** The repo is created — set `SITE_BASE` in the Actions workflow, or drop it once the custom domain serves from root.

**Where it lives.** `astro.config.mjs`, `src/data/site.ts`.

---

## 2026-09-28 — AI-generated people are allowed on the website (reverses decision 9)

**Status:** interim

**Decision.** The website may use AI-generated people imagery. The home hero now ships the mock-up 01 / 02 photo (a team at a laptop with tech overlays). This reverses settled decision 9 and Brand Guide v2.3 §13 ("no invented or AI-generated people").

**Why.** Himanshu's call (2026-09-28): the mock-ups are the source of truth for design and the site must match them, including their people imagery. He directed "for website ignore no AI generated people rule."

**Cost we are accepting.** Diverges from Mack's brand-guide imagery direction; Mack should be told. The shipped hero photo also carries baked-in "Strategy / Build / Integrate / Deliver" chips (a retired slogan) and a brain glyph — cosmetic, to be replaced with a cleaner shot later.

**Revisit when.** Mack weighs in, or a cleaner/on-brand hero image replaces the placeholder.

**Where it lives.** `public/hero/hero-team.png`, `src/pages/index.astro` (hero); `CLAUDE.md` § Hard rules (imagery).

---

## 2026-09-28 — Pages without mock-ups are derived from the Home component system

**Status:** interim

**Decision.** Pages that have no reference image (Contact, Services, the four service detail pages, About, Insights, the referral pages, 404) are laid out by reusing the Home components and design language — header/footer, `SectionHeading`/`Eyebrow`, cards, pill buttons, the CTA band — rather than waiting for a per-page mock-up. Reference images may still be pulled from the design GPT where helpful. Contact is the first page built this way.

**Why.** Himanshu approved it (2026-09-28): "Proceed and derive each page's layout from the home components." Keeps the build moving without a mock-up per page.

**Cost we are accepting.** These pages are a reasonable interpretation, not a mock-approved design; each may be reworked when a reference or feedback arrives.

**Revisit when.** A reference image or review changes a specific page's layout.

**Where it lives.** `src/pages/` (each derived page), `src/components/`.

---

## 2026-09-28 — Insights use a block content model + Sveltia CMS (supersedes the Markdown-file decision)

**Status:** interim

**Decision.** Insights posts are **structured YAML** with an ordered `blocks` array (rich text, icon cards, stat groups, steps, callouts, quote, image), rendered by `BlockRenderer` into real components. Authoring is via **Sveltia CMS** at `/admin/` (a maintained Decap successor), which commits to `src/content/insights/` with a variable-type block list and an icon picker — so anyone with repo access can publish cards/stats/callouts without a developer. This **supersedes** the earlier "Articles are Markdown files, not a CMS" decision. Adds one dependency, `marked`, to render rich-text blocks.

**Why.** Himanshu: the cards/icons/callouts are important on the inside pages and the CMS must author them — "future-proof the CMS so that I am not required for it." Flat Markdown couldn't represent or author those blocks.

**Cost we are accepting.** More moving parts than Markdown (a block schema, a CMS config, and a GitHub OAuth worker to stand up — see `docs/cms-setup.md`). The `marked` dependency renders rich-text blocks.

**Revisit when.** A block type is missing, or a hosted CMS is preferred over the git-based one.

**Where it lives.** `src/content.config.ts` (block schema), `src/components/BlockRenderer.astro` + `src/components/blocks/`, `public/admin/` (CMS), `docs/cms-setup.md`.

---

## 2026-09-28 — UI/UX interaction layer: motion, glass icons, page transitions (extends "minimal JavaScript")

**Status:** interim

**Decision.** Added a site-wide interaction layer without changing content, layout, colors, or type: glass-material icons, card and CTA hover micro-interactions, an animated nav underline that glides between items on navigation, a glass dropdown that fades and drops in, scroll reveals with a subtle stagger, an editorial reveal for About › What We Believe, slow pulse rings on the About map pins, a very small magnetic pull on primary CTAs, a faint cursor light on cards and the CTA band, and cross-document page transitions. One stylesheet (`src/styles/motion.css`) defines the tokens and utilities; one small module (`src/scripts/motion.ts`, ~1 KB) runs the reveals, cursor light, and magnetic pull. No new dependencies. Also fixed two small bugs found on the way: the About "Our Global Presence" anchor navigated to Home (`href()` prefixed `#global-presence` with `/`), and the header's click-outside-to-close never ran (`document.currentScript` is null in bundled module scripts).

**Why.** Hemang's direction (2026-09-28): make the existing site feel more premium and interactive through restrained motion, not a redesign. CLAUDE.md's "Minimal JavaScript" list did not include this, so it is recorded here.

**Cost we are accepting.** A little more JS than CLAUDE.md's minimum. Scroll reveals hide below-the-fold content until it scrolls in (only on screen, with motion allowed, and only once JS is confirmed; a 3 s failsafe un-hides everything if the script never runs). Page transitions and the gliding nav underline only run in browsers with cross-document View Transitions (Chrome/Edge 126+, Safari 18.2+); others navigate normally. `backdrop-filter` is used only on the open dropdown — on the icons it switched Chromium to grayscale text anti-aliasing site-wide, so the icons get their glass look from layered gradients instead. The header's `view-transition-name` is set only while a transition runs, for the same reason.

**Revisit when.** Any motion reads as distracting in review, performance budgets are set, or the CMS adds content types that need their own reveal hooks.

**Where it lives.** `src/styles/motion.css`, `src/scripts/motion.ts`, `src/layouts/BaseLayout.astro` (head script), `src/components/{Header,Button,ServiceCard,ValueCard,StatInline,InfoCard,InsightCard,TeamCard,TestimonialCard,Footer,GlobalDelivery,CtaBand,CaseStudyBlock,SectionHeading,ContactForm}.astro`, `src/components/blocks/CardGrid.astro`, `data-reveal` attributes in `src/pages/**` and `src/layouts/ArticleLayout.astro`.

---

## 2026-09-28 — Services and Insights dropdowns become glass mega-menus; icon family redrawn as duotone

**Status:** interim

**Decision.** Both header dropdowns are now floating glass mega-menus (desktop): a two-column grid of items, each with a glass icon tile, its name, its existing one-line description and an arrow; a full-width footer link ("All Services" / "Explore All"); a notch that ties the panel to its trigger. Services items and blurbs come from `src/data/services.ts` (the Home "What We Do" copy); Insights items are the categories that have posts (descriptions from `categoryMeta`), and its footer adds CLAUDE.md's "Browse by Topic" as chips that deep-link to `/insights/?topic=…` (the Insights page now applies that parameter). On the mobile layout the same data renders as a plain expandable list with 48px rows. The icon family (`Icon.astro`) was redrawn once for the whole site: 1.75 rounded strokes plus a soft duotone fill, with more specific glyphs for the four services and new `book`, `megaphone`, `briefcase` icons for Insights categories. Labels stay "Services" and "Insights" — the reference's "Solutions" label was not adopted. No reference image was saved to the repo; the design follows the written brief.

**Why.** Hemang's direction (2026-09-28): premium SaaS-style navigation after a reference mega-menu, with the Insights menu matching Services instead of a plain list.

**Cost we are accepting.** The panels are larger than the old lists and rely on `backdrop-filter` while open (fallback: solid white). Hover-open now listens to pointer events (mouse/pen only) so tablets on the desktop layout don't double-toggle; triggers use `aria-controls` instead of `aria-haspopup` (disclosure pattern, since the panels are link lists, not ARIA menus).

**Revisit when.** Guides or News get posts (they appear in the grid automatically), the topic list grows past one row, or Mack/Himanshu review the menus.

**Where it lives.** `src/components/Header.astro`, `src/components/Icon.astro`, `src/components/iconTypes.ts`, `src/data/nav.ts`, `src/data/insights.ts`, `src/pages/insights/index.astro`.

---

## 2026-09-28 — "Services" is labeled "Solutions"; "Enterprise AI" is renamed "AI & Automation"

**Status:** interim

**Decision.** Every label that names the section now says "Solutions": the header nav item and its menu footer ("All Solutions"), the footer column, the overview page's eyebrow and `<title>` ("True Lean Solutions — Our Solutions"), the Home secondary button ("See Our Solutions"), and one word in the overview lead ("Each solution below…"). The first solution's name is "AI & Automation" everywhere it is used as a name: Home and overview cards, nav menu, footer, and the detail page's eyebrow and `<title>`. URLs are unchanged (`/services/`, `/services/enterprise-ai/`). Body copy on the AI page that uses "Enterprise AI" for the governed AI platform itself (e.g. "Enterprise AI is an intelligent layer…", the Wisebric paragraph) is unchanged.

**Why.** Hemang's direction (2026-09-28).

**Cost we are accepting.** The labels now differ from the 2026-09-27 source docs and the Website Pages sheet titles, and from Brand Guide v2.3's capability name "AI Solutions & Enterprise AI" — Mack should confirm. "See Our Solutions" is the Home doc's secondary button renamed, not an entry in the v2.3 §09 CTA library. URLs still say `services` and `enterprise-ai`; changing them would need redirects (ask first).

**Revisit when.** Mack confirms or changes the names, or the URLs are renamed to match.

**Where it lives.** `src/data/services.ts`, `src/data/nav.ts`, `src/data/site.ts`, `src/components/Footer.astro`, `src/pages/services/index.astro`, `src/pages/services/enterprise-ai.astro`, CLAUDE.md § Pages and § Header.

---

## 2026-09-28 — Home "Recent Results" metrics count up on scroll

**Status:** superseded (see "replays on every entry" below)

**Decision.** The three verified metrics on Home ($3M, 15 hrs, 3 weeks) count up from zero once, when the metrics row is ~30% in view (IntersectionObserver), over 1.8 s on the site easing curve, staggered 80 ms like the card reveals. "$3M" counts in tenths ($0 → $0.7M → … → $3M), units pluralize correctly (1 hr, 1 week), and each ends on the exact original string. Skipped entirely under reduced motion and without JS.

**Why.** Hemang's direction (2026-09-28).

**Cost we are accepting.** For under two seconds the screen shows intermediate figures that are not verified metrics. Mitigation, and why this stays within the claims policy: the published value never changes — the real text ("$3M") stays in the DOM throughout (transparent while counting), so crawlers, screen readers, copy/paste, and no-JS/reduced-motion visitors only ever get the verified figure; the counting overlay is `aria-hidden` and purely visual.

**Revisit when.** Leadership prefers static figures, or a metric changes format (the parser expects prefix + number + suffix).

**Where it lives.** `src/scripts/motion.ts` (`initCountUp`), `src/styles/motion.css` (count-up rules), `src/components/StatInline.astro` (`data-count-up`), `src/pages/index.astro` (`data-count-group`).

---

## 2026-09-28 — Recent Results count-up replays on every entry (supersedes "count up on scroll")

**Status:** interim

**Decision.** The count-up now runs every time the metrics row comes ≥25% into view and resets to "$0 / 0 hrs / 0 weeks" once the row has fully left the view (IntersectionObserver, thresholds 0 and 0.25). Duration is 3 s on the site curve, staggered 80 ms. One requestAnimationFrame loop per group, cancelled before any restart. The zero state shows from first paint: StatInline renders it into `data-count-live` at build time and CSS draws it over the real text; the real value stays the element's text throughout (crawlers, screen readers, copy/paste, no-JS and reduced-motion visitors get only "$3M", "15 hrs", "3 weeks"). The trigger watches the metrics row rather than the whole section: at 25% of the section, the numbers are still 84–144 px below the fold at every tested width.

**Why.** Hemang's direction (2026-09-28): slower, and replay on every visit.

**Cost we are accepting.** Same claims-policy consideration as before (intermediate figures on screen for ~3 s, never in the text). Parser and formatter live in `src/scripts/metric.ts`, shared by build and browser.

**Revisit when.** Leadership prefers static figures, or a metric changes format.

**Where it lives.** `src/scripts/metric.ts`, `src/scripts/motion.ts` (`initCountUp`), `src/styles/motion.css` (count-up rules), `src/components/StatInline.astro`, `src/pages/index.astro` (`data-count-group`).

---

## 2026-09-28 — Solutions expand from 4 to 8; the four new ones get short pages

**Status:** interim

**Decision.** Added Workflow Automation, Technology Strategy, Data & Analytics and Cyber Security after the original four, on the Solutions page (same 2-column card grid, now 4 rows) and in the Solutions mega-menu (a balanced 4 × 2 grid, widened to 760 px so descriptions wrap less, with an internal scroll only on desktop screens under 640 px tall). Each new solution has a short page (hero + closing band, one template: `src/pages/services/[solution].astro`) at `/services/workflow-automation/`, `/services/technology-strategy/`, `/services/data-analytics/`, `/services/cyber-security/`. New icons (`workflow`, `compass`, `analytics`, `security`) join the duotone family. Home ("What We Do") and the footer's Solutions column still list the original four.

**Why.** Hemang's direction (2026-09-28). Hemang confirmed Mack approved Technology Strategy and Cyber Security, although Brand Guide v2.3 says TLS is not "a strategy consulting firm" or "a cyber/SOC firm" and the About page assigns strategy to Tech Transpire — this entry records that change to the v2.3 positioning.

**Cost we are accepting.** Content is thin until real copy exists: Cyber Security is name-only (no source), Technology Strategy's line is drafted from existing positioning, Workflow Automation's from the v2.3 capability text, and Data & Analytics' from Mack's draft plan (whose mock figures and partner claims are excluded). The short pages are indexable but light. The new pages' `<title>`/meta are not in the Website Pages sheet. v2.3 still needs updating to match the new positioning.

**Revisit when.** Copy arrives for any of the four (replace its short page with a full one), Mack updates the brand guide, or leadership wants Home/footer to list all eight.

**Where it lives.** `src/data/services.ts` (`moreSolutions`, `solutions`), `src/data/nav.ts`, `src/pages/services/index.astro`, `src/pages/services/[solution].astro`, `src/components/ServiceCard.astro` (name-only cards), `src/components/Icon.astro`, `src/components/Header.astro` (menu sizing), `docs/sources.md` §5.

---

## 2026-09-28 — Header mega-menus made compact; menu uses one-line summaries

**Status:** interim

**Decision.** The Solutions menu keeps all eight items in a 4 × 2 grid but shrinks to 680 × ~380 px: horizontal rows (38 px glass icon with an 18 px glyph, 15 px/600 title, one 12.5 px summary line, a 14 px arrow on the title line), 72 px rows, a 50 px footer under a hairline, and a quieter panel gradient. The menu shows Hemang's one-line summaries (`summary` in `src/data/services.ts`, e.g. "Custom apps and internal tools"); cards and pages keep their full descriptions. The Insights menu uses the same compact rows for consistency. Mobile is unchanged (names only, 48 px rows).

**Why.** Hemang (2026-09-28): the eight-item panel (~650 px tall) was too large and too dense; target 380–450 px, scannable in 2–3 seconds.

**Cost we are accepting.** The menu summaries are Hemang-supplied copy, separate from the page copy, so two descriptions per solution now exist and must be kept in step. "Protect systems and information" is the only published line for Cyber Security; its card and page remain name-only.

**Revisit when.** A solution is added or renamed (add its `summary`), or page copy changes enough that a summary no longer matches it.

**Where it lives.** `src/components/Header.astro` (menu CSS, icon sizes), `src/data/services.ts` (`summary`), `src/data/nav.ts`.

---

## 2026-09-29 — Solutions page gets a cinematic hero; image retouched to remove its mock-up text

**Status:** interim

**Decision.** `/services/` now opens with a full-width hero over Mack's cinematic office/skyline image (red/blue wave along the bottom): eyebrow "Technology that turns", h1 "From Ideas to / Real Impact.", the supporting line, and a CTA — all real HTML, entering with a CSS-only stagger (60/200/350/500 ms, 700 ms; none under reduced motion). The existing "Our Solutions" introduction and the eight cards follow unchanged; its heading became an h2 (the hero holds the page's one h1) but keeps its previous size. The image's baked-in text and button were retouched out so no duplicate shows behind the HTML. Responsive art direction: text left on desktop, image focal point shifted on tablet, and on phones the copy sits above the meeting — verified at seven viewports that the text never overlaps the people and the wave stays in frame.

**Why.** Hemang's direction (2026-09-29). The CTA reads "Discuss Your Project", not the brief's "Get Started": Hemang chose the approved v2.3 §09 CTA when asked (CLAUDE.md forbids "Get Started").

**Cost we are accepting.** The hero copy ("Technology that turns…", "We help organizations strategize, build, integrate and optimize technology…") comes from Mack's mock-up, not the 2026-09-27 page docs, and leans on "strategize" (see the 2026-09-28 positioning entry). The image is an AI-generated scene with people (allowed since 2026-09-28) and was edited (text removal only). Text starts on the site grid (aligned with the header logo), which is ~9% from the left at 1440 px but further on very wide screens.

**Revisit when.** Mack supplies a text-free original, the hero copy is approved in a source doc, or other pages adopt the same hero pattern (extract a component then).

**Where it lives.** `src/pages/services/index.astro` (markup + styles), `public/solutions/hero-solutions.webp`, `docs/sources.md` §5.

---

## 2026-09-29 — One cinematic hero (`SolutionHero`) on the Solutions page and all eight solution pages

**Status:** interim

**Decision.** A single component, `src/components/SolutionHero.astro`, now renders the hero on `/services/` and on all eight solution pages: full-width image, dark left-side gradient, eyebrow, headline with a TLS-red second line, description, primary CTA plus "Email Us" (light-on-dark `ghost-light` button), and the shared CSS entrance stagger. Every page uses the same background image (Hemang, 2026-09-29, after confirming no solution-specific images exist and Bloom has no credits). Each page stays recognizable through its own copy plus its solution icon in a smoked-glass tile beside the eyebrow and a faint glow in its accent color. Copy: the four original pages keep their existing headline, intro and CTAs verbatim; Data & Analytics keeps its headline; Workflow Automation ("Turn friction into better workflows."), Technology Strategy ("Make technology work toward the right goal.") and Cyber Security ("Protect what your business depends on.") use Hemang's headlines in place of the bare solution name. Heights match across pages (684 px at 1440×900, 717 px on tablet). On phones the hero stacks the copy above a band of the image (meeting + wave), so long intros can't collide with the people. Body sections below the heroes are unchanged.

**Why.** Hemang's direction: one hero design language across the whole Solutions family, built once and configured per page.

**Cost we are accepting.** The brief asked for a different, solution-specific image per page; all pages share one until such images exist (the component takes an `image` prop, so each page can get its own later with no layout work). The three new headlines are Hemang-supplied copy, not from a source doc. Cyber Security's hero has no description (none exists yet).

**Revisit when.** Solution-specific images are available (pass `image` and, if needed, `position` per page), or Cyber Security copy arrives.

**Where it lives.** `src/components/SolutionHero.astro`, `src/pages/services/{index,enterprise-ai,software,integrations,technical-talent}.astro`, `src/pages/services/[solution].astro`.

---

## 2026-09-29 — Home client proof: logo strip + featured testimonial carousel

**Status:** interim

**Decision.** Home's testimonials and clients folds are one section, in this order: "Our Clients / Teams we work with" with a logo strip, then "What our clients say" as a single featured review in a glass card (large quote mark, 24 px text on desktop, real star rating, company logo + name + exact title; initials where there's no logo), with previous/next, dots, "01 / 03", and a pause button. Reviews switch with a 450 ms fade/slide; auto-advance every 7 s, paused on hover, focus, an open review, after the visitor navigates (12 s), when off-screen, or with the pause button; none under reduced motion. Long reviews clamp to five lines behind "Read full review" (the full verbatim text stays in the DOM). Without JS, all three reviews render in full. The logo strip is a static, muted row (grayscale only for NRI; UV Concepts keeps its colors; muting removed the same day, see "Client logos at full strength" below); it becomes a 30 s seamless marquee automatically once there are six or more real logos. The UV Concepts PNG's white background was made transparent so it sits cleanly on the page. `TestimonialCard.astro` was removed (its behaviour moved into the carousel); logos now come from `src/data/clients.ts`.

**Why.** Hemang's direction (2026-09-29): stronger, more premium client proof. The marquee is gated because only two real client logos exist — a marquee would have to repeat them five or six times across the screen, which the brief itself rules out ("do not duplicate logos excessively… never create fake clients").

**Cost we are accepting.** Only one review is visible at a time (the others are one click away and all are in the page for crawlers and screen readers). The "glass" card uses a translucent fill over a soft red/blue glow but no `backdrop-filter`: behind it is only smooth gradient, so blur would add nothing, and at rest it would cost Home its subpixel text rendering. A pause button was added beyond the brief because WCAG 2.2.2 requires one for auto-advancing content.

**Revisit when.** More client logos are approved (add them to `clients.ts`; the marquee turns on at six), a review is added (the carousel counts automatically), or leadership prefers a static grid.

**Where it lives.** `src/components/ClientLogos.astro`, `src/components/TestimonialCarousel.astro`, `src/data/clients.ts`, `src/pages/index.astro`, `public/clients/uv-concepts.png`.

## 2026-09-29 — Home gets a "Common Business Challenges" fold (Fold 4 reference)

**Status:** interim

**Decision.** A new section sits between the Home hero and "What We Do" (since the Why TLS move below: between Why TLS and What We Do). Its layout and copy come from the Fold 4 reference Hemang supplied (`docs/references/pages/home/fold-4-common-challenges.png`), and the copy is used verbatim:
- the eyebrow "Common Business Challenges";
- "Complex Challenges. Practical Solutions.", with "Practical" in Execution Red;
- the lede;
- four challenge cards: Inefficient Processes, Disconnected Systems, Scaling Teams, Underutilized Technology.

Each card links to the solution that answers it:
- Inefficient Processes → Workflow Automation;
- Disconnected Systems → System Integration;
- Scaling Teams → Technical Talent;
- Underutilized Technology → Technology Strategy.

The visual is the TLS isometric platform image Hemang supplied. It is not the reference image, and no new image was generated.
- **Desktop (≥ 1280 px).** A pre-composed "zoomed-out" version fills a panel from the end of a fixed 620 px copy column to the right edge of the viewport. Its left edge eases into the canvas over 150 px. Because of this, no text ever sits on the image.
- **Below 1280 px.** Intro, then the image as a full-width band, then the cards: 2 columns, and 1 column at ≤ 640 px.

Motion reuses the interaction layer:
- the intro and cards rise with the reveal stagger;
- the image settles in over 900 ms;
- the cards use `.ix-card` / `.ix-light` / `.glass-icon`, and on hover the card lifts 3 px and the arrow moves 5 px.

With reduced motion or no JS, everything is visible and nothing moves.

**Why.** It is Hemang's direction (2026-09-29). It overrides the earlier out-of-scope line for the mock-up 10 challenges fold, which was out only because it had no approved copy. Fold 4 supplies that copy.

**Cost we are accepting.**
- The card → solution mapping is our assumption; the reference has no links.
- The image's baked-in card labels ("Business Problem", "Measurable Results", …) are artwork, not copy, and they differ from the reference's art labels.
- There is no `backdrop-filter` on the cards: at rest it would cost Home its subpixel text rendering. The cards are 84% white instead.
- Between 1024 and 1279 px, the section stacks instead of showing a side panel. A narrower panel would crop the image's outer cards.

**Revisit when.**
- Leadership wants different card targets.
- A purpose-made image arrives. Regenerate the two WebPs from the master using the recipe in `docs/sources.md` §4.
- The Home fold order changes.

**Where it lives.** `src/components/CommonChallenges.astro`, `src/pages/index.astro`, `public/home/challenges-visual.webp`, `docs/references/pages/home/`.

## 2026-09-29 — Why TLS moves up, above Common Business Challenges

**Status:** interim

**Decision.** The Home "Why TLS" section is unchanged: the four value cards under "Consulting mindset. Lean thinking. Technical execution." It now comes straight after the hero. The Home order is: Hero → Why TLS → Common Business Challenges → What We Do → Recent Results → Our Approach → Client proof → CTA band. Common Business Challenges lost the top margin it had only to separate it from the hero; the standard section padding above it does that now.

**Why.** Hemang's direction (2026-09-29). He sent a screenshot of a "True Lean Approach" design (Understand → Simplify → Deliver) as the section to move. When asked, he chose to move the existing Why TLS section rather than build that design. Its copy stays unapproved (`docs/references/README.md`).

**Revisit when.** Leadership reorders Home again, or the "True Lean Approach" design is approved as copy.

**Where it lives.** `src/pages/index.astro`, `src/components/CommonChallenges.astro`, CLAUDE.md "Home fold order".

## 2026-09-29 — Common Business Challenges: the image blends into the page on every edge

**Status:** interim

**Decision.** The section's image no longer reads as a rectangle.
- **One image file** is used at every width. It is the supplied image at its own shape, sharp in the middle and softly blurred toward its edges.
- **CSS masks dissolve every edge into the canvas.** There is a wide left fade (about 21% of the image), eased fades at the top and bottom, and a soft right fade that only shows on very wide screens. The corners fade from sharp, to soft, to page.
- **A faint Build Blue / Bridge Plum glow** around the image makes the transition feel atmospheric.
- **Desktop (≥ 1280 px).** The image is vertically centered on the four cards, so the heading reads first and the cards and the platform read together. Its faded left tiles emerge from behind the cards' right ends; the cards are 84% white, so only a faint tint shows through. The platform starts 40 px right of the cards. The image is as large as that room allows, up to 920 px wide, so its fades stay inside the section.
- **Below 1280 px.** The image sits between the intro and the cards and dissolves on all four sides: edge to edge on phones, and up to 1000 px wide, centered, on tablets.

No JavaScript is involved. Text and card copy are unchanged.

**Why.** Hemang (2026-09-29): the image "looks like an external image inserted into the website", with hard edges. A first pass filled the section's height with a blurred, darkened copy of the image. He found it "too much blurred from the corners" and asked for smooth blur that blends with the site. He also found the image "not balanced with the content", because it was centered on the whole text block. It is now centered on the cards and larger.

**Cost we are accepting.**
- The image no longer fills the section's full height. Above and beside the heading there is only the faint glow.
- The masks are on a wrapper with 4 px of padding, not on the image itself. When a masked element's edge falls between pixels, Chromium lets a sliver of that edge pixel through. This showed as a 1 px line at the image's left edge.
- The worst measured contrast is 5.8:1 for the lede and 6.2:1 for card text. The test samples the real pixels behind the text at 1280–2560 px.

**Revisit when.** A purpose-made, wider or taller image arrives. The width formula (`--cc-img-w`, `--cc-img-x`) assumes the platform spans 0.203–0.855 of the image's width.

**Where it lives.** `src/components/CommonChallenges.astro`, `public/home/challenges-visual.webp`, `docs/sources.md` §4.

## 2026-09-29 — Site-wide scroll experience: GSAP + ScrollTrigger + Lenis

**Status:** interim

**Decision.** This is a motion-only upgrade across every page. Text, images, logos, colors, sections and structure are unchanged. The only markup additions are:
- a decorative progress-line element;
- the hero titles set as explicit line spans (same text, same look);
- a decorative spotlight element in `SolutionHero`.

**Dependencies.** `gsap` (3.15, free standard license; includes ScrollTrigger and SplitText) and `lenis` (1.3, MIT). Hemang named both in the brief (2026-09-29). Together with the site's own code they add about 58 KB gzipped of script.

**Architecture.** `src/scripts/scroll/` has one entry point and one `gsap.matchMedia()`. It reverts to the authored page whenever conditions change.

| Module | What it does |
|---|---|
| `core.ts` | Lenis, easing and timing scale. |
| `text.ts` | Headings reveal line by line out of a mask. SplitText is reverted once each reveal finishes. |
| `cards.ts` | Depth entrances for every card group, plus a faint per-column scroll drift on desktop. |
| `media.ts` | Hero parallax and controlled exits, clip reveals for large images, the Solutions-hero spotlight, the logo drift. |
| `story.ts` | The two scroll scenes. |
| `chrome.ts` | The progress line, the compact header and the footer reveal. |

**What moves, and where.**
- **Everywhere:**
  - smooth wheel/trackpad scrolling (touch stays native);
  - a 2px red progress line;
  - the header tucks 8px and gains a lift shadow after scrolling. It never hides, and stays solid ink: blur would cost the nav its subpixel text;
  - masked heading reveals and card depth entrances in place of fade-ups;
  - soft-edged gray section bands.
- **Home:**
  - the hero title rises line by line and the photo settles, then both exit with parallax;
  - the Common Business Challenges scene (wide desktop, mouse/trackpad, screens ≥ 880px tall since 2026-09-30; 820px before): the section is held and the four challenges activate in turn;
  - the count-up now runs 2.4s (was 3s; the brief asks for 1.8–2.5s) and still replays on every entry;
  - the logo row drifts sideways with scroll. With two logos a marquee would repeat them across the screen, so the marquee stays gated at 6+ logos;
  - testimonials switch with a sequenced crossfade, and a sideways swipe changes review on touch screens (superseded the same day by the review reel, below).
- **Solutions:** the eight cards run as one horizontal sequence driven by vertical scroll (desktop, mouse/trackpad, when the scene fits the screen).
- **Solution pages:** parallax heroes, and a faint cursor spotlight on desktop.
- **About:** the map is unveiled through a clip and its pins start pulsing.
- **Insights:** covers ease out of a slight zoom and titles rise line by line as cards arrive; hovering a card draws an underline under its title.
- **Articles:**
  - the cover settles back as you read;
  - sub-headings, pull quotes and images reveal;
  - body text never moves.
- **Contact:** fields ease their focus states, and the confirmation and error panels settle in.
- **Page transitions:** about 550ms end to end.

**Why the less obvious choices.**
- *Scenes use native `position: sticky`, not ScrollTrigger pinning.* Fixed pinning registered as layout shift (CLS about 1.7 on Home). Transform pinning fixed CLS but cost roughly 300ms of main-thread work per screenful of scrolling. With sticky, the compositor holds the section, so there is no per-frame JS, no layout shift and no jitter.
- *Reveals fade with opacity only, never `visibility`.* With `visibility`, content waiting to be revealed couldn't be focused by keyboard or read by screen readers. Focusing anything unrevealed also reveals it at once.
- *The challenge story doesn't dim inactive cards with opacity.* That would pull their text below AA. Inactive cards go flatter, with a gray title and desaturated icon, at full contrast.
- *Scenes are off on touch devices, phones, short screens and with reduced motion.* Those get the normal layouts. Reduced motion also turns off smooth scrolling, parallax and all scroll effects.

**Verified.**
- `astro check` 0 errors.
- 102 page×width checks, all 31 pages at 1440–375: no overflow, nothing left hidden, no errors.
- Text is identical with and without motion.
- CLS 0.0006 while scrolling.
- Steady 60fps once a page is warm.
- Keyboard, anchors, and back/forward all work.

**Revisit when.** Leadership wants more or less motion, a sixth client logo arrives (the marquee takes over), or a new section needs its own scene. Add it in `story.ts`, sticky-based.

**Where it lives.** `src/scripts/scroll/*`, `src/scripts/motion.ts`, `src/styles/motion.css`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/components/{Header,SolutionHero,CommonChallenges,TestimonialCarousel,ContactForm,GlobalDelivery,InsightCard}.astro`, `src/pages/{index,services/index,services/enterprise-ai}.astro`.

## 2026-09-29 — Motion graphics: additive moments on top of the scroll experience

**Status:** interim

**Decision.** Hemang asked for motion graphics, adding to what exists and removing nothing. Each moment is a transient layer or a state that plays and then leaves the page exactly as designed. All of them are off with reduced motion and in print.
- **Solution pages: an arrival motion graphic.** A one-time light passes over the hero photo, under the text, and its movement follows what the solution does. It is keyed by the solution's icon in `SolutionHero`:
  - Cyber Security: a layered scan, top to bottom;
  - Data & Analytics: light streaming across;
  - System Integration: light from both sides meeting in the middle;
  - Workflow Automation: a light holding on each third of the image in turn;
  - Technology Strategy: a directional fill;
  - AI & Automation: rings radiating from the scene;
  - Technical Talent: a soft glow breathing in once;
  - Custom Software: two panels slotting into place.
  The Solutions overview hero is unchanged.
- **Home hero.** Once the photo has settled, a band of the brand's red-to-blue edge light crosses it once (soft-light blend, so it tints the photo rather than filming it).
- **The isometric illustration (`HeroArt`: Home › Our Approach, and the CTA band).** At Hemang's request it was replaced with an animated diagram of how TLS works, with the same four labels and the TLS mark.
  - **The platform is a colorful chip package:** brand-gradient sides (red → plum → blue), metal leads and a gradient-rimmed lid. The brand guide rules out circuit-board imagery, so it has no circuit traces.
  - **Its four tiles are the steps, in story order:** Business Problem → Lean Thinking → Right Solution → Measurable Results. Right Solution and Measurable Results swapped corners so the story runs clockwise.
  - **The chip assembles as it arrives.** A light then travels the loop. Each step lights its tile, connector and card, which checks off. Each tile's mark moves: a target ring pulses, a diamond draws, a cube slots in, bars rise. A wave runs along the leads. A halo closes each round.
  - **Hover (desktop):** hovering a card holds the story on that step.
  - **Performance and fallback:** it runs only while on screen. With reduced motion or without JS it is a still picture of the finished system.
- **Recent Results.** While each figure counts up, its icon tile charges with light, lifts a touch, and settles as the count lands. It replays with the count.
- **Our Approach and the solution pages' steps.** Steps arrive in sequence (01, 02, 03, 04): marker, rule, then text. Previously all four faded up together.
- **Insights cards.** Titles rise line by line as their card arrives. Hovering a card draws an underline under its title.
- **Testimonials.** On touch screens, a sideways swipe changes review; vertical scrolling stays native. (Superseded the same day: the carousel became the review reel, below.)
- **Fix.** The Insights card entrance left an inline transform on cover images, which cancelled their hover zoom, and the covers' own CSS transition fought the entrance. The entrance now pauses the transition and hands the cover back clean.

**Not done, and why.** The brief asks for a continuous logo marquee. CLAUDE.md keeps the client logos a static row until there are 6+ real logos; with two, a loop would repeat them across the screen. The row keeps its scroll drift, and this is flagged for Hemang.

**Where it lives.** `src/components/{SolutionHero,StatInline,InsightCard,TestimonialCarousel,HeroArt}.astro`, `src/pages/index.astro`, `src/scripts/motion.ts`, `src/scripts/scroll/{steps,cards,index}.ts`.

## 2026-09-29 — Contact page presented as a four-stage conversation

**Status:** interim

**Decision.** Hemang's brief turned the Contact page from a form into the start of a consulting conversation, changing presentation only. The one form now reads as four stages: 01 About you (Name, Email, Company, Phone, two columns on desktop), 02 Timeline, 03 The problem (the textarea as the centerpiece), and 04 Let's talk (Send message).
- **Unchanged:** every word of existing copy, every field (names, types, labels, required states, the 1000-character limit), validation, and the whole form contract. That covers the URLSearchParams POST, fire-and-forget sending, the honeypot, the success and error panels (role=status and role=alert), the noscript note, the booking link, email, phone and LinkedIn. A review confirmed the POST body is byte-identical to before, apart from the timestamp.
- **New UI micro-copy, from the brief:** the stage labels (01–04, About you, Timeline, The problem, Let's talk), "Sending…" and the step list's accessible name "Form steps". Labels live in `src/data/contact.ts`.
- **Hero:** a larger headline that rises line by line; the red phrase catches the light once. On desktop the supporting paragraph sits in the right-hand column, over the contact panel (Hemang confirmed this position), at its original size and color.
- **States:** focus warms the field, and filled fields show a small check. The counter has a hairline meter that turns red near the limit. After a failed submit, invalid fields are marked (aria-invalid) as well as getting the browser's own message. Send shows "Sending…" for 420ms, then the existing confirmation, which takes focus. The confirmation's space is reserved at submit, so nothing shifts later.
- **Timeline:** where the browser supports a styleable `<select>` (`appearance: base-select`, current Chrome and Edge), the list opens as a soft panel and the chevron turns. Elsewhere it is the native control. It is the same element with the same options.
- **Step indicator:** it follows scroll position: the last stage whose top has passed 42% of the viewport. The stage holding focus stays current until the visitor scrolls by hand.
  - Desktop: a step list at the top of the contact panel. The panel is sticky on screens at least 760px tall and releases at the end of the form.
  - Phones and tablets, and desktop whenever that list is out of view: a compact pill that sticks under the header through stages 01–03 and lets go before 04. It is decorative (aria-hidden), and taps pass through it.
- **Motion** (`src/scripts/scroll/contact.ts`): the card rises while its clip opens; each stage's head and fields arrive in turn; the panel settles in; the ambient light drifts. Entrances play once per page view, a resize or rotation never re-hides the form, and focusing the form finishes them at once. With reduced motion, everything is static and visible.

**Verified.**
- A 5-dimension review with adversarial verification (content and contract, accessibility, responsive, motion and performance, code). Its 21 confirmed findings were fixed and re-tested.
- The step indicator is correct after step links, Home/End and wheel scrolling.
- Shift+Tab never leaves focus under the header or strip (1366×768, 390×844).
- The phone strip never covers Send, and short laptop screens get the strip.
- A resize keeps the reader's place (a site-wide fix in `scroll/index.ts`).
- Keyboard (Space) submit causes no layout shift.
- Nothing is clipped at 320px, and focus stays clear in forced colors.

**Revisit when.** Himanshu reviews the stage labels, or the form gains fields.

**Where it lives.** `src/components/ContactForm.astro`, `src/pages/contact.astro`, `src/data/contact.ts`, `src/scripts/scroll/{contact,index,core}.ts`, `src/styles/motion.css` (scroll margins for focus).

## 2026-09-29 — Client reviews become a continuous review reel

**Status:** interim

**Decision.** At Hemang's request, the Home "What our clients say" carousel (one featured review at a time) is replaced by a reel. Two rows of review cards drift in opposite directions, endlessly, and the visitor's scrolling influences them. The reviews are unchanged: the same three, verbatim, attributed exactly (Mayank Pujara's "CEO · TLS advisor" included), with the same logos or initials and star ratings.
- **Loop.** Each row repeats its set of reviews to make the loop seamless: the offset wraps by exactly one set's width, and a copy always extends past both edges. Row 2 runs the list in reverse order, so the two streams never read the same. The repeats are hidden from assistive tech and the tab order; only the three originals are read.
- **Speed.** Row 1 drifts left at 32 px/s and row 2 right at 40 px/s. Scrolling down carries them faster (at most 1.35x). Scrolling up counteracts them and, when fast, gently reverses them. The influence is smoothed, so the reel eases up and settles rather than jumping. The page's scroll is never taken over.
- **Presence.** Cards are slightly more present in the middle of the screen (scale 0.96 to 1, opacity 0.88 to 1 at the edges). The rows enter from opposite sides and, on desktop, part slightly in depth as the page scrolls. A faint red cursor light shows on desktop.
- **Control.** A pause button (WCAG 2.2.2) is provided. Hovering, pressing (touch) or focusing a row eases it to a stop, and a focused review glides to the middle.
- **Long reviews.** Greg Hackbart's letter and Mayank Pujara's review are clamped in the card, never shortened: the full text stays in the page. "Read full review" opens the whole review in a dialog.
- **Phones.** One row. With reduced motion, or without JS, the reviews are a still grid (full text without JS).

**Known trade-off.** There are three reviews, so each appears more than once on screen at a time (in both rows). Showing one row on desktop too would reduce the repetition; a two-line change in `ReviewReel.astro`.

**Verified.** Seamless loop (no gaps over 24s including a wrap, at 1024–2560); 60fps at 1440 and 1024; no horizontal overflow; three exposed reviews; dialog, pause and hover all work; still grid under reduced motion.

**Where it lives.** `src/components/{ReviewReel,ReviewCard}.astro`, `src/scripts/scroll/reel.ts`, `src/pages/index.astro`. `TestimonialCarousel.astro` was removed.

## 2026-09-29 — Client logos at full strength, in a clean rail

**Status:** interim

**Decision.** At Hemang's request, "Teams we work with" shows the client logos as bold brand marks, using the exact assets with no recoloring. The muted look is gone: no grayscale on NRI, no 65% opacity on either logo, and nothing ever filters or fades them, whether at rest, on hover or in motion.
- **Sizing.** Each logo sits in the same visual zone (a reusable `ClientLogoItem`: about 250×96 px on desktop, 42vw×80 on phones), vertically centered, at its natural aspect ratio (`object-fit: contain`), never cropped or stretched. Optical size comes from `displayHeight` in `clients.ts`, shown 1.25× in the rail: NRI renders about 215×43, UV Concepts 65×65.
- **Rail.** Hairlines above and below that fade at both ends, generous spacing, and a thin divider between logos.
- **Hover (desktop).** A 1.05× lift and nothing else.
- **Motion.** The row keeps its scroll drift. The marquee still switches on automatically at six or more real logos, and `ClientLogoItem` is used in both.
- The unused `muted` field was removed from `clients.ts`.

**Known limit.** The UV Concepts asset is a 66×66 px pale outlined mark with no wordmark, and the Drive original is the same size. So it stays at 65 px (native: larger would blur), and its pale gray is its real color. To make it as strong as NRI's, we need a larger or vector logo, ideally with the "UV Concepts" wordmark, from the client.

**Where it lives.** `src/components/{ClientLogos,ClientLogoItem}.astro`, `src/data/clients.ts`.

## 2026-09-29 — About › Global Delivery: location cards with skylines

**Status:** interim

**Decision.** The six location cards follow Hemang's reference design: a 3 × 2 grid (2 columns on tablets, 1 on phones) of compact white cards, each with:
- a numbered circle, and a status pill (solid Action Red for Headquarters, blue tint for Active, plum tint for Expanding);
- the place name and its line;
- a line-art skyline of the place along the bottom, over a bar in the status color.

Expanding uses the brand's Bridge Plum rather than the reference image's violet, to stay on-palette. Hemang asked for the cards to be smaller after the first pass; the compact sizes are the result.
- **Text unchanged.** Hemang chose to keep the current text over the reference image's: "Dallas–Fort Worth" (not "USA") with "Global Headquarters · Prosper, Texas", and Mexico keeps "· Guadalajara". Status words, order and the CTA are unchanged.
- **Skylines** are cut from the reference image itself (AI-generated line art: Reunion Tower and Dallas; India Gate; Westminster, Big Ben and the London Eye; the Burj Khalifa and Burj Al Arab; the Sydney Opera House and Harbour Bridge; Mexico City's cathedral and the Angel of Independence). See `docs/sources.md`. They are decorative (`alt=""`); the place names are real HTML.
- **Motion** (`scroll/places.ts`): each skyline rises out of a mask from the ground up as its card arrives, the status and name settle, and the bar draws across. On desktop the skylines drift slightly with scroll. On hover the card lifts, the skyline eases forward and the bar glows. With reduced motion the cards are still and complete.

**Considered and set aside.** An earlier pass from Hemang's brief drew each place as a real geographic silhouette instead: Natural Earth outlines of Texas, India (official boundary), the UK, UAE, Australia and Mexico, with markers. They were animated SVG. Shown the skyline reference, Hemang chose skylines.

**Where it lives.** `src/components/GlobalDelivery.astro`, `src/scripts/scroll/places.ts`, `public/about/skylines/`.

## 2026-09-29 — Footer restructured after Hemang's reference

**Status:** interim

**Decision.** The footer follows Hemang's reference: five columns separated by hairlines, bold column headings with a rule beneath, a faint dot grid fading in from the left, and a clean legal bar. Every item comes from an existing source:
- **Brand:** the TLS lockup (with "Lean Thinking. Real Results."); the approved positioning line "Solve the Right Problem. Build the Right Solution." (the Home H1, red accent); `site.positioning`; and circular social links for LinkedIn, Facebook and email.
- **Quick Links:** the header's own navigation (`primaryNav`, which now includes Solutions). The current page is shown in red with its arrow.
- **Solutions:** all eight, from `services.ts`, linking to their pages (previously the first four).
- **Latest Insights:** the three newest posts from the Insights collection, each with its own cover as a thumbnail, its exact title (clamped to three lines) and its category. Then "View All Insights", which updates automatically with new posts.
- **Contact:** email, phone, and the primary CTA "Discuss Your Project" as a rounded pill with a red circular arrow.
- **Legal bar:** Privacy Policy | Terms of Service, "© {build year} True Lean Solutions. All rights reserved.", and a back-to-top button (smooth, or instant with reduced motion, returning focus to the top).

**Differences from the reference, and why.**
- The reference's slogan "Practical Solutions. Real Business Impact." is not approved copy. The only tagline is "Lean Thinking. Real Results.", which stays in the lockup, so the column uses the approved H1 line instead.
- There is no YouTube account (CLAUDE.md), so the social links are LinkedIn, Facebook and email.
- The newsletter / "Stay Connected" capture was dropped from v1 (CLAUDE.md), so no fake form was built. The Contact column leads to the real CTA, in the same visual shape.
- "Site Map" was left out: the site only has an XML sitemap for search engines, not a page for people.

**Motion.** The columns settle in one after another, each revealed top-down through a clip. Links grow a small arrow on hover; thumbnails ease forward; social circles lift slightly; the back-to-top arrow lifts.

**Where it lives.** `src/components/{Footer,FooterLinks,FooterInsights,FooterSocials}.astro`, `src/layouts/BaseLayout.astro` (post data), `src/scripts/scroll/chrome.ts` (reveal).


## 2026-09-29 — Common Business Challenges: desktop scene restyled after Hemang's reference

**Status:** interim

**Decision.** On desktop (≥ 1280px) the Challenges fold now follows Hemang's second reference, a full composition of the same section. Copy, cards, links and the scroll story are unchanged.
- **The platform** stands beside the whole copy column, level with the heading. It is centered on the section's height and fills the room from 40px right of the copy to the screen edge, then runs off it. Before, it sat centered on the cards and was capped at 920px; the cap is now 1360px.
- **Atmosphere.** The same platform image, blurred and lifted, sits behind as a haze in its own colors. It carries the scene up toward the top of the section. No new image. (Bokeh lights drifting above the platform were tried and removed the same day at Hemang's request.)
- **Cards.** The cards are frosted glass (backdrop blur) over the haze. In the scroll story, the active card now lights up in place: accent border, glow, faint tint, a 1% lift. It no longer slides 12px right, matching the reference.
- **Contrast.** The image's left fade is set in pixels from the platform's edge, not in percentages. Behind the copy column it stays a faint tint at every width. Lede contrast measured ≥ 4.6:1 at 1280–2560px.

Tablet and phone keep the stacked layout: intro, image band, cards.

**Where it lives.** `src/components/CommonChallenges.astro`.

## 2026-09-30 — Short positioning line shortened

**Status:** interim

**Decision.** At Hemang's request, the line that sits under the Home hero and in the About page's closing CTA now reads "Others build what you ask for, we build what you actually need." It was Brand Guide v2.3's "Short Version": "Others build what you ask for. We help make sure you're building what you actually need — then we deliver it."

**Open.** The brand guide still has the longer line. If the shorter one is the new approved short version, update v2.3 (or the next guide) so the two agree.

**Where it lives.** `src/pages/index.astro`, `src/pages/about-us.astro`.

## 2026-09-30 — One spacing rhythm for headings and sections

**Status:** settled

**Decision.** At Hemang's request, every label and headline is followed by the same space on every page, and sections sit the same distance apart. The values are tokens in `src/styles/tokens.css`:
- `--gap-tag` (1rem): eyebrow label → headline.
- `--gap-lead` (1rem): headline → intro paragraph (section headings, page heroes, solution heroes, the Challenges intro, About › Global Delivery, the CTA band, Contact).
- `--gap-block` (2rem): heading block → the content it introduces.
- `--gap-actions` (1.75rem): copy → its row of buttons (heroes, CTA band, 404, Insights search).
- Sections: `.section` padding (96px, 64px at ≤768px), so the gap between sections is 192px on desktop and 128px on tablets and phones. The Home Challenges section now uses the same padding (it was 64px); its desktop scroll story needs a screen at least 880px tall (was 820px) so the taller section still fits below the header.

Removed one-off overrides: the client/review headings' 1.5rem and 2.25rem, the page-hero lede's 1.25rem, the solution-hero lede's 1.25rem and button gap's 1.9rem, the Challenges intro's 1.75rem. Measured after the change at 1440/768/390 on every page type: label → headline 16px everywhere; headline → lead 16px everywhere; heading → content 32px everywhere, except where a layout deliberately differs (side-by-side headers, the Contact header above the form, and the Challenges image band on tablets and phones, whose own fade is the gap).

**Where it lives.** `src/styles/tokens.css`, `Eyebrow`, `SectionHeading`, `SolutionHero`, `CtaBand`, `GlobalDelivery`, `CommonChallenges`, `global.css`, `index`, `contact`, `404`, `insights/index`, `scripts/scroll/index.ts`.

## 2026-09-30 — Solutions page: all eight cards as a grid

**Status:** interim

**Decision.** At Hemang's request the Solutions page shows all eight solution cards together, four across on desktop (two on tablets, one on phones), instead of the horizontal track driven by vertical scroll. The cards now rise into place with vertical scroll: each is tied to the scrollbar, coming up as the visitor scrolls down and easing back as they scroll up, and the columns trail one another slightly so each row arrives as a wave. With reduced motion the grid is still. The track's code stays behind `SOLUTIONS_TRACK` in `src/scripts/scroll/index.ts` if it's wanted again.

**Where it lives.** `src/pages/services/index.astro`, `src/scripts/scroll/story.ts` (`initSolutionsGrid`), `src/scripts/scroll/index.ts`.

## 2026-09-30 — Contact: the side step list removed

**Status:** interim

**Decision.** At Hemang's request, the "01 About you · 02 Timeline · 03 The problem · 04 Let's talk" step list beside the Contact form is gone; the "Prefer to talk?" card (Book a call) takes its place at the top of the side panel, above "Reach us directly". On desktop the form shows no separate step indicator (its compact strip only ever stood in for the list); each stage keeps its own numbered heading inside the form. Tablets and phones keep the compact strip at the top of the form. The "Prefer to talk?" card still comes forward at stage 04. The form contract is untouched (tested: same fields posted, success shown).

**Where it lives.** `src/pages/contact.astro`, `src/components/ContactForm.astro`.

## 2026-09-30 — Review attribution corrected: Dharmesh Thakkar

**Status:** settled

**Decision.** Hemang confirmed that the Excel-VBA stock tracker review ("I had been using a stock tracking application built in Microsoft Excel and VBA…") was written by Dharmesh Thakkar, Founder of J Sterling's Wellness Spa, and that the reviews sheet listed it under Mayank Pujara by mistake. The review is now attributed to Dharmesh Thakkar, Founder, J Sterling's Wellness Spa (his card shows the J Sterling's logo). The text, date (2026-03-11) and five-star rating are unchanged. The reviews sheet (`14l3c8EBTcWbMgiaQrEG1iVOcNndLP1iXntZTG2-hDp8`) should be corrected to match.

**Where it lives.** `src/data/testimonials.ts`, CLAUDE.md (Home fold 7).

## 2026-09-29 — Deploy base set to the root for the custom domain

**Status:** settled

**Decision.** `trueleansolutions.com` is attached as the GitHub Pages custom domain, so the site serves from `/`. The deploy workflow now builds with `SITE_BASE: /` instead of `/TLS-Website/`. The first deploy after the domain was attached still used `/TLS-Website/`, so every stylesheet, script and image 404ed and the site rendered unstyled.

**Open.** The Pages custom domain is the apex, while canonical URLs use `https://www.trueleansolutions.com`. Either the custom domain moves to `www` (GitHub then redirects the apex to it), or the canonicals move to the apex. Hemang to decide. Enforce HTTPS once GitHub finishes issuing the certificate.

**Where it lives.** `.github/workflows/deploy.yml`, `astro.config.mjs`.

## 2026-10-02 — Meeting Intelligence product page

**Status:** interim (awaiting Hemang's review and the Drive images)

**Decision.** "Learn More" on the Meeting Intelligence card (Enterprise AI › Featured AI Solutions) now opens a dedicated page, `/services/meeting-intelligence/`, built from Hemang's brief and full-page reference (`docs/references/pages/services/meeting-intelligence/01-full-page.png`). Nine folds: hero (the meeting challenge), the two enterprise challenges, "Build Organizational Memory" (dark), the five-step workflow, capabilities with an app illustration, knowledge continuity (before/after), search & discover + organizational memory, enterprise control (dark), and the closing summary with CTAs ("Discuss Meeting Intelligence" → `/contact/`, "Back to AI Solutions" → Enterprise AI's Featured AI Solutions). Copy is the brief's, verbatim. The Solutions nav item stays current (the route sits under `/services/`). It is not added to the Solutions menu or footer.

**Deviations from the reference.**
- The "hand holding a glowing AI brain" visual is replaced by a knowledge network (TLS icons around a core, links softly flowing): v2.3 §13 rules out AI brains and holograms.
- Hero photo (Hemang, 2026-10-02): the meeting-workspace image he supplied (`docs/references/pages/services/meeting-intelligence/hero-image-original.png` → `public/solutions/meeting-intelligence/hero.webp`, 1774×887, plus a 900w copy). On desktop it fills the hero behind the copy, fading out at the top, bottom and far left, with a light veil behind the copy for contrast; on tablets and phones it follows the copy as its own band, faded at its edges. It replaces the reference's four floating chips (Conversations / Decisions / Commitments / Actions), which would crowd the photo's own Teams / Zoom / Google Meet tiles. The Teams, Zoom and Google Meet marks appear only as part of Hemang's image.
- The app illustration (capabilities) reuses the four participant tiles from the Meeting Intelligence dashboard art (`public/solutions/meeting-intelligence-dashboard.png`). The Drive folder (`1Ke8D0YLnLABkVWS2SmSTDBaW_66xj7OY`) is downloaded (12 reference images) but not yet used.
- Interface panels show labels and placeholder lines, not invented data. The example questions ("Brief me on these 10 customers…", "What were the key decisions from Project Alpha?") are labeled as examples.

**Claims to confirm (Hemang).** Checked against Services - Enterprise AI (2026-09-27): Teams/Zoom/Google Meet capture, minutes, action items, conversational search, private/on-premises deployment, data staying in the client's environment and no public AI exposure are all sourced. **"Private Cloud / VPC" and "Hybrid" deployment are not in that doc**; they ship as written in the brief, pending confirmation.

**Motion.** Site-wide reveals apply automatically (headings, cards, the step sequence with drawing connectors, the app illustration). `src/scripts/scroll/product.ts` adds: the hero photo drifting down and in as the page scrolls (desktop); the network gathering around its core; `[data-chain]` stages arriving in turn; the handover landing scattered, then the answer sliding in; search results filling row by row; and a smooth glide for "Explore Meeting Intelligence". Nothing runs with reduced motion.

**Where it lives.** `src/pages/services/meeting-intelligence.astro`, `src/scripts/scroll/product.ts`, `src/scripts/scroll/core.ts` (`glideTo`), `src/scripts/scroll/index.ts`, `src/components/FeaturedAISolutions.astro` (Learn More link), `src/components/Icon.astro` + `iconTypes.ts` (video, document, checklist, server, message, user, mail), `public/solutions/meeting-intelligence/`.

## 2026-10-02 — AI Visibility Growth Team product page

**Status:** interim (awaiting Hemang's review)

**Decision.** "Learn More" on the AI Visibility Growth Team card (Enterprise AI › Featured AI Solutions) now opens `/services/ai-visibility-growth-team/` (it went to `/contact/`). Built from Hemang's brief, copy verbatim, in his eight folds: hero, the AI discovery shift, our approach (six capabilities, AIO as the lead card), discovery surfaces (platform tiles + an illustrative AI answer), how we work (four stages on a line that fills as you scroll), deliverables, why a growth team, and a closing band. CTAs: "Get Your AI Visibility Baseline" → `/contact/` (hero and close), "Explore Our Approach" → glides to the approach. Visual direction from his reference set (`docs/references/pages/services/ai-visibility-growth-team/`). Not added to the Solutions menu or footer.

**Content handling.**
- Photos are crops of his reference images 02 (hero), 03 (AI overview and citations panel) and 06 (professional with platform tiles), each faded into the page. No baked-in text or logo survives the crops.
- Platform logos (ChatGPT, Google, Gemini, Perplexity) are the files already in `public/brand/platforms/`; the one-line platform descriptions are neutral descriptions of those products, not claims about TLS.
- The AI answer panel is labeled "Illustrative interface. Not a real search result." and shows placeholder lines, not results.
- Not used from the references: invented testimonials, the "70%+" statistic, blog cards, FAQ answers, the consultation form ("Get Started"), and the newsletter / X / YouTube footer.
- **Pricing is not on this page.** The card's "$4,500 / month · 100 hours of expert capacity · $45/hr effective blended rate" stays on the card unchanged; it can be added here once Hemang confirms it as approved page content.

**Motion.** Site-wide reveals (headings, card groups, the closing band) plus `src/scripts/scroll/product.ts`, now driven by hooks shared with Meeting Intelligence: `[data-hero-photo]` (hero drift), `a.glide` (smooth in-page links), `[data-float]` (depth layers), `[data-progress]` (the process line fills with scroll; each stage lights as it is reached; vertical on phones) and `[data-search]` (the answer rows fill in). The closing band's wave lines drift slowly. Nothing runs with reduced motion; every stage shows as complete.

**Where it lives.** `src/pages/services/ai-visibility-growth-team.astro`, `src/scripts/scroll/product.ts`, `src/components/FeaturedAISolutions.astro` (Learn More link), `src/pages/services/meeting-intelligence.astro` (moved to the shared hooks), `public/solutions/ai-visibility/`.

## 2026-10-03 — Enterprise AI: tighter spacing around Featured AI Solutions

**Status:** settled (Hemang)

**Decision.** The Featured AI Solutions section uses 48px top and bottom padding (40px at ≤768px) instead of the standard section's 96px (64px), so the gap to "What It Is" above and "Who It's For" below is about 144px on desktop and 100px on tablets and phones, instead of 192px / 128px. Beside its dense two-card block, the standard gap read as too much. An intended exception to the site-wide spacing rhythm (2026-09-30).

**Where it lives.** `src/components/FeaturedAISolutions.astro` (`.featured-ai`).

## 2026-10-05 — Redirects from the old site's URLs

**Status:** settled (Hemang); revises "Launch service URLs clean, no redirects" (2026-09-28)

**Decision.** Now that `trueleansolutions.com` serves this site, the old Google Sites addresses 404ed (Hemang found `/home/`). Every slug in the old site's manifest (`TLS: Website Pages (old manifest)`, `1J6tAMJzNRuoA8Eeajj6ZZ0uN6Q--bDRIK0SEmf7doko`) that has no page here now redirects to its new page: `/home/` → `/`, `/solutions/` → `/services/`, and `/enterprise-ai/`, `/integrations/`, `/software/`, `/technical-talent/` → `/services/<same slug>/`. The service pages are also covered under `/solutions/<slug>/`, where Google Sites nested them, and `/contact-us/` → `/contact/`. `about-us`, `insights` and `contact` kept their URLs.

**How.** Astro `redirects` in `astro.config.mjs`. GitHub Pages cannot send a server 301, so each old URL is a small page with a canonical link to the new URL and an immediate meta refresh; search engines treat that as a permanent redirect.

**Where it lives.** `astro.config.mjs`.

## 2026-10-05 — Tali goes live (brought forward from v1.1)

**Status:** settled (Hemang); reverses project-history decision 8 ("Tali ships in v1.1")

**Decision.** Hemang asked for Tali, the True Lean AI assistant, to ship on `main` with the Meeting Intelligence and AI Visibility pages, not on a separate `feature/tali` branch as first planned. It appears on every page. How it works, what it may say and its open items are in `docs/tali.md`.

**Cost we are accepting.** Himanshu and Mack have not reviewed Tali before launch. It quotes the prices the site already publishes on the Featured AI Solutions cards.

**Where it lives.** `src/components/Tali.astro` (included in `src/layouts/BaseLayout.astro`), `src/scripts/tali/`, `src/pages/tali/insights.json.ts`, `public/tali/`, `docs/tali.md`; decision 8 in `docs/project-history.md`, CLAUDE.md (imagery rule, out-of-scope list), `docs/references/README.md`.

## 2026-10-05 — Tali: understand first, then answer

**Status:** settled (Hemang)

**Decision.** Tali no longer treats every message as a knowledge-base query. Each message is first classified (conversation, general question, TLS question, action, business problem, prompt injection), then routed: small talk is answered locally and briefly; general ideas get a neutral definition with a pointer to the matching TLS solution; TLS facts still come only from `knowledge.ts`; described problems get one clarifying question before a recommendation. A general-AI provider seam exists but is off: nothing leaves the browser unless `PUBLIC_TALI_AI_ENDPOINT` is set, and it is never asked about TLS facts.

**Cost we are accepting.** Without a provider, general questions outside Tali's glossary get an honest "that's outside what I specialize in" rather than an answer. The engine chunk is now about 74 KB uncompressed, loaded only when the chat is used.

**Where it lives.** `src/scripts/tali/` (`understand.ts`, `language.ts`, `smalltalk.ts`, `general.ts`, `discovery.ts`, `provider.ts`, `engine.ts`, `ui.ts`), `src/components/Tali.astro`, `docs/tali.md`.

## 2026-10-06 — Technology Strategy full page

**Status:** interim (awaiting Hemang's review)

**Decision.** `/services/technology-strategy/` is now a full page (`src/pages/services/technology-strategy.astro`) built from Hemang's brief and fold references; it is excluded from the short `[solution].astro` template. Sections: dark hero (approved headline, blurb and CTAs; the reference photo with its roadmap panels, soft pulses on the path nodes; a four-item benefit strip), why it matters (an on-brand roadmap illustration that draws on scroll — `[data-draw]` in `src/scripts/scroll/product.ts`), how we help (four cards), our approach (a line that fills on scroll), business outcomes, a real case study, client logos + the reviews reel, a plan-your-next-step band, FAQ, related solutions carousel, Insights, final CTA. Tali has page-aware suggestions and now knows the page's capabilities and process.

**Content handling.**
- Real proof only: the "Six Account Tiers, One Source of Truth" case study with its own at-a-glance facts (6 tiers, 9 domains, 4 surfaces, 3 phases), the reviews sheet (ReviewReel), the client logos (ClientLogos), and three published Insights posts.
- Not used from the references: the sample statistics (40% / 30% / 2x and the "Our impact" strip), invented testimonials, vendor logos, the inline form ("within 24 hours"), the "Strategic technology today. Stronger business tomorrow." banner (tagline-style line), and the newsletter footer. The mountain/summit visuals are replaced (Tech Transpire visual world): the why-it-matters visual is a drawn roadmap; the next-step band uses the meeting-room photo.
- "No obligation consultation" and "Speak with our experts" became "A free 30-minute call" and "Speak with our team" (no commitments beyond the approved free call). The Insights heading says "technology decisions" because the posts are about decisions, not strategy as a service.
- FAQ answers use approved copy only (page blurb, the company values, the brief's process); "How long does the process take?" is left out (no approved timeline).
- To confirm (brief copy, not in the 2026-09-27 docs): "Technology-agnostic advice", "Support from strategy to execution", the four outcome lines and the four indicators.

**Where it lives.** `src/pages/services/technology-strategy.astro`, `src/pages/services/[solution].astro`, `src/scripts/scroll/product.ts`, `public/solutions/technology-strategy/`, `src/scripts/tali/{knowledge,prompts,engine,understand}.ts`, `docs/references/pages/services/technology-strategy/`.

## 2026-10-06 — Cyber Security full page

**Status:** interim (awaiting Hemang's review)

**Decision.** `/services/cyber-security/` is now a full page (`src/pages/services/cyber-security.astro`) built from Hemang's brief and fold references; it is excluded from the short `[solution].astro` template. Seven sections, each answering one question: hero (why care), why it matters (four outcomes around the business), our approach (people, process, technology: three circles that converge with the scroll), security at every layer (the signature: a pinned scene whose six-layer stack builds with the scroll and comes apart when scrolling back — `src/scripts/scroll/security.ts`), how we help (four stages on one continuous loop; the ring fills with the scroll through the existing `[data-progress]` hook), FAQ, final CTA. The FAQ accordion is now a shared component (`src/components/FaqList.astro`), also used by Technology Strategy (unchanged look).

**Choices against the brief or references, and why.**
- No raster imagery. The references' hero (an analyst at security-operations monitors over a city at night) and card photos (SOC monitors, a hand holding a shield) are cyber/SOC imagery, which v2.3 §13 rules out; the brand guide wins on imagery. Every visual is v2.3's approved isometric system art, drawn in code: the hero puts "your data / systems / people / operations" inside one perimeter around the TLS platform; the layer stack carries the red/blue edge light.
- The brief's "How we help", "From risk to resilience" and "Security doesn't stop at go-live" sections tell the same four-to-five-stage story; they are one section here (the four stages on a loop, with "Security doesn't stop at go-live" at its center).
- No case study, testimonials, client logos or Insights: none is about cyber security, and the brief says not to force proof. The reference's "Talk to our cyber security experts" became "Talk to our team".

**Content handling.** No Cyber Security source doc exists (`docs/sources.md` §5; the Service Clarity Framework questionnaire is still unanswered). The headline is the approved one (2026-09-29); everything else is the brief's and the references' own lines, plus connective copy. FAQ answers restate the page's lines and the approved positioning ("growing small and mid-sized businesses"); the reference's "What industries do you work with?" is left out (no source).

**To confirm before this is final** (capability claims, brief/reference copy only):
- the four stages, especially "Monitor & Detect — detect threats early and respond before they impact your business" and "ongoing support, training and continuous improvement" (v2.3 says TLS is not "a cyber/SOC firm"; monitoring and response read close to one);
- the six layers, especially "Threat Detection & Response" and "Compliance & Governance" ("Align with industry standards and regulatory needs");
- the four hero benefits ("Risk-based approach", "Practical solutions", "People, process and technology", "Ongoing support") and the four outcomes.

**Tali.** Knows the page's stages, approach and layers; page starters and short bubble chips; "can you stop all attacks?"-style questions get an honest no-guarantee answer; certification and compliance questions still never assert a standard.

**Where it lives.** `src/pages/services/cyber-security.astro`, `src/components/FaqList.astro`, `src/scripts/scroll/{security,index}.ts`, `src/pages/services/[solution].astro`, `src/scripts/tali/{knowledge,prompts,engine,understand}.ts`, `docs/references/pages/services/cyber-security/`.

## 2026-10-14 — About: two more advisors, tighter spacing; real social logos

**Status:** settled (Hemang)

**Decision.**
- Advisors gains Ketul Thakker (Advisor — Marketing Strategy & Campaigns) and Dharmendra Mistry (Former Advisor — Healthcare Operations & Solutions), current advisors first. Copy and photos: `docs/sources.md` §4. A team card's LinkedIn link is now optional (`linkedin?` in `src/data/team.ts`).
- LinkedIn and Facebook icons use the companies' own logos in their brand colors (LinkedIn #0A66C2, Facebook #0866FF): on the team cards and in the footer (`TeamCard.astro`, `FooterSocials.astro`). Hovering keeps the brand color (links otherwise turn red site-wide).
- Text-only page heroes (`.page-hero`: About, Insights, legal pages) have the same 64px above the title as between the buttons and the next heading (was 96px above, 160px below).
- The About page's sections use 64px padding (48px on phones) instead of the site-wide 96px (64px): 128px between sections instead of 192px.

## 2026-10-14 — Responsive pass across every page and device; Why TLS cards lose their arrows

**Status:** settled (Hemang)

**Decision.** All 34 pages checked at 11 sizes (360–1920, phones, iPads, desktops): no sideways scroll, no broken images, no console errors. Fixes:
- The header's compact menu now runs up to 1120px (was 960px): from 961 to 1120 the desktop header wrapped ("About Us", "Contact Us", the lockup and the CTA). Search and menu sit at the right edge. `Header.astro` (CSS and the script's matchMedia).
- Meeting Intelligence and AI Visibility Growth Team heroes stack (copy, then image) up to 1100px (was 960px): at 1024 the headline ran over the image.
- Sections whose motion starts off-screen clip horizontally (`overflow-x: clip`): Global Delivery (the map's scroll zoom widened About on phones and tablets) and Meeting Intelligence's continuity section (at 1024).
- The email address may wrap after "@" in the footer (768–900px) and on Contact.
- Workflow Automation's Tali bubble chip "Can automation work with my existing tools?" became "Automation with my tools?" (it ran off a 360px screen; the full question is a chat starter).
- Home › Why TLS: the value cards' arrows are removed. The cards are statements, not links.

## 2026-10-15 — About: Saurabh Kumar joins Advisors; bios clamp to five lines with "See more"

**Status:** settled (Hemang)

**Decision.**
- Advisors gains Saurabh Kumar (Technical Advisor — AI Strategy & Deep Tech), after Ketul Thakker and before the former advisor. His bio is three paragraphs; `bio` in `src/data/team.ts` may now be a list of paragraphs.
- Every team card shows the same five lines of bio, fading out, with a "See more" / "See less" toggle (`TeamCard.astro`: a button with `aria-expanded` and `aria-controls`). Bios that fit in five lines get no button. The clamp is applied by the script only when a bio overflows, so without JS every bio reads in full.

## 2026-10-15 — Data & Analytics full page

**Status:** interim (awaiting Hemang's review)

**Decision.** `/services/data-analytics/` is now a full page (`src/pages/services/data-analytics.astro`) built from Hemang's brief "TLS Website: Data & Analytics" (`docs/references/pages/services/data-analytics/`, with the six fold references); it is excluded from the short `[solution].astro` template. Eleven sections in the brief's order: hero, six capabilities, business intelligence, modern data foundation, analytics strategy, the 95% principle, trusted data, analytics enablement, fractional analytics leadership, industries, final CTA. Copy is the brief's, verbatim.

**Motion.** The signature is the data foundation, a flow diagram that assembles as the visitor scrolls past it (no pinned hold; Hemang found the 300vh hold too long, 2026-10-15): the five sources start scattered and tilted and snap into a column, their lines draw into Ingest & Transform, the lakehouse stacks layer by layer, the semantic layer lights, and the lines fan out to Dashboards, Reports and AI; scrolling back takes it apart. Data dots then flow along every line, red on the problem side to blue on the built side (v2.3 §13), paused off screen (`src/scripts/scroll/pipeline.ts`, one scrubbed timeline; SVG animateMotion). Tablets and phones get the vertical list, which builds the same way and is the diagram's text for assistive tech. The capabilities fold is a bento (Strategy and Engineering lead; BI, Governance and Enablement follow; Fractional Leadership closes as a dark feature card) where each card illustrates its capability in a small animated SVG (strategy's target, engineering's scattered-to-ordered flow, BI's rising bars, governance's checked lineage, enablement's skill rings, leadership's moving roadmap), played while on screen (`[data-live-art]`) under a cursor light (`[data-glow-grid]`, product.ts); on phones the cards are plain (Hemang: keep mobile simple). The Business Intelligence fold is a guided tour (`data-bi-tour`, `src/scripts/dashboard.ts`): the laptop's screen swings open as it scrolls in (`[data-lid]`, product.ts), then each benefit shows itself on the dashboard in turn — Executive Scorecards lights the KPI tiles, Operational Dashboards the region chart and key insights, Self-Service Analytics sweeps a crosshair across the trend, Secure Access shows row-level security ("Viewing as · North region", other regions locked, the segment card restricted) — with a callout and the matching tech lit in the strip. It auto-advances while on screen (the active step's progress bar is the timer; it pauses on hover and off screen) until the visitor picks a step; reduced motion: no auto-play. On tablets and phones the steps are a 2 × 2 grid above the dashboard with the active step's line as a caption. The hero dashboard is live (`src/scripts/dashboard.ts`): it draws in, a light runs along the revenue line, the range switch redraws every chart, the trend chart has a crosshair and tooltip. Strategy steps light in sequence and the BI dashboard draws itself. With reduced motion every visual is complete and static.

**Content handling.**
- The brief says the capability set, technologies, the 95% principle and the industries come from the delivery partner's (PilgrimIQ) published site. The page presents the capabilities as what TLS delivers, without naming the partner.
- No mock figures: the dashboards (`src/components/DashboardMock.astro`, used in the hero and the BI laptop) carry no numbers — tiles show trends and status — and are labeled "Illustrative dashboard · sample data" ($24.8M, +12.4%, 94%, 87% stay unpublished, `docs/sources.md` §5).
- Fold 10's eyebrow is "Across Industries", not the brief's "Real-World Experience": the brief says the four industries are the partner's experience, and `docs/sources.md` §5 rules out publishing that as a TLS claim. The headline and the four industry lines are the brief's.
- Microsoft Fabric, Azure Data Factory and Azure Databricks appear as text ("Built on modern platforms such as"), with no logos and no partnership implied.
- The 95% principle is the brief's stated philosophy (adopted knowingly from the partner); it is not presented as a result or a statistic.
- CTAs: "Explore Capabilities" (in-page), "Talk to an Expert", "Find Your 95%", "Start a Conversation" (all to `/contact/`), "Email Us". These are the brief's; v2.3 §09 allows a conversation CTA when the page invites one.
- Imagery: the hero reuses the solution-hero meeting-room photo; the leadership portrait is cropped from the strategy reference, clear of its mock figures (`public/solutions/data-analytics/leader.webp`). Everything else is drawn in code.

**To confirm.** The Fold 10 eyebrow; that the partner-sourced capability set may be published as TLS's; the strategy fold's sample decision ("Where should we focus next quarter?") and the enablement chips ("Modeling" between Fundamentals and Advanced DAX) are illustrative UI text, not claims.

**Tali.** Knows the six capabilities, the decision-first approach and governed access; answers "does my data need to be perfect?" with the page's 95% principle; page starters and short bubble chips. Partnership and industry-experience questions get an honest "no confirmed answer".

**Where it lives.** `src/pages/services/data-analytics.astro`, `src/components/DashboardMock.astro`, `src/scripts/scroll/{pipeline,index}.ts`, `src/pages/services/[solution].astro`, `src/scripts/tali/{knowledge,prompts,engine,understand}.ts`, `public/solutions/data-analytics/`, `docs/references/pages/services/data-analytics/`.

## 2026-10-28 — Technology Strategy becomes Executive Technology Strategy, led by advisor Dr. Wally Potts

**Status:** draft, built locally only — not to be pushed until Hemang's go-ahead after Dr. Potts's review.

**Claims exception (approver: Hemang Dwivedi, 2026-10-28).** Dr. Wally Potts's long resume ("Wally Potts Resume (19).pdf", role-level bullets only) is an approved source **for `/services/technology-strategy/` and its Q&A page only**. Every figure from it is credited to Dr. Potts and to the role, employer and years it comes from, and is never presented as a TLS result. The six-metric rule (v2.3 §15) still applies everywhere else on the site. The career-highlights bullets that blend roles are not used; each figure follows the role history (the 9,000+ applications, 63%, $7.5M+ and $2.7M are HP Inc., 2014–2016).

**Decision.** Hero leads with two pillars, Expedited Exits and AI Enablement, and the line "Executive experience in small, medium and Fortune 50 companies"; Strategic Transitions & Acquisition Readiness is a secondary tile in Key Areas. New sections: The Challenge with three "Where engagements start" cards, Advisory Value (pillars plus four proof tiles), Realized results (13 tiles), the advisor profile card, Key Areas of Advisory Support, Industries We Support. How We Help and Our Approach are merged (anchor `#approach`). Business Outcomes has five items. The case study, client logos and reviews, Related Solutions, Insights and the final CTA are unchanged. JSON-LD: WebPage, Person (resume-supported fields only) and FAQPage (seven questions). An unlisted Q&A page, `/services/technology-strategy/advisory-qa/` (ten answers, third person), is in the sitemap and linked from nowhere.

**Hero visual (revised 2026-10-28, Hemang: "boring").** The "5 Years → 2 Years" bars became an exit race drawn in SVG: on one five-year grid, the advised path draws in and climbs through three milestones (Roadmap, Priorities, Alignment — hover shows each Expedited Exits bullet) to Exit-ready at the end of Year 2, which bursts; a line to the "Original plan" finish at Year 5 marks "three years ahead of plan"; two runners then keep racing in 9 s laps (the fast one arrives at 40% of the lap); the big "2 Years" counts down from 5. Labels are HTML on the drawing so they stay readable at 360 px. Reduced motion: the finished picture, still. The caption keeps the credit to Dr. Potts's Veterans Engineering role.

**Scroll-built diagrams (2026-10-28, Hemang: "add the scroll animations across this page… cool SVG").** A new scroll hook, `[data-scrub]` (`src/scripts/scroll/scrub.ts`), ties each diagram to the scroll: it builds as you scroll down and comes apart going back up, eased so it glides. Same day, Hemang: "full view when the viewer comes to that section", and then "the scrolling animation is cool", so keep the scrubbing. Each diagram's window now runs from the moment it peeks into view to the moment it is wholly on screen, so it is complete as soon as you can see all of it. Pillar 1 ("make this transformation slow… motion graphics") is a timed sequence instead (`[data-sequence]`, `src/scripts/scroll/sequence.ts`). Once the strip is fully on screen it plays at its own pace over about 5 s: the five-year plan, a light sweeping it, Years 5, 4 and 3 folding away one by one while a counter rolls 5 → 2 "-year plan", the two kept years lighting up, then "Exit-ready". Scrolling back above it resets it, so it plays again. Every diagram restates copy already on the page; none adds a claim.

- **Challenge:** a decision fork: six possible paths, five crossed out, one aligned with your goals.
- **Where engagements start:**
  - the cure-notice document's red mark turns into a check;
  - the customer trend dips, then recovers;
  - the sale checklist ticks.
- **Pillar 1:** Years 1–5 collapse to two, ending in "Exit-ready".
- **Pillar 2:** four noisy signals converge through an AIOps node into one clean line.
- **Advisory value:** the four proof tiles count up. `metric.ts` now handles thousands separators ("9,000+").
- **Key Areas:** a hub of the six areas around "Technology strategy". Hovering a tile lights its node. The hub is hidden at 1024 px and below.- **Approach:** a numbered track draws across the four steps (hidden at 1100 px and below).
- **Outcomes:** a rising curve behind cards that step up (desktop only).
- **Section rail:** a section rail in the left gutter from 1380 px up. The current section's name shows from 1600 px; below that, it shows on hover or focus.

Phones get the fork, the card art and pillars in their simple forms; the hub, approach track and outcome curve are desktop-only. Reduced motion or no JS: every diagram is complete and still. The shared logo reel moved into `Marquee.astro` unchanged (0 differing pixels at 360 and 1280).

**About: Dr. Wally Potts joins Advisors, first (Hemang, 2026-10-29).** This settles the open item on listing him on About. The card reuses `src/data/advisor.ts`. Same day: Dharmendra Mistry's title drops "Former" (Hemang).

**Key Areas, all six equal (Hemang, 2026-10-29).** The Strategic Transitions & Acquisition Readiness tile was secondary (dashed outline, no fill, dashed hub node). It read as blank, so it is now a normal card like the other five.

**Removed the same day (Hemang, 2026-10-28).**

- The hero's two pillar cards (Expedited Exits, AI Enablement): Advisory Value covers both.
- The advisor's career timeline.
- The clients and reviews section (logo strip and review reel).
- The FAQ section, with the FAQPage block in the JSON-LD (it must match visible content), and its rail dot.

Tali answers those questions instead. `knowledge.ts` gains an **Executive Advisory** entry (Dr. Potts, the two areas of focus, how the work is shared, who it suits; kept out of Tali's solutions list, like the two products), and Technology Strategy gains its audience. Two routing fixes in `understand.ts`: "prepare for an exit or sale" no longer reads as "what should I prepare for the call", and "private equity" no longer reads as a data-privacy question. These Tali lines are draft with the page and ship with it. The unlisted Q&A page keeps its own FAQPage.

**Shared marquee.** `src/components/Marquee.astro` is extracted from the client logo rail; `ClientLogos` now uses it and is pixel-identical (0 differing pixels at 360 and 1280 px, with motion and with reduced motion; same 96 s loop, same pause on hover/focus over the whole rail). The results reel uses it with a visible Pause / Play button and a focusable strip.

**Choices made from the brief's rules.**
- Hero buttons: "Discuss Your Project" only. "Explore Our Approach" is not in the v2.3 §09 CTA list and no approved label fits an in-page anchor, so the secondary button is left out (open item).
- AI Enablement shows no ticket-deflection figure (none in the resume); it rests on the TISTA AIOps transformation and the IEEE 2024 publication.
- Industries: Private Equity & Portfolio Companies, Enterprise & Corporate, and Federal & Healthcare are tagged "Advisor experience" (their only evidence is Dr. Potts's resume); Growing Small & Mid-Sized Businesses is TLS's own focus.
- Employer names appear in the result captions for Dr. Potts's review (open item).
- The headshot is cropped from the approved advisor card (Wally, 2026-10-26), `public/team/wally-potts.webp`. Dr. Potts is not added to the About page's Advisors (permission is an open item).
- The Drive folder with the v2 mockups could not be opened from this session; the layout follows the brief, Hemang's 2026-10-28 answers (including the Key Areas lines) and the local advisor card.

**Open items (Wally and Mack).** Ticket-deflection figures; company size for the exit line; whether any CEO role exists; employer names in captions; permission to list Dr. Potts as an advisor (here and on About); permission to use the bio card's testimonials; an approved CTA label for the hero's secondary in-page button.

**Where it lives.** `src/pages/services/technology-strategy.astro`, `src/pages/services/technology-strategy/advisory-qa.astro`, `src/data/advisor.ts`, `src/components/Marquee.astro`, `src/components/ClientLogos.astro`, `public/team/wally-potts.webp`, `docs/references/pages/services/technology-strategy/advisor-v2/`.

## 2026-11-02 — Cyber Security: Mack's final changes

**Source.** Mack Akhani on Telegram, 2026-11-02 (worked out with Sai). His screenshots are saved in `docs/references/pages/services/cyber-security/mack-2026-11-02/`, one file per note. The chat export itself is not in the repo: it contains a meeting passcode.

**Changes.**

- **Hero.** The headline is now "Protect what matters most." The lede is "Stay ahead of cyber threats. Protect your people, secure your data, and keep your business running."
- **Hero picture.** The design and its labels are unchanged (Hemang: "change only text"), but it now arrives one thing at a time in Mack's order: your people, your data, your systems, your operations. Then TLS lights the platform, the shield lands, protection flows out to each, and an emotional line appears: "You built it. We help you protect it." It is ordinary hero copy, never styled as the tagline. With reduced motion, the picture is shown complete. Same day (Hemang): the build-up **loops** while the hero is on screen (`data-sequence-loop` in `sequence.ts`: about 9 s a cycle, paused when scrolled away). The **shield now lies flat on the base**, stuck to it (turned 45° in the deck's plane so its check still reads as a check), and a **3D TLS logo** takes its place above it: the mark stacked twelve deep into an extruded edge, turning slowly. It lands at stage 6, after the shield lights the base at stage 5.
- **CTAs.** "Discuss Your Project" becomes **"Discuss Your Security Needs"** throughout the page (`cta.security` in `site.ts`). This departs from v2.3 §09's primary CTA, on the CEO's instruction. The FAQ box keeps one CTA only: **"Get in Touch with Our Security Advisor"** (`cta.securityAdvisor`). The header button stays "Discuss Your Project".
- **New "The Real Risk" section** after the hero, from Mack's mock-up copy: six risk cards and one CTA. The mock-up's photo of a stressed executive is not used. Instead, an isometric laptop raising an alarm is drawn in code, in keeping with this page's visual rule. On phones it is hidden.
- **Methodology.** The four-stage circle stays, with Mack's new stages: Understand Your Needs; Identify the Right Solutions; Implement & Integrate; Secure, Monitor, Detect, Support & Improve. The circle reads "Security that evolves with your business." "Proven" from his mock-up is left out, since it is unsupported.
- **Removed.** The "Security is not just technology" section (People / Process / Technology circles).
- **Unchanged.** The layers, "Why cyber security matters" and the final band, apart from the CTA label. The first FAQ answer now names the new stages.
- **Tali.** Its Cyber Security answers mirror the new copy and stages.

**To confirm with Mack.** The emotional line, and that the new CTA labels should stay page-only.

## 2026-11-11 — Technical & SEO fix brief (Phases 1–2)

**Source.** Hemang's "TLS Website — Technical & SEO Fix Brief" (evidence 2026-11-10). Branch `fix/seo-technical-brief`, one commit per task.

**Decisions taken with Hemang (2026-11-11).**
- **Wordmark stays Execution Red `#D94040`.** The brief asked for "Coral Red `#E84040`", which is not in v2.3 (its four colors match the retired v2.2 palette). Hemang: keep the color, don't change the site's appearance. Lighthouse's 4.4:1 flag on the header wordmark therefore stays. WCAG 1.4.3 exempts logotypes.
- **Meeting Intelligence and AI Visibility Growth Team**: footer Solutions column (under AI & Automation) and a "Featured AI Solutions" line on `/services/`. Still not in the header menus.
- **Contact form untouched.** T1.1 (GA4) and T1.3 (form hardening) are blocked on inputs I1/I4, and "never show success on error" conflicts with the fire-and-forget contract. That needs its own decision when they unblock.

**Choices made from the brief's rules.**
- **Booking link (T1.5)**: a "Prefer to talk it through? Book a free 30-minute call." line under the CTA buttons was added, then removed the same day at Hemang's request. Only the mobile menu row "Book a free 30-minute call" remains.
- **No `offers` in the AI product pages' Service JSON-LD (T2.4).** Neither page shows a price itself (prices appear only on AI & Automation), and the AI Visibility page is to carry no pricing until approved.
- **Advisory Q&A now linked** from Dr. Potts's cards on Technology Strategy and About (T2.5), in its own commit. Until now it was deliberately unlinked pending Dr. Potts's approval; drop commit `fix(seo): T2.5 link the advisory Q&A` if that still stands.
- **The Q&A's existing `FAQPage` JSON-LD is kept.** The brief forbids adding FAQPage; this one predates it and serves AI search. Open item.
- **Home hero photo keeps its fade-in.** Removing it showed no LCP gain locally. The article cover's fade was removed (it still rises): LCP 2.7 → 2.4 s.
- **Solution hero `sizes`** reflects its real crop (2:1 photo, `object-fit: cover`, 400 px band on phones), so phones fetch the 1600w variant (67 KB, was 160 KB) rather than a visibly soft 768w.
- **`build.inlineStylesheets: 'always'`** was measured and rejected: no LCP gain, higher TBT.

**New pieces.** `scripts/responsive-images.mjs` regenerates image variants and `src/data/image-variants.json`. Run it after replacing a hero or adding an Insights cover. `src/data/images.ts` holds `srcset`/`sizes`; `BaseLayout` takes `preloadImage`, `serviceName` and `breadcrumbs`.

**Blocked (inputs from the brief §3).** T1.1 (I1 GA4 ID), T1.3 (I4 form routing), T1.4 (I2 phone, I3 address/legal line), T2.1 (I5 Cloudflare).

## 2026-11-13: Booking link moves to Zoho Bookings

- **Decision (Hemang):** every "Book a call" link now opens Mack's Zoho Bookings page, `https://techtranspire.zohobookings.com/#/4733816000000230048`. It replaces the Google Calendar link (`calendar.app.google/4V1G48o4zR2NRFSA9`).
- **Where it's used:** the Contact page's "Book a call" button, the mobile menu's "Book a free 30-minute call" row, the Technology Strategy "Book a Free 30-Minute Call" buttons, and Tali's booking link. Everything reads `site.booking`; Tali's copy, which used to hard-code the URL, now imports it.
- **30-minute limit:** a website link can't set a meeting's length. The length lives on the Zoho Bookings service, so that service must be set to 30 minutes for the "30-minute call" labels to stay true.
- **Note:** the URL is on a `techtranspire` subdomain. It's a link only, with no Tech Transpire logo, color or email on the site. Changing it would need a TLS-branded Zoho Bookings page.

## 2026-11-17: Foresight Food review and logo

- **Added (Hemang):** Brandon Jahner's review (Food Product Development Consultant, Foresight Food) joins the "What our clients say" reel on Home, verbatim from his email to Hemang and Mack. Foresight Food's logo joins the client logo strip (thirteen logos) and Tali's client list.
- **No stars on this card.** The email gives no rating, and a rating can't be invented, so `stars` is now optional and a card without one shows no star row. Add `stars: 5` to his entry in `src/data/testimonials.ts` if he confirms a rating.
- **Date** is 2026-11-17, the day the review was received. The card doesn't show it.
- **Logo:** `public/clients/foresight-food.webp`, from the 180×139 JPEG in his email signature, with the white background keyed out. A larger or vector original would look sharper; swap it in if one arrives.
- **The review names Mack and Hemang.** It's published verbatim, as with the other reviews that name Hemang.

## 2026-11-18: Article summary and section list

- **Added (Hemang):** every Insights article now has a left column beside the text.
  - **"The 30-Second Read"**: three numbered takeaways (`takeaways` in each post's front matter, editable in the CMS). All 14 were written from each post's own text. They add no new claim, number or client.
  - **"In This Article"**: the post's sections (its `##` headings and titled card, step and stat blocks), each a jump link. It stays in view while reading and marks the current section. A click glides to the section below the sticky header, or jumps there with reduced motion. Script: `src/scripts/scroll/article.ts`, which runs for everyone.
- **Phones and tablets (≤1024px):** the summary sits above the article and the section list folds into a tap-to-open panel.
- **Alignment:** the title and cover now share the columns' left edge (1120px; 760px on tablets), so the cover is a little wider on desktop. `ARTICLE_COVER_SIZES` was updated to match.
- **Heading ids** come from `src/data/article-outline.ts`, which also renders the posts' Markdown (HTML in a template string trips the `.astro` compiler).

## 2026-11-18: Insights thumbnails

- **Added (Hemang):** each post has its own designed thumbnail (`thumbnail`, 900×600 WebP in `public/insights/thumbs/`). Hemang shared them in the Drive folder "Website Blog Images" (`1oooo05Rkt7OouLgHLq_cuShJocHpzmd5`); they were imported once, with no Drive hotlinks.
- **Where they show:** Insights cards (the Insights and category pages, and related posts), the footer's Latest Insights, and Technology Strategy's "Ideas and perspectives" list. Those frames are now 3:2, the thumbnails' shape, so nothing in the designs is cropped.
- **Unchanged:** article banners and link previews still use `cover`. Hemang is sending separate banners for inside the articles. Technology Strategy's large case-study visual counts as a banner and keeps its cover too.
- **Text inside two thumbnails goes beyond its post (to confirm):** Six Account Tiers says "delivered on schedule", which the case study doesn't say. Peer-to-Peer shows "<100ms input latency on a local network" without the post's "in prototype testing".

## 2026-11-18: Contact form spam protection

- **Why:** spam reached success@trueleansolutions.com through the contact form. The honeypot only ran in the browser and was never sent, but bots POST straight to the public Apps Script URL and never load the page.
- **Frontend (`ContactForm.astro`):** a hidden `form_ts` field (set to `Date.now()` on page load) and the existing `website` honeypot are now sent with every submission. Nothing else changed: field names, validation, styling, the success and error panels, and fire-and-forget sending are as before.
- **Honeypot name kept as `website`.** The suggested `company_website` would match Chrome's "company" autofill and could silently discard real leads.
- **Clock-safe timing.** The 3-second rule compares `form_ts` with `submitted`, both from the visitor's clock. Only the 7-day maximum age uses the server's clock, with leeway.
- **Backend (Apps Script, outside this repo):** rejects silently (same success response, no email) and logs each rejection. For the first two weeks it logs every rejected submission in full to a "Rejected" sheet tab for a false-positive audit; a constant switches it to one-line logging.
- **Rollout:** frontend first (the old script ignores the extra fields), then the script via Manage deployments → Edit → New version, keeping the same URL.

## 2026-11-18: Article banners

- **Added (Hemang):** each post's `cover` is now its designed banner from the Drive folder "Title Images" (`1ZJ_CyDeE4YGOC9JcmNg2QJG8ZYRW7okv`), imported once. They are 1800×1200 isometric illustrations, in line with v2.3 §13 (no robots or brains). The files replace the old covers at the same paths, so posts keep their `cover` values. The smaller copies (480–1600 px) were regenerated.
- **Shown whole:** the article cover frame is now 3:2, the banners' shape (it was 16:9, which would crop icons at the top and bottom). Every `coverAlt` was rewritten to describe its new banner.
- **Banners also appear in** link previews (Open Graph) and Technology Strategy's case-study visual (Six Account Tiers). Cards keep the separate thumbnails.

## 2026-11-18: Service portfolio expansion (Managed IT, Cloud & Infrastructure, Cybersecurity & Compliance)

**Brief (Hemang):** add Managed IT Services and Cloud & Infrastructure, enhance Cyber Security into Cybersecurity & Compliance, and rethink the Solutions overview as one portfolio. Delivered with strategic delivery partners under the TLS brand. **The partners are never named on the site.**

**What shipped (branch `feat/managed-it-cloud-infra`, draft copy pending approval):**
- **/services/managed-it/** and **/services/cloud-infrastructure/** are full pages, excluded from `[solution].astro`. Each has its own code-drawn hero with motion (`sequence.ts`), plus challenges, grouped capabilities, how it works, outcomes, engagement models, connected services and a conversation CTA. Breadcrumbs, Service JSON-LD and the sitemap come automatically from `solutions`.
  - The Managed IT hero is an operations map: an issue is detected, routed to support, resolved, and monitoring continues.
  - The Cloud & Infrastructure hero builds the foundation in layers, then migrates a workload and makes a continuity copy.
  - Both use status words only, with no times, numbers or metrics, so neither reads as live data.
- **Cyber Security → Cybersecurity & Compliance** (label and meta title; the URL is unchanged). Two sections were added before the FAQ: Compliance & Governance, with an explicit "support, not certification" note, and Works Together With. Mack's 2026-11-02 sections are unchanged.
- **/services/ portfolio:** the ten solutions are grouped on a five-stage lifecycle rail (Plan → Build → Connect → Run → Protect; `src/data/portfolio.ts`).
  - Cards show each solution's one-line summary. The longer Services Overview blurbs are no longer shown on this page; each page carries its own story.
  - A "Start from what's in your way" finder highlights the solutions that answer a problem. Every card stays visible and linked, and it's a page-only script.
  - The rail draws through the stages on scroll (`story.ts` › `initPortfolio`).
- **Header menu, footer and Tali** list all ten solutions. Tali got entries for both new services and compliance aliases.
- **Shared components** in `src/components/service/`: CapabilityGroups, EngagementModels, OutcomeList and ConnectedServices. **New icons:** headset, infrastructure, compliance, monitor, laptop, phone and building.
- **Liquid glass:** the `.glass-panel` utility in `motion.css` (light and `--dark`) is used for the heroes' floating status panels. It follows the liquid-glass skill's CSS treatment (blur, saturation, inner edge, cursor-following sheen). The skill's WebGL engine only refracts images and canvases, and these panels float over live SVG and text, so the engine was not added (no new dependency).

**Capabilities published:** only those the partners advertise.
- **Managed IT:** help desk, onboarding and offboarding, device management, monitoring and maintenance, incident management, Microsoft 365, application support (also evidenced by Dwibros' review), backup and DR, asset management and procurement, documentation, co-managed IT.
- **Cloud & Infrastructure:** cloud migration and management (AWS, Azure, Google Cloud), hybrid and private cloud, virtualization and VDI, network design and implementation, network refresh, internet connectivity planning, servers, structured cabling, office and data-center relocation, colocation, VoIP and Teams phones, cloud backup, business continuity planning.

**To confirm before merging (business commitments):**
- HIPAA compliance support and CMMC readiness support (one partner advertises both).
- Security awareness for your team (already in Mack's FAQ copy).
- The three engagement models on each page (fully managed, co-managed, project-based; implementation, migration, ongoing management).
- Platform names on the Cloud page (AWS, Azure, Google Cloud).
- That partner-delivered work may be described as "we".

**Left out (unconfirmed or ruled out by the brief):**
- site reliability engineering (SRE);
- website support and maintenance as a named service;
- patch management as a named service;
- high-availability architecture;
- LAN, WAN and Wi-Fi as separate offerings;
- any 24/7, response-time, uptime or SLA statement (one partner advertises 24/7 monitoring and support);
- any location or industry claim.

## 2026-11-18: Premium illustrations on the new service pages

- **Asked (Hemang):** "more creative SVG", to look as premium as Data & Analytics.
- **Illustrated capability cards.** `ServiceArt.astro` has ten small code-drawn illustrations, one per capability group:
  - Managed IT: ticket queue, health trace, backup sync;
  - Cloud: migration, network, workplace cabling, calls;
  - Compliance: risk radar, gap checklist, policy seal.
  `CapabilityGroups` shows them on a tinted, dotted plate (the `art` field). On card hover each does one small thing; reduced motion keeps them still.
- **`ProcessRail.astro`** replaces the step grids on both new pages: numbered nodes on a red-to-blue line that draws with the scroll, with each step lighting as it is reached (`scrub.ts`). On phones it becomes a vertical rail.
- **`FlowMap.astro`** is a dark signature section on each new page:
  - Managed IT: "Every issue has a path to resolution."
  - Cloud: "Turn what you have into one foundation."
  Sources → stages → outcomes, joined by curved connectors that assemble with the scroll, then a slow pulse runs along them. On phones it becomes stacked lists, which are also the screen-reader version everywhere.
- **Managed IT's outcomes** moved from the dark band to a light section, so the page keeps one dark signature band below the hero.
- **Copy** is illustration labels and flow lines only: status words and generic examples, with no numbers or new claims.

## 2026-11-18: Em dashes removed from the site

- **Asked (Hemang):** remove em dashes from all over the website.
- **Done:** all 384 em dashes in visitor-facing text were replaced (page copy, the 14 posts, titles and meta descriptions, alt text, Tali's replies, the RSS and CMS admin titles). Each became the punctuation the sentence called for: a comma, a colon after a label, a full stop before a new clause, or parentheses around an aside that holds a list.
- **Team roles** now use the site's " · " separator ("Advisor · Growth & Strategy"). Tali's team list is "Name, Role", and its parser splits on that.
- **Not touched:** testimonials (verbatim; they had none) and code comments.
- **Post YAML:** values that gained a colon are now quoted, so they still parse.
- **Rule added** to CLAUDE.md so new copy stays free of them.

## 2026-11-18: Cinematic redesign of Managed IT and Cloud & Infrastructure

- **Asked (Hemang):** the two new pages felt static next to the rest of the site; make them premium with SVG, scroll effects and background effects.
- **Hero (`ServiceHero.astro`, both pages, dark):** an animated backdrop (`Atmosphere.astro`: a perspective floor gliding toward the viewer, slow aurora fields in brand red and blue, stars, light lines) behind a code-drawn isometric scene. On scroll the copy eases away and the scene lifts (`--p` from `scrub.ts`).
  - Managed IT: `OpsScene.astro`, an operations floor with six systems around a support hub; the issue → support → resolved cycle loops (`sequence.ts`).
  - Cloud & Infrastructure: `StackScene.astro`, three floating layers (workplace, network, cloud) that arrive in order, a workload that rises into the cloud, a continuity copy; the layers spread apart on scroll.
- **`ScrollBand.astro`:** two rows of the capability words gliding in opposite directions with the scroll, under each hero.
- **"How it works" is a scroll story (`Journey.astro`, `JourneyScene.astro`, `scroll/journey.ts`):** on desktop the steps scroll past while an isometric scene stays pinned and changes with the step in view. Tablets, phones and reduced motion get the finished scene and a plain list. `ProcessRail.astro` was removed (replaced).
- **Shared isometric helpers** moved to `src/components/service/iso.ts`.
- **No new copy claims:** scene labels are status words and the page's existing capability names. No dependency was added.

## 2026-11-18: "Don't Carry That Problem Into 2027" perspective and field guide

- **Added (Hemang):** the year-end campaign's long-form guide as a Perspectives post, `dont-carry-that-problem-into-2027` (source: Drive file `1ix2gAzOFRTWJRqRuc93QZp38y_B-LnB3`, in the campaign folder `1UQ63sjAYtzabJ4SSxhYrxD1M3unNMQPo`). Dated 2026-11-16, the campaign launch day its week-by-week plan starts from.
- **Copy** is the document's, with these changes only: US spelling (center, labor, fulfillment, organizations, inquiries); links to this site made relative; the document's own "In this guide" list and "Key takeaways" box left out of the body because the page shows them as "In This Article" and "The 30-Second Read" (the five takeaways are used verbatim).
- **TLS figures** in it (73%, about $3 million a year, 20+ hours, 15 hours a week, 3 days to 4 hours, the stock-tracking fix) all match copy already published and verified. **Third-party statistics** (Asana, Standish, CB Insights, Goldman Sachs, Thryv, U.S. Census Bureau, Verizon, MuleSoft) are the document's, linked to its sources, and were not independently checked.
- **Images:** the campaign's "Blog hero image" (1920×1080) is the article banner; the card thumbnail is the same image padded to 3:2. The article cover frame now takes each image's own shape (`dimsFor`), so 16:9 and 3:2 covers both show whole.
- **Field Guide PDF** (18 pages) is in `public/resources/` and offered by a new `download` content block (`blocks/Download.astro`, also in the CMS). It is a direct, ungated download: no email capture exists on the site (newsletter capture was dropped from v1).
- **Rich text** gained table and checklist styles. `scripts/responsive-images.mjs` now recognizes only its own width suffixes, so a slug ending in a number ("…-into-2027") still gets variants.

## 2026-11-19: Capability band redesigned (Managed IT, Cloud & Infrastructure)

- **Reported (Hemang):** the scrolling band under the two heroes looked broken. Its second row was outlined type, and the font's overlapping letter contours showed inside the outlines.
- **Now:** two rows of solid glass chips, each with the capability's icon, gliding in opposite directions with the scroll and fading at the edges (`ScrollBand.astro`, `items` with `label` and `icon`). The capabilities listed are unchanged.

## 2026-11-18: FAQ accordion for Insights posts

- **Asked (Hemang):** the FAQ section of the 2027 post should be a list of questions that open to show their answers, with a well-designed reveal.
- **New `faq` content block** (`blocks/FaqBlock.astro`; in the schema and the CMS as "FAQ (questions that open)"). Each question is a card; one is open at a time and all start closed.
- **Reveal:** the card's height eases open, a red-to-blue rail draws down its side, the number badge turns ink, the plus turns into a red minus, and the answer rises in out of a soft blur. Reduced motion gets the plain toggle.
- **Built on native `<details>`**, so it works without JavaScript, by keyboard, with screen readers and with find-in-page. The answers stay in the page's HTML for search engines.
- **The 2027 post** now uses it for its seven questions. The wording is unchanged, and the "Frequently asked questions" heading stays in "In This Article".
- **Note for scoped CSS:** Astro does not process `:global()` inside `:not()`, and the browser then drops the whole rule. State is carried by attributes (`[open]`, `[data-closing]`) instead.

## 2026-11-18: Technical depth on Managed IT and Cloud & Infrastructure

- **Asked (Hemang, a 12-part brief after customer feedback):** the two pages explain the services well but need more technical detail, specific technologies, real project examples, and cloud security, network infrastructure and cybersecurity capabilities. Not a redesign: existing sections, art, motion, order, URLs and CTAs stay as they are.
- **Existing capability cards** keep their groups and design; the lines and lists say more (four items became six in each card).
- **New sections, placed between the existing ones:**
  - Cloud & Infrastructure: Network Engineering; Security by Design (four layers beside the diagram, the fifth as a recovery block with the RTO and RPO timeline); Technology; Illustrative Infrastructure Use Cases; a technical FAQ.
  - Managed IT: Proactive IT Operations; Secure IT Operations (identity, devices, Microsoft 365, protection, and the join, work, leave strip); Beyond the Launch (application support and reliability); Technology; Illustrative Managed IT Scenarios; a technical FAQ.
  - The brief's endpoint/identity section and managed security section are one section, because their content overlaps.
- **Diagrams** (new components in `src/components/service/`): `NetworkScene` (01), `SecurityLayersScene` (02), `RecoveryBlock` (03), `OpsHealthScene` (05), `LifecycleStrip` (06), `EndpointScene` (07), `ObservabilityScene` (08). 04 (before and after) was not built: the brief ties it to a real project, and "From Accumulated to Designed" already tells that story.
  - They share one frame, `StagedFigure`: a dark panel like the "How it works" scenes, a strip saying the picture is illustrative, and the stages in words underneath. Each plays in stages while on screen through the existing `sequence.ts` hook; no scroll-layer code changed. Reduced motion and no JS get the finished picture and the stages as a list.
  - Flat schematics, not isometric: these are architecture diagrams, and a network engineer should be able to read them. Nodes are HTML placed in percent and only the links are SVG, so the canvas can be taller on phones and labels stay readable.
  - No figures anywhere in them: bars, status words and "illustrative" labels, so nothing reads as live data or a guarantee. A security alert is shown as something a person investigates, never as a confirmed breach.
- **Liquid glass:** the existing `.glass-panel` utility on the monitoring and observability panels inside the diagrams, the recovery timeline and the technology list. Nothing existing was given new glass. The skill's WebGL engine was not added, for the reason recorded on 2026-11-18 (it refracts images and canvases, not live page content).
- **Claims.** The full record is `docs/capability-matrix.md`.
  - Capabilities are on the page when the brief asks for them and they are already approved, documented by a delivery partner, or a technical practice inside one of those. All new copy is draft until Hemang approves it.
  - **Named products are held to the brief's stricter rule:** `src/data/tech.ts` lists every candidate with a status, and only `confirmed` ones render (Azure, AWS, Google Cloud, Microsoft 365 and its parts, Teams Phone). Partner-documented names (for example Windows Server, Jamf, SentinelOne) are ready to switch on once confirmed.
  - **No project examples:** no verified infrastructure or managed IT project exists in the sources, so both pages carry labeled illustrative scenarios, as the brief allows.
  - Now included, after being left out on 2026-11-18: patch management, LAN/WAN/Wi-Fi design, and website support (scoped to software TLS builds, and other applications by agreement).
  - Still not claimed: 24/7 cover, response times, SLAs, a SOC or managed detection and response, formal site reliability engineering, compliance certification, cabling standards.
- **Partners** remain unnamed, including in the matrix (Partner A and Partner B): this repository is public.
- **Regression check:** section-by-section screenshots before and after at 1440 and 390 px. Sections above the first insertion are pixel-identical; later ones differ only by one-pixel text anti-aliasing from their new vertical offset. No existing component file changed.

## 2026-11-19: AI products removed from the footer's Solutions list

- **Asked (Hemang):** Meeting Intelligence and AI Visibility Growth Team were listed in the footer under Solutions, at the same level as the ten solutions. They are part of AI & Automation, not solutions of their own, so they should not appear there.
- **Now:** the footer's Solutions column lists the ten solutions only. This reverses the footer half of the 2026-11-11 decision.
- **Still linked:** both product pages are reached from "Learn More" on the AI & Automation page and from the line under the portfolio on `/services/`. They stay in the sitemap.

## 2026-11-20: YouTube in the footer

- **Asked (Hemang):** add a YouTube icon to the footer, next to the other social icons, linking to the TLS channel (`https://www.youtube.com/@TLS-TrueLeanSolutions`).
- **Now:** the footer's social row is LinkedIn, Facebook, YouTube, email. The icon is YouTube's own play-button mark (the Simple Icons outline, like the LinkedIn and Facebook marks beside it) in YouTube red, in the same white circle. It opens in a new tab.
- **This reverses** the v1 rule "No YouTube in the footer", which dated from before the channel existed.
- The URL is defined once as `site.social.youtube`, and is also listed in the organization schema's `sameAs` with the other official profiles.
- **Email icon (same day):** the drawn envelope was replaced with the Gmail logo in its own colors, because the envelope did not read as a real mail icon beside the brand logos. It still opens an email to `success@trueleansolutions.com`, and its label is unchanged.

## 2026-11-20: 3D SVG model in Common Business Challenges

- **Asked (Hemang):** replace the platform picture in Home › Common Business Challenges with a 3D model in SVG. Previewed locally first, then approved.
- **The model (`ChallengesModel.astro`, geometry in `challengesModel.ts`):** the same scene as the picture, drawn in code: a dark tile floor with light traces, the three-tier platform with red and blue edge light and the TLS mark on top, and four glass panels (Business Problem, Lean Thinking, Right Solution, Measurable Results, the wording already used in `HeroArt`).
- **No haze.** The picture had a blurred glow behind it and soft fades on every edge, to hide its borders. Hemang asked for those to go and the dark floor to stay. The floor now ends cleanly: a field of tiles, whole in the middle and thinning to small diamonds at the rim. The section's glow, aura and CSS masks are switched off for the model.
- **Motion:** the upper tiers and the panels float a few pixels, light travels the traces toward the platform, and with a mouse the layers shift slightly with the pointer (nearer layers more), which gives the depth. It runs only while on screen; reduced motion gets a still picture. The script lives in the component, like `HeroArt`'s. The scroll story still eases the visual forward (`story.ts` now finds the model as well as the picture).
- **Same footprint:** the model has the picture's shape (1672 x 941) and keeps the platform in the same place, so the section's layout is unchanged. Below 1280px it is drawn larger, because the left fifth of its canvas is empty there.
- **Going back:** `VISUAL = 'image'` in `CommonChallenges.astro`. The picture file stays in `public/home`.
- This changes the 2026-09-29 note "no new image" for this fold.
- **Position (same day, Hemang):** on desktop the model stands beside the four cards, centered on them and about as tall as the four together, and the space beside the heading is left clear. The picture had been centered on the whole section. The model's left edge is still worked out from the section's width; only its vertical place changed (it takes the center of the cards' row). Tablet and phone layouts are unchanged.
- **Fix:** the floor's fill no longer reaches the drawing's own edge, which had shown as a faint hairline along the top while the scroll story scaled the model.

## 2026-11-21: The field guide becomes a lead magnet

- **Asked (Hemang):** offer "Don't Carry That Problem Into 2027: The Field Guide" for a name and an email address, on every page; turn the post's existing download card into that form; email the PDF automatically from `success@trueleansolutions.com`; record leads in a new "Guide Leads" tab of the "TLS LEADS From Website" spreadsheet; no consent checkbox; use the site's liquid glass.
- **This reverses two v1 rules.** "No newsletter/Stay Connected capture" (2026-09-28) no longer covers a guide request, and the contact form is no longer the only Apps Script endpoint: `site.guideEndpoint` is the second. Like the first, it only receives data.
- **Off until the endpoint is set.** `site.guideEndpoint` is empty in this change, so nothing visitors see is different yet: no floating card, no footer link, and the post's card still downloads the PDF directly. Setting the URL switches all three on. Steps: `docs/guide-leads.md`.
- **Floating card (`GuidePrompt.astro`):** bottom left, because Tali has the bottom right. Not a modal: it never covers the page, takes focus or blocks scrolling. It arrives as a teaser after 30% scroll or 20 seconds; the form opens only when asked. It keeps out of Tali's way, stays off Contact and the legal pages, shows at most three times in 14 days, stays away 14 days after a dismissal and for good once the guide is sent. It stops after 2026-12-31 (`guide.lastDay`), because the guide is about the year end.
- **Liquid glass:** the existing `.glass-panel` utility with the cursor light. The skill's WebGL engine was not added, for the reason recorded on 2026-11-18 (it refracts images and canvases, not live page content, and this card floats over the page).
- **The post's card (`blocks/Download.astro`):** a download block whose file is the current guide shows the form in place of the button. Any other download block is unchanged.
- **Footer:** "Free field guide" in the legal bar opens the card, so a visitor who dismissed it can still ask.
- **No checkbox (Hemang):** the line under the button says the guide will be emailed and that TLS may follow up, with a link to the Privacy Policy. The time that line was on screen is stored with the lead. Hemang was told that marketing email to the UK, Canada and Australia normally needs consent.
- **Delivery by email only:** the confirmation gives no download link, so the address has to be real. The PDF's public URL still works for anyone who has it.
- **Spam and abuse:** the contact form's honeypot and time trap, checked again in the script; one email per address per guide in 24 hours; a cap of 150 emails a day; rejected submissions logged to their own tab.
- **The script is in the repo** (`docs/apps-script/guide-leads.gs`) as the copy of record. It is bound to the spreadsheet, so no spreadsheet ID is published here.
- **Open:** the Privacy Policy does not yet describe this collection; it needs a clause before or soon after the form goes live (Himanshu approves every clause). The spreadsheet's "Submissions" tab has no rows and its "Rejected" tab has one, so the contact form's own logging is worth a check.
- **Checked:** `astro check` and `build`; in a browser at 360, 768, 1024 and 1440 px with a local endpoint: the triggers, validation, the confirmation, dismissal and its 14 days, the footer link, Escape and focus return, the honeypot, the post's card, and that the card and Tali never overlap.

## 2026-11-21: The guide offer is a tab, not a pop-up

- **Reported (Hemang):** Tali's message bubble and the guide card both asking for attention looked like too many pop-ups, and one more thing to close.
- **Now:** the guide arrives as a one-line glass tab, "Free field guide", bottom left. It carries no card until the visitor chooses it, so there is nothing to read around and nothing that has to be closed (its small close button still hides it for 14 days).
- **One voice at a time:** the tab never shows while Tali's bubble or panel is showing, at any width (before, only on narrow screens), and it steps aside if Tali speaks up later. Tali is unchanged.
- The triggers, limits and the card itself are as recorded above.- **No flicker:** the tab waits until Tali has been quiet for five seconds, so it does not appear between Tali's first and second message.

## 2026-11-21: The WebGL liquid-glass engine on the guide card

- **Asked (Hemang):** use the liquid-glass skill's effect on the card itself.
- **Now:** the opened card is drawn by the skill's engine (`src/vendor/liquid-glass.js`, v1.1.0, MIT notice in `src/vendor/README.md`): a refracting rim, dispersion and glare. This reverses the 2026-11-18 note for this one component.
- **What it refracts:** the engine can only refract a picture it draws itself, not the live page behind the card. So the card carries its own backdrop, a pale field with soft red, plum and blue light drawn in code, and the glass bends that. The card is therefore no longer see-through when open; it reads as a lit glass slab.
- **Cost kept low:** the engine (about 34 KB) loads only when a visitor opens the card, never on page load, and pauses while the card is hidden. The one-line tab keeps the CSS glass.
- **Fallback:** without WebGL2 or JavaScript the card keeps the `.glass-panel` look. Reduced transparency and reduced motion are honored by the engine.

## 2026-11-21: The guide downloads on submit; the card links to its post

- **Asked (Hemang):** when a visitor gives a name and an email, download the PDF in their browser straight away; and link the card's title to the Insights post of the same name.
- **Now:** submitting the form saves the PDF at once (a same-site download, started inside the click) and still emails a copy. The confirmation says so and carries a plain download link in case a browser blocks the automatic one. This replaces "delivery by email only" above.
- **Trade-off, told to Hemang:** the download no longer depends on the address being real, so some leads will carry mistyped or made-up emails. The emailed copy's status in the sheet ("Sent" or "Failed") still shows which addresses work.
- **The card's title** links to `/insights/dont-carry-that-problem-into-2027/` (`guide.post`). The button is now "Get the guide".

## 2026-11-21: No emailed copy of the guide

- **Asked (Hemang):** drop the emailed copy. The guide downloads in the visitor's browser when they give a name and an email, and that is all.
- **Now:** the script only writes the lead to the "Guide Leads" tab. It sends nothing, so it needs no mail permission, no sender address and no daily cap. The sheet's Email Status columns are replaced by "Asked Before".
- **On the site:** the button reads "Download the guide"; the notice says the guide downloads right away and that TLS may email to follow up; the confirmation points to the downloads folder and keeps the plain download link.
- **Known cost:** nothing verifies the address any more.

## 2026-11-21: The field-guide lead form is live

- **Go-ahead (Hemang):** deploy the script and switch the form on.
- **Script:** project "TLS Guide Leads", bound to the "TLS LEADS From Website" spreadsheet, deployed as a web app (version 1; execute as the deploying account, access: anyone) from Hemang's own Google account. If that account loses edit access to the spreadsheet, the form stops recording leads.
- **Checked against the live script before switching on:** an accepted lead landed in "Guide Leads" and a honeypot submission in "Guide Leads Rejected".
- **Site:** `site.guideEndpoint` now holds the deployment URL, so the tab, the card, the footer link and the gated card in the 2027 post are on.
- **Still open:** the Privacy Policy clause for this collection.

## 2026-11-30: "5 Things Our Clients Taught Us in 2026" perspective (Thanksgiving campaign)

- **Added (Hemang):** the Thanksgiving campaign's blog post as a Perspectives post, `5-things-our-clients-taught-us-2026` (source: Drive file `11qw3GzFYBXJIR1o9D8m7_FeCQs2UOySc`). Dated 2026-11-26, the publish date in the document.
- **Copy** is the document's, with two changes: its H1 is left out of the body (the page shows the title), and links to this site are relative. The "Book a free 30-minute call" link goes to `/contact/`, where the booking link is; the document sent it to the home page.
- **Claims:** the only client fact is the stock-tracking tool broken for a year and a half and fixed within hours, which matches copy already published. "The 30-Second Read" is five sentences taken word for word from the post.
- **Images** (imported once from the campaign's Drive folder): the 1600×900 cover is the article banner; the card thumbnail is the same image on a 3:2 canvas of its own background; the 1200×630 image is the link preview. The 1080×1080 square is for social posts and is not on the site.
- **Two optional post fields** (schema and CMS): `metaTitle`, a search title used as written when the source gives one that differs from the headline (here "5 Lessons From Our Clients in 2026 | True Lean Solutions"), and `socialImage`, a link-preview image that replaces the cover in Open Graph tags. Posts without them behave as before.
- **Topic:** Process Automation, as on the 2027 post. The document's tags (Thanksgiving, small business, lean thinking, process improvement) were not added to Browse by Topic.

## 2026-11-30: Insights cards are all the same size

- **Asked (Hemang):** every card on the Insights pages should be the same size. Cards were top-aligned at their own heights, so a short excerpt made a shorter card.
- **Now:** on the Insights page and the category pages, cards fill their row and every row is as tall as the tallest card (`grid-auto-rows: 1fr`, with the old `align-items: start` removed). The date line sits at the bottom of each card. No text is cut.
- **Phones (one column):** each card keeps its own height, so no card carries empty space.

## 2026-12-03: The Video Theater (Insights › Videos)

- **Built from:** Hemang's media brief, `TLS_MEDIA_SECTION_MEGA_PROMPT.md` (2026-12-03). Its 17 video entries are in `src/content/videos/`, frontmatter and transcripts verbatim from the brief's Appendix A. No mock-up exists for these pages; the layout is the brief's own (§3), built with the existing tokens plus a few dark-surface tokens added to `tokens.css`.
- **Routes:** `/insights/videos/` (the theater) and one page per live video, `/insights/videos/<slug>/`, from one file, `src/pages/insights/videos/[...slug].astro`. `?p=<playlist>` preselects a problem.
- **Live or pending:** an entry is live when `draft` is false and `youtubeId` is a valid 11-character ID. Pending entries are hidden everywhere (theater, nav, footer, home band, solution slots, case-study players, sitemap) and listed in one build warning. With nothing live there is no `/insights/videos/` page and no "Videos" link anywhere, and no page loads any video script.
- **Validation:** `getVideoLibrary()` in `src/data/videos.ts` fails the build on the brief's §2.4 rules (more than one featured entry, a featured short, a missing or duplicate `methodStep`, an entry that would appear nowhere, a bad `youtubeId`, an unknown solution slug or case study, two entries in one playlist with the same `order`). Each rule was tested by breaking it and building.
- **Privacy and weight:** posters are HTML/CSS (no thumbnail requests). The `youtube-nocookie.com` player loads only after a click, one iframe at most per page, captions on by default. A video's own page starts it muted with an "Unmute" button, unless the visitor prefers reduced motion. No video files are ever committed (`.gitignore` blocks `*.mp4`, `*.mov`, `*.webm`, `*.m4v`).
- **While a video plays,** Tali's launcher and the field-guide tab hide (`body.video-playing`). The guide offer never appears on `/insights/videos/` pages.
- **Solution pages:** each has a `SolutionVideo` slot that shows the first live explainer naming that solution. On pages without a "How It Works" section (the brief's suggested spot) the slot sits just before the first content section after the overview. Five of the ten pages have no video in Appendix A, so their slot renders nothing.
- **Nav accent:** "Videos" uses the blue accent in the Insights menu, after Case Studies.
- **Link previews (temporary):** the brief asks for a generated 1200×630 image per video when no thumbnail is supplied. That needs a new dependency (satori + resvg), which has not been approved, so a video without `public/og/videos/<slug>.jpg` uses the site's default preview image and the build warns.
- **No analytics** on plays; the site has no analytics. *(Superseded 2026-12-09: Google Tag Manager loads on every page; see below.)*

## 2026-12-03: The Video Theater is live

- **All 17 videos are live.** Each is Public on the TLS YouTube channel, published 2026-12-03. Their `youtubeId` and `publishedAt` are set; no other Appendix A content changed. The pending-entry logic stays as it is for future videos.
- **No generated link-preview images.** Every video has a supplied 1280×720 thumbnail at `public/og/videos/<slug>.jpg`, used as-is for `og:image`, `twitter:image` and the VideoObject `thumbnailUrl`. satori and resvg were not added. A future video without a thumbnail still falls back to the site default, with a build warning.
- **No forced captions on shorts.** Shorts have captions burned into the picture and no caption track on YouTube, so their embed leaves out `cc_load_policy=1`; forcing it would show captions twice. Films keep it.

## 2026-12-03: Video Theater final fixes

- **Corrected thumbnails.** The 17 files in `public/og/videos/` were replaced with versions whose tagline reads "LEAN THINKING. REAL RESULTS." The first set had no full stop after THINKING. Names and size (1280×720) are unchanged.
- **Field-guide tab hidden state.** While hidden, the tab stayed laid out, invisible, at the bottom-left of every page: `.guide-prompt[data-state='teaser'] { display: flex }` cancelled `.guide-prompt[hidden] { display: none }`, so it still caught clicks and stayed in the tab order. The teaser rule now applies only `:not([hidden])`; the hidden rule adds `visibility: hidden` and `pointer-events: none`; and the card is `inert` whenever it is hidden (from page load, and from the moment it starts to hide). Showing it undoes all of this. Its look, timing and playback behavior are unchanged. Checked on `/`, `/insights/videos/` and `/services/software/`.
- **Automatic captions removed from the shorts on YouTube.** YouTube had generated captions for the four shorts and showed them over the burned-in ones, whatever the embed parameters (`cc_load_policy=0` didn't stop it). They were deleted in YouTube Studio. For every future short, delete them after upload: YouTube Studio → Languages → Details → Automatic subtitles → Delete → Update.

## 2026-12-03: Video Theater matches approved design 2B

- **Changed to match design 2B:** the caption-size title under the player with tighter spacing, a two-column closing band without the separate email link, Tali's launcher only (no automatic bubbles) on `/insights/videos/` pages, and the method cards revealed as one row with no per-card stagger or column drift. The headline's line break is unchanged. At 375px the two buttons under the player wrap to two rows, because both full labels need about 525px.

## 2026-12-03: Video pages: click to play, no autoplay

- **Video pages: click to play, no autoplay.** `/insights/videos/<slug>/` and `?p=` links select the right video and show its poster, like the theater; the player loads only when the visitor clicks play (supersedes "starts it muted with an Unmute button" above). Below 480px the copy button reads "Copy link" (its accessible name stays "Copy link to this video"), so both buttons under the player fit one row at 375px.

## 2026-12-03: /insights/videos/ switched from problem-led Theater (2B) to Gallery (2A)

- **2026-12-03: /insights/videos/ switched from problem-led Theater (2B) to Gallery (2A).** The page is now a light gallery: intro, the featured film, a library of twelve films with a topic filter (All, Start here, Solutions, Case studies, The method; kept in `?topic=`), the four short takes and a closing card. The problem picker, the episode list, the method band and the dark closing band are gone; old `?p=` links open the page normally. The `problems` field stays in the content schema (the solution-page slots and the build checks use it).
- **A card opens its video in an overlay** (a modal `<dialog>`), which reverses "no lightbox or modal" for this page only (Hemang). The player still loads only from that click, one at a time, and is removed on close. While it is open the address bar shows the video's own URL; close, Esc, a backdrop click or Back return to the gallery with the same filter.
- **Video pages** keep their URL, transcript, VideoObject and canonical, restyled to match: the same dark panel inline (poster, no autoplay), the transcript collapsed, three more videos and the closing card. "More videos" takes the rest of the video's collection first and fills up to three from the library, because two collections hold fewer than four videos.
- **One color differs from the design:** the duration on a card is `#6B6B80`, not `#8A8AA0`, which is 3.3:1 on white and fails WCAG AA for 13px text.


## 2026-12-04: Short takes cards use self-hosted preview loops

- **Short takes cards use self-hosted 6s silent preview loops; full shorts still play from YouTube.** This is the one exception to "no video files in the repo" (Hemang): twelve small files in `public/videos/previews/` (a poster, a WebM and an MP4 per short, no audio, under 600 KB each). A loop is requested only when its card is on screen, and never with reduced motion, Save-Data or a 2G connection. The same poster is the short's still on its own page before the click.
- **Hover and focus animation on those four cards** is CSS only. Two choices differ slightly from the brief: the neighbors dim on keyboard focus through `:has(:focus-visible)` rather than `:focus-within`, so closing the player with the mouse does not leave three cards dimmed; and the summary may wrap to three lines inside its 60px, because none of the four fits one line at card width.

## 2026-12-04: Film cards: hover animation and preview

- **Film cards: hover animation and 5s silent preview on desktop/laptop only; phones and tablets show the static thumbnail.** The clips are self-hosted in `public/videos/previews/` next to the Short takes loops (same exception to "no video files in the repo"), inserted only after a 250 ms hover and removed on leave. Neighbors dim on keyboard focus through `:has(:focus-visible)` rather than `:focus-within`, as on the Short takes cards. The solution-page and case-study players get the lift, border, play button and preview only, since they have no thumbnail or card body.

## 2026-12-04: Video pages use a dark theme

- **Video pages use a scoped dark 'screening room' theme; the rest of the site stays light.** One class, `.theme-screening`, on the video pages' wrapper (`VideoShell.astro`) re-sets the tokens the video components read; no global token changes. Two hover values differ from the film-card brief because of the dark surface: the hovered title is `#FF6B6B` (`#C23636` is under 3:1 on `#1A1A24`) and the hover shadow is `rgba(0,0,0,.5)` (the `rgba(13,13,13,.18)` one cannot be seen on dark).

## 2026-12-04: Glass cards on the video pages

- **The cards on the dark video pages are CSS glass** (translucent fill and a lit top edge; `backdrop-filter` blur on the featured and closing cards only, 2026-12-04, after a throttled scroll test), set through the theme's tokens in `VideoShell.astro`. The liquid-glass WebGL engine was not used: it can only refract an image, video or canvas it draws itself, not scrolling page content, it is limited to 16 shapes, and it would add a script to a page that scores 100 on performance. The cards' solid colors (`#15151D`, border `#24242E`) became translucent whites that land on about the same values over the page color.

## 2026-12-09: Open roles on Technology Strategy

- **The Technology Strategy page lists open roles** (section `#roles`, before "Plan your next step"; Hemang, 2026-12-09; moved to Technical Talent 2026-12-10, below). Content: `src/data/careers.ts`, copied from the three JDs in the "Website JD" folder (JD-1025, JD-1026, JD-1027). Each JD's "ENGAGEMENT TERMS" block is marked internal and not for candidates, so it is never published. A role shows while `active: true`; the section and its rail entry disappear when no role is active. The apply button reads "Mail Us" as requested, although v2.3 §09's email CTA is "Email Us": to confirm with Hemang. It opens a `mailto:` to `site.email` with the subject "Job application: ".
- **Each role has a shareable link** (`/services/technology-strategy/#jd-1025` etc.; the section is `#roles`). The page re-aims at the linked role once it has settled (the browser's own jump lands short while the cards enter and the pins above add their spacing) and opens its full description. A "Share role" button on each card opens the share sheet on touch devices and copies the link elsewhere.
- **Each role has its own page, and /careers/ lists them** (Hemang, 2026-12-09). Routes: `/careers/` and `/careers/<ref>/` (e.g. `/careers/jd-1025/`), so a shared link previews with the role's own title and description, and the roles are in the sitemap. "Share role" now shares the role page. No reference image: the layout is derived from the role cards (shared components in `src/components/careers/`) and the text-only page heroes. A role page carries JobPosting JSON-LD (`jobPostingSchema` in `src/data/schema.ts`) with TLS as the hiring organization, since the JDs keep the client unnamed, and `datePosted` 2026-12-09, the day the roles were supplied: to confirm, and to update if they go live later. A role set `active: false` keeps its page (shared links still open) with a "Position closed" note, noindex, no JobPosting, and out of the sitemap (`astro.config.mjs`). Careers is not in the header or footer yet.

## 2026-12-09: Google Tag Manager on every page

- **Container `GTM-N75TBC5N` loads on every page** (Hemang). The ID lives once in `site.gtmId`; `BaseLayout.astro` adds the official GTM snippet high in `<head>` and the `<noscript>` iframe first in `<body>`. Every page, including 404 and the video pages, goes through `BaseLayout`, so nothing else needs it. Setting `site.gtmId` to `''` removes both.
- **The snippet supplied differed from Google's:** it loaded `gtm.js` and called `gtag('js', ...)` without pushing the `gtm.start` / `gtm.js` event, so the container's Page View and All Pages triggers would not fire. The official snippet is used instead.
- **Open:** the Privacy Policy says only the host logs technical data. Once tags in the container collect analytics or set cookies, that clause needs updating (Himanshu approves legal text). No consent banner exists; GTM Consent Mode is configured inside the container if one is needed.
- **Page views:** pages are full document loads (cross-document view transitions, no client router), so the standard page-view trigger counts every navigation; no History Change trigger is needed.

## 2026-12-10: Open roles move to Technical Talent

- **The "Open roles" section moved from Technology Strategy to Technical Talent** (Hemang, 2026-12-10), after "Technical roles we regularly fill": the roles are staffing placements, which is Technical Talent's work. Same components (`RoleCard` expandable, `RolesApply`), same `#roles` and `#jd-…` link targets. A "See every open role on our Careers page" link under the heading goes to `/careers/`. Technology Strategy loses the section and its rail entry; an inline script in its head sends a link already shared to `/services/technology-strategy/#roles` or `#jd-…` on to the same anchor on `/services/technical-talent/`. `/careers/` and the role pages are unchanged.
- **Careers is in the footer's Quick Links** (Hemang, 2026-12-10), between About Us and Contact Us, linking to `/careers/`. Like Videos, it shows only while something is live: at least one role with `active: true` (`careersQuickLink` in `src/data/nav.ts`, added in `Footer.astro`). Not in the header.
- **Two more roles** (Hemang, 2026-12-10): JD-1028 Power BI Developer and JD-1029 Microsoft Fabric Developer, both Mexico remote and full-time, copied as written from the two .docx files sent that day into `src/data/careers.ts` (`posted` 2026-12-10). Neither file has an internal "ENGAGEMENT TERMS" block. Each gets its page at `/careers/jd-1028/` and `/careers/jd-1029/`, a card on Technical Talent and `/careers/`, and a sitemap entry. Their new "Language" fact shows on the role page's "At a glance" card.

## 2026-12-10: Careers in the header, role illustrations, careers page makeover

- **Careers is in the header nav** (Hemang, 2026-12-10, reversing "not in the header" above), between About Us and Contact Us, while at least one role is open (`careersQuickLink`, added in `Header.astro` as in the footer). Six top-level items no longer fit one line at the old desktop minimum, so the header's menu button now takes over below 1240px (was 1120px, entry above): CSS and the script's matchMedia in `Header.astro`. The nav links, lockup and actions are also set not to wrap or shrink.
- **Each role card carries an animated illustration** (Hemang: "working SVGs" to make the cards premium). `RoleArt.astro` draws one per role in code, chosen by the role's `art` field in `careers.ts` (ERP modules flowing into one platform, architecture layers, a balancing ledger, a BI dashboard, a data pipeline into a lake). Decorative only: no text, numbers or claims; isometric system art per v2.3 §13. It shows beside the copy when the card is at least 760px wide (a container query) and larger in each role page's hero from 1024px; it animates only while on screen (`careers.ts`) and holds still with reduced motion.
- **The cards are CSS glass**: a translucent white body, a lit top edge, a brand-gradient hairline that strengthens on hover, a layered shadow; solid with reduced transparency. The liquid-glass WebGL engine was asked for but not used, for the reason given on 2026-12-04: it can only refract an image or canvas it draws, not the cards' live text.
- **/careers/ makeover** (Hemang: "premium, something with the background"). One backdrop runs behind the hero and the list: drifting brand-color light, a fine blueprint grid that fades at its edges and a slow light sweep, all CSS, still with reduced motion. The hero gains "See open roles" and "Mail Us" buttons and a glass "Open now" index of every role (reference, title, location from `careers.ts`) that jumps to its card. No new copy beyond UI labels.

- **The header bar is wider than the content column** (Hemang, 2026-12-10, from a 1920px screenshot): it was held to the 1200px `.wrap`, leaving about 360px of empty black on each side of a 1920px screen. From 1241px the bar runs up to 1800px wide with side padding of 3vw (56px at most), so on a 1920px screen the lockup and the CTA sit 116px from the edges. Below 1241px it keeps the page gutter, so the lockup still lines up with the content. The dropdowns open under their own trigger, so they are unaffected. `Header.astro`.

## 2026-12-11: JD-1030 Director, Enterprise Applications

- **A sixth role** (Hemang, 2026-12-11): JD-1030 Director, Enterprise Applications, North Carolina on-site, full-time direct hire with the client, copied as written from the .docx sent that day into `src/data/careers.ts` (`posted` 2026-12-11). The file has no "ENGAGEMENT TERMS" block. Its note that the client name, exact location and full description are shared after a screening call is kept as the second "About the role" paragraph. It has four facts (no travel, hours or language line) and four core skills, as the JD gives them.
- **JobPosting with a state but no city**: the JD names only North Carolina, so `place.locality` is now optional and the structured data gives `addressRegion: NC` without an `addressLocality`. No city is guessed.
- **Its illustration is a new `hub` kind** in `RoleArt.astro`: an ERP core holding the applications portfolio, with integrations flowing to and from commerce, SaaS, vendor-contract and roadmap tiles. Same rules as the other five (decorative, still with reduced motion). Its accent in the /careers/ index is Bridge Plum.
- **Hiring posters on the role pages** (Hemang, 2026-12-11: "you can also use them"). Hemang's posters for JD-1025, JD-1026, JD-1027 and JD-1030 are in `public/careers/posters/`: `<ref>.png` exactly as supplied (the download) and a 720px `<ref>.webp` made once with sharp for the page, so the build gains no image step. A role with `poster: true` in `careers.ts` shows a dark "Share the poster" card after Core skills, with "Download poster" (saved as e.g. `TLS-JD-1030-Director-Enterprise-Applications.png`, via a new `download` prop on `Button`) and "Share role". Shown only while the role is open. JD-1028 and JD-1029 have no poster yet: add the two files and `poster: true`. The posters are not used as Open Graph images: they are portrait (1122×1402), and LinkedIn and X crop share images to about 1.91:1.

## 2026-12-15: JD-1031 Senior Proxmox Virtualization Engineer

- **A seventh role** (Hemang, 2026-12-15), from `JD Bio Memory.docx` in Downloads: a short-term Boston onsite contract (independent contractor, an estimated 24–36 hours over 3–5 business days) to install, configure and validate Proxmox VE on existing server hardware.
- **Numbered JD-1031 here**: the file has no reference number, so it takes the next in sequence (page `/careers/jd-1031/`). To confirm with Hemang.
- **No company named.** The JD says "Company: TechTranspire" and "TechTranspire is seeking…"; the site carries no Tech Transpire branding (CLAUDE.md), and "Our client" (the other JDs' wording) would be a new assertion, so the copy says "This short-term engagement needs…". The file name's "Bio Memory" is not published either. To confirm with Hemang.
- **Tightened, not rewritten**: the six numbered responsibility areas are one list of nine lines; required and preferred qualifications, expected deliverables and what to include when applying are kept; "Success Criteria" is left out because it repeats the deliverables. Two new facts, Duration and Project, get their own icons.
- **Its illustration is a new `virtualization` kind** in `RoleArt.astro`: a physical server with a hypervisor layer, two test VMs passing their checks, a local disk pool and a restart loop. Index accent Execution Red.
- **JD-1031 is a high-priority hire** (Hemang, 2026-12-15: "keep this job as a high priority"). A new `priority` flag in `careers.ts`: `activeJobs` lists priority roles first (so it leads `/careers/`, its "Open now" index, Technical Talent's open roles and "More open roles"), and `RoleStatus` adds a red "High priority" pill beside "Actively hiring" on its card and page; the index marks it too. Remove `priority: true` to drop both.

## 2026-12-21: Case study "16 Systems, 110 Clinics, One Version of the Truth"

- **New case study** (Hemang, 2026-12-21: "publish this case study… for our TLS", pointing at Drive folder `1fs8DYNjr29k5SsuKUCtSWKI9OANEZcKl`, "Case Study Pack – Healthcare Data Consolidation, TLS"). Imported once from Bilal Faheem's "Website Page Copy" doc (`1xtFvoq7qVPlLmYN0vmMiGfCLfvz_Eb9akyF6y6ROh_0`) into `src/content/insights/16-systems-110-clinics-one-version-of-the-truth.yaml`, in the doc's order: At a glance, the organization, the challenge (three cards), the approach (five steps), the results, "The transferable part" (dark callout with the doc's tags), "Seeking capabilities?" with the attribution line. Topic "Data & Analytics" (new). Author line as the other TLS case studies (Ketul Akhani), as the doc asks.
- **Changes from the doc**: the stat "1 warehouse" is "1 model" (its label now says "One common data model, in a warehouse on Microsoft SQL Server"), because "warehouse" overflows a stat card at desktop width; the CTA links Data & Analytics in its sentence, as the doc's "Service link" row asks.
- **Still open, from the doc's own checklist**: Mack's approval of the page and the clinic count (110, 80 + 10 or about 100; the page says 110); whether Axiom may be named (the page says "a healthcare BI and performance platform"); the hero and card images (in Drive, not public, so not imported yet); the video, once on YouTube.

## 2026-12-23: Three case studies from Hemang's page-copy PDFs

- **Source**: three "website page copy" PDFs Hemang sent on 2026-12-23 (dated 2026-12-22), imported once into `src/content/insights/`. Each follows the live case-study structure and keeps its own guardrails (no client, vendor or person named except Mack; the work is Mack's, before TLS existed, never "TLS delivered this"). Author line Ketul Akhani, as the docs ask.
- **Published**: "Scaling a Go Platform's Technology Organization From 6 to 166 People in Under Six Months" (`technology-organization-6-to-166-under-six-months`, topic "Engineering Teams", new) and "Thirty Practice Websites, Four Templates, One Pipeline" (`thirty-websites-one-pipeline`, topic "Web & Digital", new).
- **Held as a draft** (`draft: true`, built nowhere): "Converting Contractors to Employees Without Losing Speed or the Paper Trail" (`contractors-to-employees-paper-trail`). Its doc puts it on hold until Mack confirms all four conversions were completed; if he can't, it becomes a short section of the Go page instead. Its four-form kit is a two-column card grid after the approach steps, because a step body has no list.
- **Changes from the docs**: stat values too wide for a card keep their number and move the unit into the label ("2 weeks → 3 days" is "3 days" with "down from two weeks" in the label; "~10 Go teams", "7–10 days", "~30 sites", "4 templates" and "7 steps" likewise). No number changed.
- **The Go page links to Tech Transpire's Scrum-to-Kanban case study** ("What happened next", a text link to techtranspire.com, as the doc asks). It is a text link only: no Tech Transpire logo, color or imagery. To confirm with Hemang against the no-branding rule.
- **Related insights stay automatic** (same category first), so the docs' hand-picked lists are not wired in; both new pages show the other case studies.
- **Still open**: the website hero image (`TLS-WEB-hero-1600x1067.png`, Drive, not public); the website doc asks the healthcare case study to use "its updated title, with 90 clinics and 10 surgery centers", but no updated title exists in its Drive doc, so the live page still says 110 clinics; the Go page's open numbers with Mack (10 vs 9 teams, which cycle was cut by half, a Go Academy figure, the wording of his two roles).
