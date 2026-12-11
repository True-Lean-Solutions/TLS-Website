# TLS Website v2: working rules

This repo is the redesigned marketing site for **True Lean Solutions (TLS)**, trueleansolutions.com. TLS is a consultative technology execution partner for growing small and mid-sized businesses. The site is a static Astro build deployed to GitHub Pages.

Himanshu owns this project. Hemang Dwivedi (Technical Lead) and Mack Akhani (CEO) guide it. Your first job is a complete, working **base**: every v1 page built, with real content and the approved brand. Himanshu iterates on it from there.

@docs/project-history.md

## Sources, in order of authority

1. **Brand: `docs/brand/TLS_Brand_Guide_v2.3.md`.** It is a pandoc export of the canonical `.docx`; read the `.md`. Tagline, colors, voice, imagery, CTAs and the claims policy all come from here. `TLS_Brand_Guide_v2.2_SUPERSEDED.docx` is an archive. Never use it.
2. **Page copy: the 2026-09-27 docs in `docs/sources.md` §1.** These are the **baseline**, not gospel. Draft from them, edit, tighten, restructure, and add connective copy; then Himanshu reviews and we iterate. The **claims policy still binds every draft** (see Hard rules): no invented metric, client, testimonial, or factual assertion about TLS. The Home doc's H1 "Solve the Right Problem. Build the Right Solution." is approved positioning copy, not a tagline, so keep it.
3. **Layout: the mock-ups in `docs/references/`.** Read `docs/references/README.md` first. It says what to take from each mock-up and what to ignore.
4. **Previous copy (`docs/sources.md` §2): reference only.** Never publish it.

When sources conflict, the brand guide wins on tagline, color, imagery and claims. The 2026-09-27 docs win on page copy. Tell Hemang about any conflict rather than resolving it silently. The same applies when a source contains a retired line such as "Build. Integrate. Automate. Deliver.": leave the line out and tell him.

## Hard rules

- **The tagline is "Lean Thinking. Real Results."** It is the only one, written exactly that way. It appears in the header lockup and the footer. No other line may sit in a tagline slot or be styled as one.
- **Publish no number, client, testimonial or claim that is not in a source.**
  - The only metrics are the verified ones in v2.3 §15: $3M annual savings; 73% less manual data entry; 15 hours of manual work removed weekly; client onboarding cut from 3 days to 4 hours; a critical architect placed in 3 weeks; 40% infrastructure cost reduction.
  - The "35% operational costs" and "45 → 22 days" claims are unverified. Never publish them.
  - Every number in the mock-ups is a placeholder. Never publish one.
  - Testimonials come from the reviews sheet, verbatim, attributed exactly as the sheet gives them.
- **No Google Docs, Sheets, Apps Script content or Drive hotlinks at build time or runtime.** Import content once into the repo. The two form endpoints are the only exceptions, and they only receive data: the contact form's (`site.contactEndpoint`) and the field-guide lead form's (`site.guideEndpoint`, Hemang 2026-11-21; see `docs/guide-leads.md`).
- **You may draft and revise page copy; you may not invent claims.** Writing and reworking marketing copy off the §1 baseline is expected — headings, transitions, section framing, calls to action drawn from v2.3 §09. What you must never fabricate is a *claim about TLS*: a metric, a client, a testimonial, a partnership, a capability, a date, or any specific factual assertion that no source supports. When a layout needs a fact you don't have, ask. UI micro-copy (for example "Read more", "Menu", "Search insights", form validation messages) is always fine.
- **No Tech Transpire branding.** No Tech Transpire logos, colors or visual world (mountains, paths, summits). **Exception, now settled:** the About page keeps its "True Lean Solutions and Tech Transpire" text section (Himanshu, 2026-09-28). That is a written section only — it introduces no Tech Transpire logo, color, or imagery, and no `@techtranspire.com` address appears anywhere on the site.
- **CTAs come from v2.3 §09.** The primary CTA is "Discuss Your Project". Never use "Get Started" or "Request a Quote".
- **Imagery follows v2.3 §13, with one reversal.**
  - Isometric system art, as in mock-ups 05 and 06, is allowed.
  - Real team photos are allowed on About.
  - **AI-generated people are now allowed on the website** (Himanshu, 2026-09-28), reversing decision 9 / v2.3 §13. Match the mock-ups, including their people imagery (e.g. the mock-up 01 hero photo, now shipped). See `docs/decisions.md`. Mountains, robots (Tali, the site assistant, is the only one), brains and circuit boards are still out.
