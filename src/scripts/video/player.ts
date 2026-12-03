/**
 * Inline YouTube players (TLS media brief §4, §5). Shared by the Video
 * Theater stage, the homepage film band, solution-page slots and case-study
 * headers.
 *
 * Rules this module enforces:
 *  - Nothing talks to YouTube until a visitor interacts: posters are HTML/CSS,
 *    the iframe is created on click, and the preconnect hints are added on the
 *    first hover or focus of a play target.
 *  - youtube-nocookie.com only.
 *  - One player per page: starting a video removes any other iframe and
 *    restores that container's poster.
 *  - While a player exists, body.video-playing is set and tls:video-start /
 *    tls:video-stop are dispatched on document, so Tali and the field-guide
 *    card stand aside (global.css, GuidePrompt.astro).
 *
 * Markup contract (VideoPlayer.astro):
 *   [data-video-player][data-video-slug][data-youtube-id][data-title]
 *     [data-video-play]   the poster button
 *     [data-video-frame]  where the iframe goes
 *   [data-video-trigger="<player element id>"]  any other button that plays it
 *
 * Player state comes from YouTube's iframe postMessage protocol (enablejsapi),
 * without loading YouTube's API script.
 */

const HOST = 'https://www.youtube-nocookie.com';
/** No word from the player in this long: treat the embed as failed. */
const LOAD_TIMEOUT_MS = 15_000;
/** Muted deep-link autoplay that hasn't started this long after ready: blocked. */
const AUTOPLAY_GRACE_MS = 4_000;

interface Current {
  container: HTMLElement;
  iframe: HTMLIFrameElement;
  alive: boolean;
  state: number | undefined;
  /** True while body.video-playing is set for this player. */
  holding: boolean;
  timers: number[];
  listen: number;
  autoplayCheck: boolean;
}

let current: Current | null = null;

export interface PlayOptions {
  /** Muted autoplay (deep links). Shows an Unmute control. */
  mute?: boolean;
  /** If muted autoplay is blocked, quietly go back to the poster. */
  posterIfBlocked?: boolean;
  /** Move focus into the player (true for clicks). */
  focus?: boolean;
}

const emit = (type: 'tls:video-start' | 'tls:video-stop', slug: string) =>
  document.dispatchEvent(new CustomEvent(type, { detail: { slug } }));

function hold(c: Current) {
  if (c.holding) return;
  c.holding = true;
  document.body.classList.add('video-playing');
  emit('tls:video-start', c.container.dataset.videoSlug ?? '');
}

function release(c: Current) {
  if (!c.holding) return;
  c.holding = false;
  document.body.classList.remove('video-playing');
  emit('tls:video-stop', c.container.dataset.videoSlug ?? '');
}

const poster = (container: HTMLElement) => container.querySelector<HTMLElement>('[data-video-play]');
const frameOf = (container: HTMLElement) => container.querySelector<HTMLElement>('[data-video-frame]');

function clear(container: HTMLElement) {
  const frame = frameOf(container);
  if (frame) frame.replaceChildren();
  container.querySelector('.vp-unmute')?.remove();
  container.querySelector('.vp-error')?.remove();
}

/** Remove the current player, if any, and restore its poster. */
export function stop(): void {
  const c = current;
  if (!c) return;
  current = null;
  c.timers.forEach((t) => window.clearTimeout(t));
  window.clearInterval(c.listen);
  const hadFocus = c.container.contains(document.activeElement) || document.activeElement === c.iframe;
  clear(c.container);
  c.container.dataset.state = 'idle';
  const p = poster(c.container);
  if (p) {
    p.hidden = false;
    if (hadFocus) p.focus({ preventScroll: true });
  }
  release(c);
}

/** Whether this container is the one playing. */
export const isActive = (container: HTMLElement) => current?.container === container;

function post(c: Current, message: object) {
  c.iframe.contentWindow?.postMessage(JSON.stringify(message), HOST);
}

function showError(container: HTMLElement) {
  const id = container.dataset.youtubeId ?? '';
  if (current?.container === container) stop();
  clear(container);
  container.dataset.state = 'error';
  const p = poster(container);
  if (p) p.hidden = true;
  const box = document.createElement('div');
  box.className = 'vp-error';
  box.setAttribute('role', 'alert');
  const msg = document.createElement('p');
  msg.textContent = "This video couldn't load.";
  const link = document.createElement('a');
  link.href = `https://www.youtube.com/watch?v=${id}`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'Watch on YouTube';
  box.append(msg, link);
  container.append(box);
}

