/**
 * Hover-only previews on 16:9 film cards and inline film posters
 * (desktop and laptop only: a fine pointer that can hover, viewport 1024px+).
 *
 * No <video> is in the page at load. After the pointer has rested on a card
 * for 250ms, a short, silent, looping clip (self-hosted, public/videos/previews/)
 * is put over the thumbnail and fades in once it is playing; it is removed
 * when the pointer leaves. One preview at a time. Never with reduced motion,
 * data saver or a 2g connection, never from keyboard focus, and never on
 * phones or tablets, where nothing here runs and no clip is requested.
 *
 * A host is any element with data-film-preview-webm / -mp4; the clip goes
 * into its [data-film-preview-frame], under the play button.
 */
const desktop = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
const allowed = () =>
  desktop.matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
  !conn?.saveData &&
  !/(^|-)2g$/.test(conn?.effectiveType ?? '');

const REST_MS = 250;
const FADE_IN = 300;
const FADE_OUT = 250;

let timer = 0;
let pending: HTMLElement | null = null;
let current: { host: HTMLElement; video: HTMLVideoElement } | null = null;

function cancelPending() {
  window.clearTimeout(timer);
  pending = null;
}

function remove(video: HTMLVideoElement) {
  video.pause();
  // Drop the sources so the download stops too.
  video.replaceChildren();
  video.removeAttribute('src');
  video.load();
  video.remove();
}

/** Stop the running preview; `now` skips the fade (overlay, click, resize). */
function stopPreview(now = false) {
  cancelPending();
  if (!current) return;
  const { video } = current;
  current = null;
  if (now) return remove(video);
  video.style.transition = `opacity ${FADE_OUT}ms ease`;
  video.style.opacity = '0';
  window.setTimeout(() => remove(video), FADE_OUT);
}

function start(host: HTMLElement) {
  const frame = host.querySelector<HTMLElement>('[data-film-preview-frame]');
  const { filmPreviewWebm: webm, filmPreviewMp4: mp4 } = host.dataset;
  if (!frame || !webm || !mp4 || !allowed() || !host.matches(':hover')) return;
  // An inline player that is already playing has no poster to preview over.
  if (host.dataset.state && host.dataset.state !== 'idle') return;
  stopPreview(true);

  const video = document.createElement('video');
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('aria-hidden', 'true');
  video.tabIndex = -1;
  video.disablePictureInPicture = true;
  video.style.cssText =
    'position:absolute;inset:0;z-index:1;width:100%;height:100%;object-fit:cover;opacity:0;pointer-events:none;border-radius:inherit;';
  for (const [src, type] of [
    [webm, 'video/webm'],
    [mp4, 'video/mp4'],
  ]) {
    const s = document.createElement('source');
    s.src = src;
    s.type = type;
    video.append(s);
  }
  // The thumbnail stays visible until the clip is really playing.
  video.addEventListener(
    'playing',
    () => {
      video.style.transition = `opacity ${FADE_IN}ms ease`;
      video.style.opacity = '1';
    },
    { once: true }
  );
  frame.prepend(video);
  current = { host, video };
  video.play().catch(() => {
    /* refused: the thumbnail stays */
  });
}

function onEnter(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || !allowed()) return;
  const host = e.currentTarget as HTMLElement;
  if (current?.host === host) return;
  cancelPending();
  pending = host;
  timer = window.setTimeout(() => {
    pending = null;
    start(host);
  }, REST_MS);
}

function onLeave(e: PointerEvent) {
  const host = e.currentTarget as HTMLElement;
  if (pending === host) cancelPending();
  if (current?.host === host) stopPreview();
}

let wired = false;
function wire() {
  if (wired || !desktop.matches) return;
  wired = true;
  for (const host of document.querySelectorAll<HTMLElement>('[data-film-preview-webm]')) {
    host.addEventListener('pointerenter', onEnter);
    host.addEventListener('pointerleave', onLeave);
  }
  // A click opens the player (overlay, inline or the video's page): stop.
  document.addEventListener('click', () => stopPreview(true), true);
  // Back/Forward can open the overlay too; and a hidden tab plays nothing.
  window.addEventListener('popstate', () => stopPreview(true));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopPreview(true);
  });
}

// Phones and tablets never get past this line. A window widened to 1024px+
// is wired then; narrowed below it, any preview is stopped and removed.
wire();
desktop.addEventListener('change', () => {
  if (desktop.matches) wire();
  else stopPreview(true);
});
