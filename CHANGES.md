# Video Theater: changes

Every file added or modified by the Video Theater work (build, go-live, final-fix and design-2B passes, 2026-12-03), checked against the original `TLS-Website-main.zip`. `package.json` and `package-lock.json` are unchanged: no dependency was added.

## Added

```
CHANGES.md
docs/screenshots/video-gallery-2a/gallery-all-1440.png
docs/screenshots/video-gallery-2a/gallery-all-375.png
docs/screenshots/video-gallery-2a/gallery-method-1440.png
docs/screenshots/video-gallery-2a/gallery-method-375.png
docs/screenshots/video-gallery-2a/overlay-film-1440.png
docs/screenshots/video-gallery-2a/overlay-film-375.png
docs/screenshots/video-gallery-2a/overlay-short-1440.png
docs/screenshots/video-gallery-2a/overlay-short-375.png
docs/screenshots/video-gallery-2a/page-film-1440.png
docs/screenshots/video-gallery-2a/page-film-375.png
docs/screenshots/video-gallery-2a/page-short-1440.png
docs/screenshots/video-gallery-2a/page-short-375.png
docs/screenshots/video-theater/case-studies-listing-1440.png
docs/screenshots/video-theater/case-studies-listing-375.png
docs/screenshots/video-theater/case-study-1440.png
docs/screenshots/video-theater/case-study-375.png
docs/screenshots/video-theater/home-band-1440.png
docs/screenshots/video-theater/home-band-375.png
docs/screenshots/video-theater/software-1440.png
docs/screenshots/video-theater/software-375.png
docs/screenshots/video-theater/theater-1440.png
docs/screenshots/video-theater/theater-375.png
docs/screenshots/video-theater/match-2b/after-1440-cta.png
docs/screenshots/video-theater/match-2b/after-1440-player-meta.png
docs/screenshots/video-theater/match-2b/after-1440.png
docs/screenshots/video-theater/match-2b/after-375-cta.png
docs/screenshots/video-theater/match-2b/after-375-player-meta.png
docs/screenshots/video-theater/match-2b/after-375.png
docs/screenshots/video-theater/match-2b/before-1440-cta.png
docs/screenshots/video-theater/match-2b/before-1440-player-meta.png
docs/screenshots/video-theater/match-2b/before-1440.png
docs/screenshots/video-theater/match-2b/before-375-cta.png
docs/screenshots/video-theater/match-2b/before-375-player-meta.png
docs/screenshots/video-theater/match-2b/before-375.png
public/og/videos/ai-automation.jpg
public/og/videos/commission-cascade.jpg
public/og/videos/custom-software.jpg
public/og/videos/disconnected-systems.jpg
public/og/videos/ep-designing.jpg
public/og/videos/ep-identifying.jpg
public/og/videos/ep-implementing.jpg
public/og/videos/ep-understanding.jpg
public/og/videos/inefficient-processes.jpg
public/og/videos/scaling-teams.jpg
public/og/videos/six-account-tiers.jpg
public/og/videos/solve-the-right-problem.jpg
public/og/videos/system-integration.jpg
public/og/videos/technical-talent.jpg
public/og/videos/underutilized-technology.jpg
public/og/videos/why-tls.jpg
public/og/videos/workflow-automation.jpg
src/components/video/CaseStudyVideo.astro
src/components/video/HomeVideoBand.astro
src/components/video/LightLines.astro
src/components/video/SolutionVideo.astro
src/components/video/VideoCard.astro
src/components/video/VideoCta.astro
src/components/video/VideoDetail.astro
src/components/video/VideoGallery.astro
src/components/video/VideoMeta.astro
src/components/video/VideoPlayer.astro
src/components/video/VideoShell.astro
src/content/videos/ai-automation.md
src/content/videos/commission-cascade.md
src/content/videos/custom-software.md
src/content/videos/disconnected-systems.md
src/content/videos/ep-designing.md
src/content/videos/ep-identifying.md
src/content/videos/ep-implementing.md
src/content/videos/ep-understanding.md
src/content/videos/inefficient-processes.md
src/content/videos/scaling-teams.md
src/content/videos/six-account-tiers.md
src/content/videos/solve-the-right-problem.md
src/content/videos/system-integration.md
src/content/videos/technical-talent.md
src/content/videos/underutilized-technology.md
src/content/videos/why-tls.md
src/content/videos/workflow-automation.md
src/data/videos.ts
src/pages/insights/videos/[...slug].astro
src/scripts/video/inline-video.ts
src/scripts/video/copy-link.ts
src/scripts/video/player.ts
src/scripts/video/video-gallery.ts
src/scripts/video/video-page.ts
```