- **Video: no video files in the repo, and no YouTube request before a click.** Videos live on YouTube; the site embeds them from `youtube-nocookie.com` only after the visitor clicks an HTML/CSS poster, one player per page. Never autoplay with sound. No lightbox or modal, with one exception: on `/insights/videos/` a card opens its video in an overlay (gallery design 2A, Hemang 2026-12-03), and the player still loads only from that click. The only video files in the repo are the Short takes preview loops in `public/videos/previews/` (6 seconds, silent, under 600 KB each; Hemang 2026-12-04): they play on the gallery's Short takes cards only, and the full shorts still play from YouTube. The same folder holds a 5-second silent hover preview per film (2026-12-04): requested only when a mouse rests on a film card on a 1024px+ viewport, never on phones or tablets.
- **US spelling throughout.**
- **No em dashes in anything visitors see** (Hemang, 2026-11-18): page copy, posts, titles, meta descriptions, alt text and Tali's replies. Use a comma, colon, full stop or parentheses instead. Verbatim testimonials are the exception. Code comments are unaffected.
- **Brand strings, contact details and URLs are defined once** in `src/data/site.ts` and imported everywhere.

## Ask before you build

Stop and ask Hemang or Himanshu, batching every question into one message, when:

- **A page has no reference image.** `docs/references/README.md` lists which pages lack one. Ask for a reference before laying out that page. Save what you receive under `docs/references/pages/<route>/`. If told to proceed without one, derive the layout from the Home components and log it in `docs/decisions.md`.
- **A reference conflicts with v2.3.** Examples: a headline slogan, invented stats, or people imagery.
- **You want a dependency beyond Astro itself.** Name the package, the reason and the alternative. Likely candidates to propose:
  - `@astrojs/sitemap`: sitemap.
  - Pagefind: static search for Insights, which Mack asked for.
  - `@fontsource/montserrat` and `@fontsource/roboto`: self-hosted fonts instead of Google Fonts.
- **A Drive fetch fails,** or a source is ambiguous or missing.
- **A decision could not be undone cheaply later.** Examples: URL structure, adding redirects, removing a page.

Where the answer would not change what you build, proceed and state the assumption in your summary.

## Stack and commands

- **Framework and language:** Astro (current stable, static output) with TypeScript in strict mode.
- **Styling:** plain CSS. Tokens in `src/styles/tokens.css`, global rules in `src/styles/global.css`, component styles scoped in `.astro` files. No Tailwind or CSS framework unless Hemang approves one.
- **Minimal JavaScript:**
  - nav dropdowns and the mobile menu;
  - Insights search and topic filter;
  - the video player and the video gallery (`src/scripts/video/`): click-to-load YouTube, the gallery's topic filter, overlay and Short takes preview loops, the film cards' hover preview (`film-preview.ts`, desktop only), the copy-link button. Loaded only on pages that show a live video;
  - the contact form;
  - the field-guide lead form and its floating card (`GuideForm.astro`, `GuidePrompt.astro`; see `docs/guide-leads.md`);
  - the interaction layer (`src/scripts/motion.ts` + `src/styles/motion.css`: scroll reveals, cursor light, magnetic CTAs; see `docs/decisions.md`, 2026-09-28). Reuse its utilities (`.glass-icon`, `.ix-card`, `.ix-light`, `data-reveal`) rather than adding one-off animations.
  - the scroll layer (`src/scripts/scroll/`: GSAP + ScrollTrigger + SplitText, Lenis smooth scrolling; see `docs/decisions.md`, 2026-09-29). It applies itself site-wide from existing hooks (`SectionHeading`, `data-reveal` groups, `.ix-card`, the hero components). New pages get it automatically; add a new *kind* of motion there, in the matching module, never inline on a page. Reveals use opacity only (never `visibility`), so content stays focusable.
  Everything else ships as static HTML.
