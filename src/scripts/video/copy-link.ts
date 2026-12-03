/**
 * "Copy link to this video" buttons (VideoMeta.astro). The label swaps to
 * "Link copied" for two seconds (CSS, [data-copied]) while the button keeps
 * its size, so nothing around it moves. The accessible name stays fixed, so
 * the block's live region says it. Without clipboard access, the URL under
 * the buttons is selected instead, to copy by hand.
 */
const timers = new WeakMap<HTMLElement, { reset: number; announce: number }>();

/** Back to the resting label (also when the button starts standing for another video). */
export function resetCopied(btn: HTMLElement): void {
  const t = timers.get(btn);
  if (t) {
    window.clearTimeout(t.reset);
    window.clearTimeout(t.announce);
  }
  btn.removeAttribute('data-copied');
  btn.style.minWidth = '';
  btn.style.minHeight = '';
}

let ready = false;
export function initCopyLinks(): void {
  if (ready) return;
  ready = true;
  document.addEventListener('click', async (e) => {
    const btn = (e.target as Element | null)?.closest<HTMLElement>('[data-copy-link]');
    if (!btn) return;
    const meta = btn.closest<HTMLElement>('[data-video-meta]');
    const live = meta?.querySelector<HTMLElement>('[data-copy-live]');
    const url = btn.dataset.url ?? '';
    let copied = false;
    try {
      await navigator.clipboard.writeText(url);
      copied = true;
    } catch {
      const urlText = meta?.querySelector<HTMLElement>('[data-meta-url]');
      if (!urlText || url !== btn.dataset.url) return;
      const range = document.createRange();
      range.selectNodeContents(urlText);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
    }
    // Another video took the button over while the clipboard answered.
    if (!copied || url !== btn.dataset.url) return;
    if (!btn.hasAttribute('data-copied')) {
      const r = btn.getBoundingClientRect();
      btn.style.minWidth = `${r.width}px`;
      btn.style.minHeight = `${r.height}px`;
    }
    btn.setAttribute('data-copied', '');
    const t = timers.get(btn) ?? { reset: 0, announce: 0 };
    window.clearTimeout(t.reset);
    window.clearTimeout(t.announce);
    // Clearing the region first makes a second copy announce too.
    if (live) {
      live.textContent = '';
      t.announce = window.setTimeout(() => (live.textContent = 'Link copied'), 60);
    }
    t.reset = window.setTimeout(() => resetCopied(btn), 2000);
    timers.set(btn, t);
  });
}