## Modified

```
.gitignore
CLAUDE.md
docs/decisions.md
src/components/Button.astro
src/components/Footer.astro
src/components/GuidePrompt.astro
src/components/Header.astro
src/components/InsightCard.astro
src/content.config.ts
src/data/nav.ts
src/layouts/ArticleLayout.astro
src/pages/index.astro
src/pages/services/[solution].astro
src/pages/services/cloud-infrastructure.astro
src/pages/services/cyber-security.astro
src/pages/services/data-analytics.astro
src/pages/services/enterprise-ai.astro
src/pages/services/integrations.astro
src/pages/services/managed-it.astro
src/pages/services/software.astro
src/pages/services/technical-talent.astro
src/pages/services/technology-strategy.astro
src/scripts/tali/ui.ts
src/styles/global.css
src/styles/tokens.css
```

---

## PR description

### Video Theater: Insights › Videos

Adds the TLS media section from the media brief: a problem-led Video Theater and the 17 videos, now Public on the TLS YouTube channel.

**What it adds**

- **`/insights/videos/`, the theater.** Visitors pick a problem ("What's slowing you down?"), and its films play on the stage, with an episode list, the transcript and a shareable link. Below it, the four method episodes and a closing call to action.
- **A page per video,** `/insights/videos/<slug>/`, with its own preview image (the supplied thumbnail) and VideoObject structured data that includes the transcript. `?p=<problem>` opens the theater on a playlist.
- **Home:** a featured film band between Our Approach and the clients, playing V01 inline.
- **Solution pages:** a video slot on Custom Software, System Integration, Workflow Automation, AI & Automation and Technical Talent. The other five solution pages have no video yet, so they show nothing.
- **Case studies:** the walkthrough video at the top of both case studies, and a "Watch" badge on their cards.
- **Navigation:** "Videos" in the Insights menu (after Case Studies) and in the footer quick links.

**How it behaves**

- Posters are HTML and CSS, so no page contacts YouTube until a visitor clicks play. The player then loads from `youtube-nocookie.com`, inline, never in a pop-up, and only one at a time per page.
- Nothing plays on its own. A video's own page, like the theater, shows the poster and loads the player only when the visitor clicks play.
- Films load with captions on. Shorts don't force captions, because theirs are burned in.
- Tali and the field-guide tab step aside while a video plays and come back afterwards. The guide offer never opens on video pages.
- Content lives in `src/content/videos/*.md`. A video without a YouTube ID stays hidden everywhere. The build fails on a broken library (two featured videos, a duplicate method step, an unknown solution page, and so on).
- No video files are in the repo, and `.gitignore` blocks them.

**How to test**

1. `npx astro check` (0 errors) and `npm run build` (no warnings).
2. `npm run preview`, then:
   - `/`: the band sits between "We don't start with technology…" and "Who are our clients"; "Watch the film" plays V01 in place.
   - `/insights/videos/`: switch problems and episodes; the address bar and "Now playing" follow. All four method cards play.
   - `/insights/videos/inefficient-processes/`: opens on the Inefficient processes playlist, episode 3 of 3, poster shown; nothing loads from YouTube until you click play.
   - `/services/software/`: the video slot. `/services/managed-it/`: none.
   - `/insights/case-studies/`: "Watch" badges; open a case study for the walkthrough.