- **Commands:**
  - `npm run dev`: local server.
  - `npm run build`: production build to `dist/`.
  - `npm run preview`: serve the build.
  - `npx astro check`: type and template check.
  Run `astro check` and `build` before every commit. Both must pass.
- **Deploy:** GitHub Actions with the official `withastro/action`, deploying to GitHub Pages on push to `main`. The custom domain `trueleansolutions.com` is attached in GitHub Pages (2026-09-29), so the site serves from the root and the workflow builds with `SITE_BASE: /`. Keep every internal link and asset going through `href()` so `base` can still change. Canonical URLs always use `https://www.trueleansolutions.com`.
- **Frontend design:** if the `frontend-design` skill is available, apply it to every visual build step.

## Target structure

```
src/
  components/    Header, Lockup, NavDropdown, MobileNav, Footer, Button, SectionHeading, SolutionHero (every /services/ hero),
                 CommonChallenges, ServiceCard, StatBlock, CaseStudyCard, StepRow, ValueCard, ReviewReel, ReviewCard,
                 ClientLogos, ClientLogoItem, CtaBand, TeamCard, ContactForm, InsightCard, TopicFilter
  layouts/       BaseLayout.astro (head, SEO, header, footer), ArticleLayout.astro
  pages/         index, about-us, services/index, services/[4 detail pages], insights/index,
                 insights/[category], insights/[slug], contact, referral-partner-program,
                 referral-faq, 404
  content/       insights/*.md
  content.config.ts
  data/          site.ts, services.ts, team.ts, testimonials.ts, clients.ts, stats.ts, nav.ts
  styles/        tokens.css, global.css
public/          brand/, team/, clients/, insights/covers/
docs/            see below
```

Every data file and every Markdown post records where its content came from, as `source: <Drive ID>` in front matter or a comment. That lets any line be traced back to a source doc.

## Pages in v1