/** Play the video in this container, inline, replacing any other player. */
export function play(container: HTMLElement, opts: PlayOptions = {}): void {
  const id = container.dataset.youtubeId ?? '';
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
  stop();
  clear(container);
  const frame = frameOf(container);
  if (!frame) return;
  addPreconnect();

  const iframe = document.createElement('iframe');
  // Films force their English caption track on. Shorts have captions burned
  // into the picture and no track, so forcing captions would show them twice.
  const captions = container.dataset.format === 'short' ? '' : '&cc_load_policy=1';
  let src =
    `${HOST}/embed/${id}?rel=0&modestbranding=1${captions}&playsinline=1&autoplay=1` +
    `&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
  if (opts.mute) src += '&mute=1';
  iframe.src = src;
  iframe.title = container.dataset.title ?? 'Video';
  iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.append(iframe);

  const p = poster(container);
  if (p) p.hidden = true;
  container.dataset.state = 'playing';

  const c: Current = {
    container,
    iframe,
    alive: false,
    state: undefined,
    holding: false,
    timers: [],
    listen: 0,
    autoplayCheck: !!opts.posterIfBlocked,
  };
  current = c;
  hold(c);

  // Ask the player to report its state (the handshake YouTube's own API
  // script performs), until it answers.
  iframe.addEventListener('load', () => {
    if (current !== c) return;
    let tries = 0;
    const ask = () => {
      if (current !== c || c.alive || ++tries > 40) return window.clearInterval(c.listen);
      post(c, { event: 'listening', id: 1, channel: 'widget' });
    };
    ask();
    c.listen = window.setInterval(ask, 250);
  });
  c.timers.push(
    window.setTimeout(() => {
      if (current === c && !c.alive) showError(container);
    }, LOAD_TIMEOUT_MS)
  );

  if (opts.mute) {
    const unmute = document.createElement('button');
    unmute.type = 'button';
    unmute.className = 'vp-unmute';
    unmute.innerHTML =
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg><span>Unmute</span>';
    unmute.addEventListener('click', () => {
      if (current !== c) return;
      post(c, { event: 'command', func: 'unMute', args: [] });
      post(c, { event: 'command', func: 'playVideo', args: [] });
      c.autoplayCheck = false;
      unmute.remove();
      iframe.focus();
    });
    container.append(unmute);
  }

  if (opts.focus) iframe.focus();
}

function onMessage(e: MessageEvent) {
  const c = current;
  if (!c || e.origin !== HOST || e.source !== c.iframe.contentWindow) return;
  let data: { event?: string; info?: unknown };
  try {
    data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
  } catch {
    return;
  }
  if (!data || typeof data !== 'object') return;

  if (!c.alive) {
    c.alive = true;
    window.clearInterval(c.listen);
    post(c, { event: 'command', func: 'addEventListener', args: ['onStateChange'] });
    post(c, { event: 'command', func: 'addEventListener', args: ['onError'] });
    if (c.autoplayCheck) {
      c.timers.push(
        window.setTimeout(() => {
          // Still unstarted or cued (not playing, buffering or paused): the
          // browser blocked autoplay. Back to the poster, without fuss.
          if (current === c && c.autoplayCheck && (c.state === undefined || c.state === -1 || c.state === 5)) stop();
        }, AUTOPLAY_GRACE_MS)
      );
    }
  }

  if (data.event === 'onError') {
    showError(c.container);
    return;
  }

  let state: number | undefined;
  if (data.event === 'onStateChange' && typeof data.info === 'number') state = data.info;
  if (data.event === 'infoDelivery' || data.event === 'initialDelivery') {
    const info = data.info as { playerState?: number; muted?: boolean } | null;
    if (info && typeof info.playerState === 'number') state = info.playerState;
    if (info && info.muted === false) c.container.querySelector('.vp-unmute')?.remove();
  }
  if (state === undefined || state === c.state) return;
  c.state = state;
  if (state === 1 || state === 3) c.autoplayCheck = false;
  // Ended: the visitor is done watching, so Tali may come back. Playing
  // again: step aside again.
  if (state === 0) release(c);
  else if (state === 1) hold(c);
}

let preconnected = false;
/** Warm the connection to the player hosts (once, on first intent). */
export function addPreconnect(): void {
  if (preconnected) return;
  preconnected = true;
  for (const h of [HOST, 'https://i.ytimg.com']) {
    const l = document.createElement('link');
    l.rel = 'preconnect';
    l.href = h;
    l.crossOrigin = '';
    document.head.append(l);
  }
}

let ready = false;
/** Wire every player on the page (idempotent). */
export function initPlayers(): void {
  if (ready) return;
  ready = true;
  window.addEventListener('message', onMessage);

  const intent = (e: Event) => {
    if ((e.target as Element | null)?.closest?.('[data-video-play], [data-video-trigger]')) {
      addPreconnect();
      document.removeEventListener('pointerover', intent);
      document.removeEventListener('focusin', intent);
    }
  };
  document.addEventListener('pointerover', intent, { passive: true });
  document.addEventListener('focusin', intent);

  document.addEventListener('click', (e) => {
    const target = e.target as Element | null;
    const playBtn = target?.closest<HTMLElement>('[data-video-play]');
    if (playBtn) {
      const container = playBtn.closest<HTMLElement>('[data-video-slug]');
      if (container) play(container, { focus: true });
      return;
    }
    const trigger = target?.closest<HTMLElement>('[data-video-trigger]');
    if (trigger) {
      const container = document.getElementById(trigger.dataset.videoTrigger ?? '');
      if (container?.matches('[data-video-slug]')) {
        e.preventDefault();
        play(container, { focus: true });
      }
    }
  });
}