3. While a video plays, Tali's button is hidden; switch videos and it returns.

**Screenshots** (1440 px and 375 px)

| | 1440 | 375 |
|---|---|---|
| Theater | ![](docs/screenshots/video-theater/theater-1440.png) | ![](docs/screenshots/video-theater/theater-375.png) |
| Home band | ![](docs/screenshots/video-theater/home-band-1440.png) | ![](docs/screenshots/video-theater/home-band-375.png) |
| Custom Software | ![](docs/screenshots/video-theater/software-1440.png) | ![](docs/screenshots/video-theater/software-375.png) |
| Case study | ![](docs/screenshots/video-theater/case-study-1440.png) | ![](docs/screenshots/video-theater/case-study-375.png) |
| Case Studies listing | ![](docs/screenshots/video-theater/case-studies-listing-1440.png) | ![](docs/screenshots/video-theater/case-studies-listing-375.png) |

**Final fixes**

- Thumbnails: all 17 replaced with corrected versions whose tagline reads "LEAN THINKING. REAL RESULTS." (same names, 1280x720).
- Field-guide tab (`src/components/GuidePrompt.astro`): while hidden it is now `display: none`, `visibility: hidden`, `pointer-events: none` and `inert`, so it no longer catches clicks at the bottom-left or takes keyboard focus; shown, it looks and behaves as before.
- Shorts captions: the automatic captions were deleted on YouTube for the four shorts, so only their burned-in captions show.

**Approved design 2B** (`src/components/video/VideoTheater.astro`, `src/scripts/tali/ui.ts`)

- The title under the player is now a small caption (Montserrat 700, 22px, 18px on phones, two lines at most), with tighter spacing, so the meta block is shorter; the big title stays on the player.
- The closing "Didn't see your problem?" band is a two-column row (text left, both buttons right), stacked on phones, without the separate email link.
- Tali shows only its launcher on the Video Theater and video pages (no greeting or scroll bubble); every other page is unchanged.
- The four method cards show as one even row with a single fade, and no animation with reduced motion.
- Screenshots before and after: `docs/screenshots/video-theater/match-2b/`.

**Last two changes** (`src/components/video/VideoTheater.astro`, `src/scripts/video/video-theater.ts`, `src/pages/insights/videos/[...slug].astro`)

- Phone label: below 480px the copy button under the player reads "Copy link" (480px and up: "Copy link to this video"). Its accessible name is "Copy link to this video" at every width. On phones both buttons use 14px text and slightly tighter padding, so they sit in one row at 375px (they wrap, without overflow, at 360px and below). After copying, the button still shows "Link copied" for 2 seconds, now at the same width (on phones the link icon steps aside for those 2 seconds), so the row never jumps; it is also announced to screen readers, every time.
- No autoplay on video pages: `/insights/videos/<slug>/` and `?p=` links select the right video and playlist and show the poster, exactly like the theater. The player (same `youtube-nocookie.com` parameters, `autoplay=1` only because the click started it) loads on click; nothing is requested from YouTube before that.

**Gallery design 2A** (replaces the Theater layout on `/insights/videos/`)

Files, this pass:

- Added: `src/components/video/VideoGallery.astro`, `VideoDetail.astro`, `VideoShell.astro`, `VideoCard.astro`, `VideoMeta.astro`, `VideoCta.astro`; `src/scripts/video/video-gallery.ts`, `video-page.ts`, `copy-link.ts`; `docs/screenshots/video-gallery-2a/` (12 screenshots).
- Removed: `src/components/video/VideoTheater.astro`, `src/scripts/video/video-theater.ts` (the problem picker, episode list, method band and dark closing band, with their styles and script).
- Changed: `src/pages/insights/videos/[...slug].astro`, `src/data/videos.ts` (gallery collections; theater-only helpers removed), `src/styles/global.css` and `src/components/GuidePrompt.astro` (Tali and the field-guide tab also hide while the overlay is open), `CLAUDE.md`, `docs/decisions.md`.
- Unchanged: the video content, YouTube IDs, thumbnails, transcripts, VideoObject data, the homepage band, the solution-page slots, the case-study players and `player.ts`.