| Route | Copy source | Reference | Notes |
|---|---|---|---|
| `/` | Home (2026-09-27) | Mock-ups 05, 06, 09, 11, 12, 13 | Fold order below |
| `/about-us/` | About Us (2026-09-27) | **Ask** | Reorder per decision 14: hero → Core Team → Advisors → What We Believe → Our Story → How We Evolved → TLS and Tech Transpire (settled: keep) → Today → CTA |
| `/services/` | Services - Overview | 09 (or 08) | Labeled **Solutions** on the site (2026-09-28). Four solutions, in the order AI & Automation (formerly Enterprise AI), Custom Software, System Integration, Technical Talent. URLs stay `/services/…` |
| `/services/enterprise-ai/` | Services - Enterprise AI | **Ask** | Wisebric partnership is approved for public use |
| `/services/meeting-intelligence/` | Hemang's brief (2026-10-02) + Services - Enterprise AI | `pages/services/meeting-intelligence/` | Product page behind "Learn More" on the Meeting Intelligence card. Not in the header menus or the footer (removed from the footer 2026-11-19: it is part of AI & Automation, not a solution of its own); linked from the AI & Automation page and `/services/`. See `docs/decisions.md` 2026-10-02 |
| `/services/ai-visibility-growth-team/` | Hemang's brief (2026-10-02) | `pages/services/ai-visibility-growth-team/` | Product page behind "Learn More" on the AI Visibility Growth Team card. Not in the header menus or the footer (removed from the footer 2026-11-19: it is part of AI & Automation, not a solution of its own); linked from the AI & Automation page and `/services/`. No pricing on the page until approved. See `docs/decisions.md` 2026-10-02 |
| `/services/software/` | Services - Custom Software Dev | **Ask** | |
| `/services/integrations/` | Services - System Integration | **Ask** | |
| `/services/technical-talent/` | Services - Technical Talent | **Ask** | |
| `/services/technology-strategy/` | Hemang's brief (2026-10-06); executive advisory redesign (2026-10-28) + Dr. Wally Potts's resume | `pages/services/technology-strategy/` | Full page since 2026-10-06 (`technology-strategy.astro`; excluded from `[solution].astro`). Since 2026-10-28 (draft, unpublished): led by advisor Dr. Wally Potts. His resume figures are a **page-scoped** exception to the six-metric rule, always credited to him, never to TLS (`src/data/advisor.ts`). TLS's own proof: the case study and Insights (reviews, logos and the FAQ removed 2026-10-28; Tali answers the questions). See `docs/decisions.md` 2026-10-28 |
| `/services/technology-strategy/advisory-qa/` | Dr. Potts's resume | None | Interview-style Q&A for AI search (in the sitemap; linked from Dr. Potts's cards since 2026-11-11). Draft pending Dr. Potts's approval. |
| `/services/cyber-security/` | Hemang's brief (2026-10-06) + the approved headline | `pages/services/cyber-security/` | Full page since 2026-10-06 (`cyber-security.astro`; excluded from `[solution].astro`). No proof to cite, so none shown. Visuals are isometric system art drawn in code (v2.3 §13: no cyber/SOC imagery). Capability lines to confirm. Mack's final changes (2026-11-02): "Protect what matters most", "The Real Risk", new methodology stages, CTA "Discuss Your Security Needs" (page only). See `docs/decisions.md` 2026-10-06 and 2026-11-02 |
| `/services/managed-it/` | Hemang's brief (2026-11-18) + partner capability research | Derive | Full page (`managed-it.astro`; excluded from `[solution].astro`). Partner-delivered, partners never named; no 24/7, SLA or response-time claims. Draft pending approval. See `docs/decisions.md` 2026-11-18 Technical-depth sections added 2026-11-18 (diagrams in `StagedFigure`; named technologies come from `src/data/tech.ts` and only `confirmed` ones show; use cases are labeled illustrative until a verified project exists): `docs/capability-matrix.md`. |
| `/services/cloud-infrastructure/` | Hemang's brief (2026-11-18) + partner capability research | Derive | Full page (`cloud-infrastructure.astro`; excluded from `[solution].astro`). Same rules as Managed IT. Draft pending approval. See `docs/decisions.md` 2026-11-18 Technical-depth sections added 2026-11-18 (diagrams in `StagedFigure`; named technologies come from `src/data/tech.ts` and only `confirmed` ones show; use cases are labeled illustrative until a verified project exists): `docs/capability-matrix.md`. |
| `/services/data-analytics/` | Hemang's brief (2026-10-15) | `pages/services/data-analytics/` | Full page since 2026-10-15 (`data-analytics.astro`; excluded from `[solution].astro`). Never publish the mock dashboard figures or the partner's industry experience as TLS claims. See `docs/decisions.md` 2026-10-15 |
| `/services/workflow-automation/` | `docs/sources.md` §5 | Derive | Short page (template `[solution].astro`) added 2026-09-28. |
| `/insights/` | Index sheet and posts | **Ask** | Explore All: every post, newest first, with Browse by Topic and search |
| `/insights/<category>/` | Same | **Ask** | perspectives, case-studies, guides, news. A category with no published posts is hidden from menus and has no page. |
| `/insights/<slug>/` | Post files | **Ask** | Article layout, related posts |
| `/insights/videos/` | Hemang's media brief (2026-12-03), Appendix A | The brief, §3 | Dark "screening room" theme on these routes only (`.theme-screening` in `VideoShell.astro`, 2026-12-04; no global token changes). The video gallery (design 2A, 2026-12-03; replaced the problem-led Theater): intro, featured film, library with a topic filter (`?topic=`), short takes, closing card. A card opens its video in an overlay. Exists only while at least one video is live. See "Videos" below and `docs/decisions.md` 2026-12-03 |
| `/insights/videos/<slug>/` | Same | Same | One page per live video (light page, the player panel inline with its poster, plays only on click, transcript, three more videos), with VideoObject JSON-LD |
| `/careers/` | The JDs in the "Website JD" folder (2026-12-09) | Derive | Every active role, each card linking to its page. Also shown as the "Open roles" section on Technical Talent (moved from Technology Strategy 2026-12-10; old  and  links there redirect). Content: `src/data/careers.ts`; never publish a JD's "ENGAGEMENT TERMS" block. In the header nav and the footer's Quick Links (before Contact Us) while a role is open, 2026-12-10. See `docs/decisions.md` 2026-12-09 |
| `/careers/<ref>/` | Same | Derive | One page per role (e.g. `/careers/jd-1025/`), "Mail Us" and "Share role", JobPosting JSON-LD. A role with `poster: true` shows its hiring poster with a download (`public/careers/posters/`, 2026-12-11). A role no longer open keeps its page as "Position closed", noindex, out of the sitemap |
| `/contact/` | Manifest meta; the form contract below | **Ask** | Form plus booking link |
| `/404` | None | **Ask** | Short, links home. UI copy only. |
| `/privacy-policy/` | Approved template | Derive | v1 (settled 2026-09-28). Generated from a standard template; **nothing ships until Himanshu approves every clause**. Draft with clearly marked placeholders for entity name, jurisdiction, and the exact contact-form data collected. |
| `/terms-of-service/` | Approved template | Derive | Same as above. |

