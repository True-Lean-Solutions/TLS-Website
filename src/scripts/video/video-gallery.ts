/**
 * The video gallery (/insights/videos/, design 2A; markup: VideoGallery.astro).
 *
 *  - Topic filter: the chips show one collection of the library (and hide
 *    the short takes unless "All" is on). The choice is kept in ?topic=, so a
 *    filtered view can be linked, and read back on load.
 *  - Overlay: a card, the featured poster or "Watch the film" opens its
 *    video in a modal <dialog>. The YouTube player (player.ts) is created
 *    then, by that click, and removed on close: one player at most, nothing
 *    loaded before. While it is open the address bar shows the video's own
 *    URL (history.pushState); closing, Esc, a backdrop click or Back returns
 *    to the gallery with the same filter, and focus returns to the opener.
 *
 *  - Short takes previews: each card holds a short, silent, looping clip of
 *    its video (self-hosted, preload="none"). A clip plays only while its
 *    card is on screen, the tab is visible and the overlay is closed; never
 *    with reduced motion, data saver or a 2g connection (the poster stays).
 *
 * Without this script the cards are plain links to each video's page.
 */
import { initPlayers, play, stop } from './player';
import { initCopyLinks, resetCopied } from './copy-link';

const root = document.querySelector<HTMLElement>('[data-video-gallery]');
if (root) init(root);