What it does:

- `/insights/videos/` is a light gallery: intro, featured film, library (12 cards, filter chips kept in `?topic=`), short takes (with "All" only) and a closing card.
- A card, the featured poster or "Watch the film" opens the video in an overlay. The YouTube player loads at that click and is removed on close. The address bar shows `/insights/videos/<slug>/` while it is open; close, Esc, a backdrop click or Back return to the gallery with the same filter, and focus returns to the card.
- `/insights/videos/<slug>/` is restyled to match: the same panel inline with its poster (no autoplay), the transcript collapsed, three more videos, the closing card. Old `?p=` links open the page normally.

How to test: `npm run preview`, open `/insights/videos/`, use the chips, open a film and a short, press Esc, use Back; open `/insights/videos/solve-the-right-problem/` and confirm nothing loads from YouTube until play is clicked.

**Gallery cards: one play button** (`src/components/video/VideoCard.astro`)

- Every thumbnail already has a play button drawn into the image, so the card showed two. The card's own button now sits exactly on the built-in one (left 75.78%, top 31.94%, width 15.625% of the thumbnail, fill `#C13735`) and carries the hover and keyboard-focus state. The old bottom-right button is gone. Applies to the library cards and the "More videos" cards; nothing else shows the JPG.
- Before and after close-ups: `docs/screenshots/video-gallery-2a/play-button/`.

**Short takes: real frames, silent preview loops, hover and focus animation**

Files, this pass:

- Added: `public/videos/previews/<slug>.jpg`, `.webm`, `.mp4` for `inefficient-processes`, `disconnected-systems`, `scaling-teams` and `underutilized-technology` (twelve files; each loop is 6 seconds, 540 x 960, 24 fps, no audio track, 47 to 180 KB); `docs/screenshots/video-gallery-2a/short-takes/` (seven screenshots and `hover.webm`).
- Changed: `src/components/video/VideoGallery.astro` (card markup and styles), `src/scripts/video/video-gallery.ts` (loop playback rules), `src/data/videos.ts` (`previewFor()`), `src/components/video/VideoPlayer.astro` and `VideoDetail.astro` (a short's page shows its real frame before the click), `.gitignore` (lets the preview loops into the repo), `CLAUDE.md`, `docs/decisions.md`.
- No npm package added. The loops were cut with ffmpeg from the 9:16 masters, starting 2.0 s in.

What it does:

- Each Short takes card shows a real frame of its short and, once the card is on screen, a silent 6-second loop. The card is still one link that opens the player; the full short still plays from YouTube.
- Nothing is downloaded until a card is at least 35% on screen. Posters only (no video request at all) with reduced motion, Save-Data or a 2G connection. Loops pause when the tab is hidden and while the player is open.
- Hover and keyboard focus look the same: the card lifts, its border turns red, the play button opens into "Watch · 0:21" and the summary slides open under the title, while the other three cards dim. On touch screens the label and summary are always shown. With reduced motion only the border, label and summary change.

How to test: `npm run preview`, open `/insights/videos/`, scroll to Short takes, hover and Tab across the four cards, open one and close it.

**Film cards: hover animation and hover-only preview (desktop and laptop only)**

Files, this pass:

- Added: `src/scripts/video/film-preview.ts`; `public/videos/previews/<slug>.webm` and `.mp4` for the thirteen films (26 files, 26 to 41 KB each, 5 seconds, 640 x 360, 24 fps, no audio); `docs/screenshots/video-gallery-2a/hover-films.webm`, `film-card-hover-1440.png`, `film-card-focus-1440.png`, `film-cards-touch-375.png`, `film-cards-touch-768.png`.
- Changed: `src/components/video/VideoCard.astro` (hover styles, the arrow after the duration, the clip paths), `VideoPlayer.astro` (optional `hoverCard`), `SolutionVideo.astro` and `CaseStudyVideo.astro` (turn it on), `src/data/videos.ts` (`filmPreviewFor()`).
- No npm package added.

What it does:

- With a mouse, on a viewport 1024px or wider: a film card lifts, gets a red border and shadow, its thumbnail zooms a little, the play button grows and brightens, the title changes color and an arrow slides in after the duration. The other cards of the same grid step back. Keyboard focus looks the same.
- After the pointer rests on a card for 250 ms, a silent 5-second clip fades in over the thumbnail (under the play button) and is removed when the pointer leaves. One at a time; a click, the player overlay, a hidden tab or a window narrowed below 1024px stops it. Keyboard focus never starts one.
- No `<video>` is in the page at load and nothing is requested until that hover. Never with reduced motion, Save-Data or a 2G connection.
- Phones, tablets and touch screens get the card as it was: still thumbnail, no animation, no clip request.
- The solution-page and case-study players have no thumbnail or card body, so they get the parts that apply: the lift, border, play button and the hover preview over the drawn poster, until play is clicked.

**Dark "screening room" theme (video pages only)**

Files, this pass:

- Changed: `src/components/video/VideoShell.astro` (the `.theme-screening` class and its tokens), `VideoGallery.astro`, `VideoDetail.astro`, `VideoCard.astro`, `VideoCta.astro`, `VideoMeta.astro` (colors now read the shell's tokens).
- Added: `docs/screenshots/video-gallery-2a/dark-theme/` (ten screenshots). The Short takes screenshots were retaken on the dark page; the older gallery and play-button screenshots still show the light page.
- No global token changed. `/`, `/services/software/` and `/insights/` are pixel-identical before and after at 1440 and 375.

What it does:

- `/insights/videos/` and every `/insights/videos/<slug>/` page are dark: page `#0B0B10`, cards and panels `#15151D` with a `#24242E` border, white headings, `#C9C9D6` text, `#8A8AA0` meta, `#FF6B6B` accents, one soft glow behind the gallery intro. Header, footer and the player overlay are unchanged.
- The theme is one class on the video pages' wrapper. Remove `theme-screening` in `VideoShell.astro` and the pages are light again.

How to test: `npm run preview`, open `/insights/videos/` on a desktop, hover and Tab across the library, open a video page, then open `/` and `/insights/` to see they are unchanged.

- Dark theme follow-up: the page behind the wrapper is dark too on the video routes (`bodyClass` on `BaseLayout.astro`, set by `src/pages/insights/videos/[...slug].astro`), and the theme also overrides `--bg` and `--ink` inside the wrapper. The `dark-theme/` screenshots were retaken from the dev server.

**Glass cards on the video pages** (`src/components/video/VideoShell.astro` tokens; `VideoCard.astro`, `VideoGallery.astro`, `VideoCta.astro`, `VideoDetail.astro`, `VideoMeta.astro` read them)

- Inside the dark theme, the film cards, the featured card, the closing card, the transcript panel and the video-page panel are glass: a translucent sheet with a lit top edge and a soft shadow, frosting what is behind it (`backdrop-filter`). CSS only: no script, no package. The player overlay and the Short takes band are unchanged.
- With "reduce transparency" set, the cards fall back to the solid `#15151D` surfaces.
- The `dark-theme/` screenshots were retaken.
- Glass follow-up: the backdrop blur is now only on the featured card and the closing card. Film cards, the transcript and the video panel keep the lit edge and the translucency without it. With "reduce transparency" every card falls back to solid `#15151D` with a `#24242E` border and no blur (`1440-reduced-transparency.png` in `dark-theme/`).