Page `<title>` and meta description come from the `TLS: Website Pages (2026-09-27)` sheet. Every page gets an Open Graph title, description and image. The default OG image is the one the live site already uses: `https://lh3.googleusercontent.com/d/1GIBnKhaMw9o0COP_mmzSiIjK4_qqHLZv`. Download it into `public/` and do not hotlink it.

### Home fold order

1. **Hero.**
   - Copy: the H1, subcopy and both CTAs from the Home doc.
   - Art: the isometric platform with the TLS symbol and red/blue edge light (06 direction).
   - No people.
2. **Why TLS** (moved up from after What We Do, 2026-09-29).
   - Four value cards (12 layout), from the Home doc.
   - The section subhead "Consulting mindset. Lean thinking. Technical execution." is approved body copy.
3. **Common Business Challenges** (added 2026-09-29).
   - Layout and copy: the Fold 4 reference (`docs/references/pages/home/fold-4-common-challenges.png`). Copy verbatim as Hemang supplied it.
   - Four challenge cards, each linking to the solution that answers it.
   - Visual: since 2026-11-20, the same platform scene drawn in code as a 3D SVG model (`ChallengesModel.astro`), on its dark tile floor with a clean edge and no haze. The picture Hemang supplied on 2026-09-29 is kept (`VISUAL = 'image'` in `CommonChallenges.astro` brings it back). See `docs/decisions.md`.
4. **What We Do.** Four service cards with icons (09), from the Home doc's "What We Do" section. Each card links to its service page.
5. **Recent Results.** *Hidden since 2026-09-30 (Hemang): `SHOW_RESULTS = false` in `src/pages/index.astro`; set it to `true` to bring it back.*
   - The three verified stats from the Home doc (11 layout, verified numbers only).
   - Optional case-study cards linking to the three service-page case studies, using their verbatim headlines.
6. **Our Approach.** The four steps from the Home doc (01 Understanding, 02 Identifying, 03 Designing, 04 Implementing & Optimizing), in the 05 step-row layout.
7. **Clients, then testimonials** (one section since 2026-09-29). "Our Clients / Who are our clients" (heading changed from "Teams we work with", Hemang 2026-09-30) with the client logo strip (`ClientLogos`: a static row until there are 6+ real logos, then a slow marquee; twelve logos since 2026-09-30, thirteen with Foresight Food since 2026-11-17), then "What our clients say" as a continuous review reel (`ReviewReel`, since 2026-09-29: one row drifting continuously (one row since 2026-09-30), influenced by scrolling; a still grid with reduced motion). The reviews sheet, verbatim. The Excel-VBA review is Dharmesh Thakkar's (Founder, J Sterling's Wellness Spa): the sheet had it under Mayank Pujara by mistake, corrected by Hemang 2026-09-30. Brandon Jahner's review (Foresight Food, 2026-11-17) comes from his email, not the sheet, and shows no stars because he gave no rating.
8. **Closing CTA band.** "Not Sure Where to Start?" with both CTAs, in the 13 CTA band layout.