function init(root: HTMLElement) {
  initPlayers();
  initCopyLinks();
  const indexUrl = root.dataset.index ?? location.pathname;

  // ---- Topic filter
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-topic]')];
  const items = [...root.querySelectorAll<HTMLElement>('[data-library] > [data-collection]')];
  const shorts = root.querySelector<HTMLElement>('[data-shorts]');
  const filterLive = root.querySelector<HTMLElement>('[data-filter-live]');
  const topics = chips.map((c) => c.dataset.topic!);

  const topicInUrl = () => {
    const t = new URLSearchParams(location.search).get('topic');
    return t && topics.includes(t) ? t : 'all';
  };

  function applyTopic(topic: string, opts: { url?: boolean; announce?: boolean } = {}) {
    let shown = 0;
    for (const c of chips) c.setAttribute('aria-pressed', String(c.dataset.topic === topic));
    for (const li of items) {
      li.hidden = topic !== 'all' && li.dataset.collection !== topic;
      if (!li.hidden) shown++;
    }
    if (shorts) shorts.hidden = topic !== 'all';
    if (opts.announce && filterLive) filterLive.textContent = `Showing ${shown} ${shown === 1 ? 'video' : 'videos'}`;
    if (opts.url) {
      try {
        history.replaceState(history.state, '', topic === 'all' ? indexUrl : `${indexUrl}?topic=${encodeURIComponent(topic)}`);
      } catch {
        /* file:// or sandboxed: the filter still works */
      }
    }
  }
  for (const c of chips) c.addEventListener('click', () => applyTopic(c.dataset.topic!, { url: true, announce: true }));
  applyTopic(topicInUrl());

  // ---- Short takes previews
  const clips = [...root.querySelectorAll<HTMLVideoElement>('[data-short-preview]')];
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const clipsAllowed =
    clips.length > 0 &&
    'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    !conn?.saveData &&
    !/(^|-)2g$/.test(conn?.effectiveType ?? '');
  const onScreen = new Set<HTMLVideoElement>();
  let overlayOpen = false;
  /** Play the clips that should be playing; pause the rest. */
  function syncClips() {
    if (!clipsAllowed) return;
    for (const clip of clips) {
      if (onScreen.has(clip) && !document.hidden && !overlayOpen) {
        // Autoplay refused: the poster stays, and that is fine.
        clip.play().catch(() => {});
      } else if (!clip.paused) clip.pause();
    }
  }
  if (clipsAllowed) {
    // Each card is watched on its own, so a sideways-scrolling row on phones
    // plays only the cards in view. Nothing downloads before that.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const clip = e.target.querySelector<HTMLVideoElement>('[data-short-preview]');
          if (!clip) continue;
          if (e.isIntersecting && e.intersectionRatio >= 0.35) onScreen.add(clip);
          else onScreen.delete(clip);
        }
        syncClips();
      },
      { threshold: [0, 0.35] }
    );
    for (const clip of clips) io.observe(clip.closest('.vg-short') ?? clip);
    document.addEventListener('visibilitychange', syncClips);
  }

  // ---- Overlay
  const dlg = root.querySelector<HTMLDialogElement>('[data-video-overlay]');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  const sheet = dlg.querySelector<HTMLElement>('[data-overlay-sheet]')!;
  const panel = dlg.querySelector<HTMLElement>('[data-overlay-panel]')!;
  const player = dlg.querySelector<HTMLElement>('#vg-overlay-player')!;
  const copyBtn = dlg.querySelector<HTMLElement>('[data-copy-link]')!;
  const set = (sel: string, text: string) => {
    dlg.querySelector<HTMLElement>(sel)!.textContent = text;
  };
  const pageTitle = document.title;
  let opener: HTMLElement | null = null;

  const openerFor = (slug: string) =>
    root.querySelector<HTMLAnchorElement>(`[data-open-video][data-slug="${CSS.escape(slug)}"]`);

  function open(from: HTMLAnchorElement, opts: { push: boolean }) {
    const d = from.dataset;
    const format = d.format === 'short' ? 'short' : 'film';
    resetCopied(copyBtn);
    sheet.dataset.format = format;
    panel.dataset.format = format;
    player.dataset.format = format;
    player.dataset.videoSlug = d.slug ?? '';
    player.dataset.youtubeId = d.youtubeId ?? '';
    player.dataset.title = d.title ?? '';
    set('[data-meta-label]', d.collectionLabel ?? '');
    set('[data-meta-title]', d.title ?? '');
    set('[data-meta-summary]', d.summary ?? '');
    set('[data-meta-url]', d.canonical ?? '');
    copyBtn.dataset.url = d.canonical ?? '';

    if (!dlg!.open) {
      opener = from;
      // Lock the page behind, keeping its width when the scrollbar goes.
      const bar = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.paddingRight = bar > 0 ? `${bar}px` : '';
      document.documentElement.classList.add('video-open');
      document.body.classList.add('video-open');
      overlayOpen = true;
      syncClips();
      dlg!.showModal(); // focus moves in and is trapped; the page behind is inert
      dlg!.scrollTop = 0;
    }
    // The player loads now: this is the visitor's click.
    play(player);
    document.title = `${d.title}${root.dataset.titleSuffix ?? ''}`;
    if (opts.push) {
      try {
        history.pushState({ video: d.slug }, '', from.href);
      } catch {
        /* file:// or sandboxed: the overlay still works */
      }
    }
  }

  function close(opts: { fromHistory?: boolean } = {}) {
    if (!dlg!.open) return;
    stop(); // removes the iframe
    player.dataset.state = 'idle';
    player.querySelector('.vp-error')?.remove();
    resetCopied(copyBtn);
    dlg!.close();
    overlayOpen = false;
    syncClips();
    document.documentElement.classList.remove('video-open');
    document.documentElement.style.paddingRight = '';
    document.body.classList.remove('video-open');
    document.title = pageTitle;
    // Back to the gallery URL (same filter), unless Back already took us there.
    if (!opts.fromHistory && history.state?.video) history.back();
    opener?.focus({ preventScroll: true });
    opener = null;
  }

  root.addEventListener('click', (e) => {
    const me = e as MouseEvent;
    const from = (e.target as Element).closest<HTMLAnchorElement>('[data-open-video]');
    // Modified clicks keep their meaning (new tab, download...).
    if (!from || me.metaKey || me.ctrlKey || me.shiftKey || me.altKey || me.button > 0) return;
    e.preventDefault();
    open(from, { push: true });
  });

  dlg.addEventListener('click', (e) => {
    const t = e.target as Element;
    // The backdrop is the dialog itself, plus the empty strip beside the close button.
    if (t === dlg || t === sheet || t.matches('[data-overlay-bar]') || t.closest('[data-overlay-close]')) close();
  });
  // Esc: close our way, so the player and the URL are handled.
  dlg.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });

  // Back and Forward. A state with a video is the overlay; anything else is the gallery.
  window.addEventListener('popstate', (e) => {
    const slug = (e.state as { video?: string } | null)?.video;
    const from = slug ? openerFor(slug) : null;
    if (from) open(from, { push: false });
    else {
      close({ fromHistory: true });
      applyTopic(topicInUrl());
    }
  });
}