## Header, lockup, footer

- **Header.**
  - Full-width Ink Black bar, sticky.
  - Lockup at left.
  - Nav: Home, Solutions ▾, Insights ▾, About Us, Careers, Contact Us (About Us moved before Contact Us, Hemang 2026-09-30; Careers added while a role is open, Hemang 2026-12-10). Below 1240px the menu button takes over. ("Solutions" replaced "Services" as the label on 2026-09-28; see `docs/decisions.md`.)
  - Search icon, which opens Insights search.
  - One Action Red button, "Discuss Your Project" → `/contact/`.
  - Nav links are Border Gray. Hover and current page are white with a 2 px Execution Red underline.
  - Dropdowns must work by keyboard: arrow keys, Esc to close, focus returns to the trigger. On touch, a tap toggles the menu without navigating.
- **Solutions menu:** AI & Automation, Custom Software, System Integration, Technical Talent, Workflow Automation, Technology Strategy, Data & Analytics, Cybersecurity & Compliance (renamed from Cyber Security, 2026-11-18), Managed IT Services, Cloud & Infrastructure, plus "All Solutions" (10 solutions since 2026-11-18; Home lists the first four, the footer all ten). The Solutions page groups them on a five-stage lifecycle (`src/data/portfolio.ts`).
- **Insights menu.**
  - Explore All, Perspectives, Case Studies, Videos (only while a video is live, "Watch how we solve real problems.", 2026-12-03), Guides and News, each with its one-line description.
  - Browse by Topic: topics from post front matter.
  - Search.
- **Lockup.** Built from `public/brand/tls-mark.png` and live text:
  - "TLS" in white, Montserrat 800.
  - "TRUE LEAN SOLUTIONS" in Execution Red, Montserrat 700, tracked.
  - "LEAN THINKING. REAL RESULTS." in Border Gray, small caps.
  - Do not ship `tls-lockup-on-dark-reference.png`. It is a low-resolution screenshot. If a vector master is needed, ask.
- **Footer.**
  - Light (Section Gray), laid out like mock-up 13.
  - Lockup in its light-surface variant: TLS in Ink Black, name in Execution Red.
  - Tagline.
  - The positioning statement "We help organizations turn business needs into practical technology solutions."
  - Columns (since 2026-09-29, Hemang's footer reference), separated by hairlines: brand (lockup, the approved statement "Solve the Right Problem. Build the Right Solution.", positioning, social circles), Quick Links (the header's navigation, plus Videos while a video is live and Careers while a role is open), Solutions (all ten since 2026-11-18), Latest Insights (three newest posts with their covers and categories, from the Insights collection), Contact (email, phone, the "Discuss Your Project" CTA). A back-to-top button sits in the legal bar.
  - Contact column: email `success@trueleansolutions.com`, phone (941) 777-5326, LinkedIn `https://www.linkedin.com/company/108455615/`, Facebook `https://www.facebook.com/profile.php?id=61585073567371`, YouTube `https://www.youtube.com/@TLS-TrueLeanSolutions` (added 2026-11-20).
  - © with the build year computed at build time, alongside links to Privacy Policy (`/privacy-policy/`) and Terms of Service (`/terms-of-service/`).
  - No newsletter/"Stay Connected" capture in v1. The field-guide lead form is the one capture on the site (Hemang, 2026-11-21): its "Free field guide" link sits in the legal bar while `site.guideEndpoint` is set. (YouTube was out of v1 until the channel existed; its icon is in the footer since 2026-11-20.)

## Design tokens

These values come from v2.3 §11 and §18. If this list and the guide ever disagree, the guide wins; fix this file.

```css
--red:        #D94040; /* Execution Red: accents, large text, graphics, underlines, logo */
--red-text:   #C23636; /* Action Red: small red text on light, filled buttons (5.42:1 with white) */
--plum:       #873662; /* Bridge Plum: gradient midpoint, sparing accents */
--blue:       #1288CF; /* Build Blue: graphics, icons, large text, text on dark */
--blue-text:  #0E6DAD; /* Blue Text: small blue text and links on light (5.51:1) */
--bg:         #F8F8FC; /* Canvas */
--surface:    #FFFFFF;
--section:    #F0F0F7; /* Section Gray */
--ink:        #0D0D0D; /* text, header background */
--text-2:     #5A5A72;
--muted:      #94A3B8;
--border:     #E2E2EE; /* also nav text on the black header (15.1:1) */
--border-2:   #CBD5E1;
--grad:       linear-gradient(135deg, #D94040 0%, #873662 50%, #1288CF 100%);
--grad-h:     linear-gradient(90deg, #D94040, #1288CF);
--red-tint:   rgba(217, 64, 64, 0.10);  --red-edge:  rgba(217, 64, 64, 0.25);
--blue-tint:  rgba(18, 136, 207, 0.10); --blue-edge: rgba(18, 136, 207, 0.25);
--font-head:  'Montserrat', Arial, sans-serif;  /* 600, 700, 800 */
--font-body:  'Roboto', Arial, sans-serif;      /* 300, 400, 500 */
--radius: 12px; --radius-lg: 16px; --radius-xl: 24px;
--shadow:   0 2px 16px rgba(13, 13, 13, 0.07);
--shadow-m: 0 8px 32px rgba(13, 13, 13, 0.12);
/* layout: content max 1200px for full-width sections; reading width 680px;
   breakpoints ≤1024 / ≤768 / ≤480 / ≤360 */
```

Mock-up 13 uses a 1200 px section width, not the 900 px in v2.3 §18. v2.3's 900 px was the old single-column site. Use 1200 px for multi-column sections and 680 px for reading text, and log the choice in `docs/decisions.md`.

## Accessibility and quality bar

- **Contrast.** WCAG 2.2 AA contrast on every text element, per the v2.3 contrast rules. Execution Red and Build Blue are for large text only on light surfaces.
- **Structure.** One `h1` per page. Landmarks: `header`, `nav`, `main`, `footer`. A skip link. Visible focus states. `prefers-reduced-motion` respected for every animation.
- **Images.** Every image has meaningful `alt`, or `alt=""` if it is decorative. Width and height are set, and below-the-fold images are lazy.
- **Responsive.** The layout works from 360 px up with no horizontal scroll. Test at 360, 768, 1024 and 1440.
- **Before calling a page done:**
  - build it;
  - open it at all four widths;
  - check every link;
  - compare the copy line by line against its source doc.

## Videos

- **Content:** `src/content/videos/*.md`, one file per video, transcript as the body (verbatim from the media brief's Appendix A). Rules, helpers and build validation: `src/data/videos.ts`.
- **Live or pending:** an entry is live when `draft` is false and `youtubeId` holds an 11-character ID. Pending entries are hidden everywhere and listed in one build warning. The "Videos" menu item, footer link, home band, solution-page slots and case-study players all appear on their own once something is live.
- **The build fails** on a broken library: two featured entries, a featured short, a missing or duplicate method step, an entry in no playlist, an unknown solution or case study, or two entries in one playlist with the same `order`.
- **To publish a video:**
  1. On YouTube, make the video Public or Unlisted with embedding allowed.
     - Films: upload the `.srt` as English captions and set the supplied thumbnail.
     - Shorts: no caption upload and no custom thumbnail.
  2. In `src/content/videos/<slug>.md`, set `youtubeId` and `publishedAt`.
  3. Put the thumbnail at `public/og/videos/<slug>.jpg` (shorts too).
  4. Run `npx astro check` and `npm run build`, then open a PR.
- **Captions:** films load with captions forced on (`cc_load_policy=1`); shorts never do, because their captions are burned in.

## Contact form contract

Keep this mechanism exactly. It was debugged three times in Phase 1, and replacing it was rejected each time.

- **Endpoint** (public, not a secret):
  `https://script.google.com/macros/s/AKfycbwPf3eXxyOC_5e9vMMX6bhX8cevN5j9ZHwdvsj36FzzrldTgMCnvH4GhP3LCSPjc7ZcTg/exec`
- **Method.** `POST` with a `URLSearchParams` body. Never JSON: JSON triggers a CORS preflight that Apps Script does not answer.
- **Fire-and-forget.** Call `fetch(url, { method: 'POST', body: params }).catch(() => {})`, then show success. Apps Script answers with a redirect the page cannot read.
- **Fields,** with these exact names:
  - `name` (required)
  - `email` (required)
  - `phone` (optional)
  - `company` (required)
  - `challenge` (required, max 1000 characters, live counter)
  - `timeline` (required select: "As soon as possible", "Within 1–3 months", "Within 3–6 months", "Just exploring for now")
  - `submitted` (ISO timestamp, set by script)
  - `form_ts` (hidden; `Date.now()` when the page loaded, set by script; spam time trap, 2026-11-18)
- **Honeypot.** A visually hidden `website` input. If it is filled, show success and send nothing. It is also sent (empty) with every real submission, so the Apps Script can check it.
- **Server-side spam check** (Hemang, 2026-11-18; lives in the Apps Script, not this repo). It treats a submission as spam, returns the normal success response and sends no email when: `website` is filled; `form_ts` is missing or not a number; `submitted` is under 3 seconds after `form_ts` (both from the visitor's clock); or `form_ts` is over 7 days old by the server's clock, with leeway for clock skew. It strips `website` and `form_ts` from the email. Change the script only via Manage deployments → Edit → New version, so the URL stays the same.
- **Status panels.** The success panel uses `role="status"` and the error panel uses `role="alert"`. A `<noscript>` note gives the email address.
- **Booking link** ("Book a call"): `https://techtranspire.zohobookings.com/#/4733816000000230048`, Mack's Zoho Bookings page (Hemang, 2026-11-13; replaced the Google Calendar link). Defined once as `site.booking`. Calls are 30 minutes at most, set on the Zoho Bookings service.

## Workflow

- Work on short-lived branches and open a PR to `main`. `main` deploys.
- Commit in small, demoable steps. Himanshu reviews every few hours.
- Record deliberately temporary choices in `docs/decisions.md`. That includes every page built without a reference image.
- Keep `docs/references/README.md` current when references are added.
- Out of scope for v1:
  - (Tali, the site assistant, is now **live**, brought forward from v1.1 by Hemang on 2026-10-05 — see `docs/tali.md`.)
  - newsletter / "Stay Connected" capture (dropped 2026-09-28; the field-guide lead form, added 2026-11-21, is a guide request and not a newsletter);
  - dark mode;
  - **Referral Partner Program / FAQ pages (dropped 2026-09-28** — handled externally at akhani.us, the referral partner portal).
  - (Privacy Policy and Terms of Service are now **in** v1 — see the Pages table.)
  - (A common challenges fold is now **in** v1, on Home, from the Fold 4 reference, not mock-up 10 — see the Home fold order, 2026-09-29.)
  - (An Insights authoring workflow / CMS is being chosen — see `docs/decisions.md`.)

## First session checklist

1. Read this file, `docs/project-history.md`, `docs/brand/TLS_Brand_Guide_v2.3.md`, `docs/sources.md` and `docs/references/README.md`.
2. Confirm that Drive fetches work by pulling one doc. Stop if they do not.
3. Batch your questions into one message:
   - the open questions in the project history;
   - dependencies you propose;
   - the reference images you need first.
4. Scaffold Astro, the tokens, the base layout, the header and the footer. Build Home against its mock-ups.
5. Import the content: pages, data files, the 14 posts, team photos, client logos and covers, each traced to its source ID.
6. Build the remaining pages one at a time, asking for each page's reference image before its layout.
7. Before handing the base to Himanshu, run `astro check` and `build`, and check every page at 360, 768, 1024 and 1440 px.
