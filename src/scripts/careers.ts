/**
 * Open roles (src/components/careers/).
 *
 * "Share role" buttons: the share sheet on touch devices; elsewhere the role
 * page's link is copied and the button says "Link copied" for two seconds
 * (the button keeps its width, so nothing moves). Without clipboard access the
 * link is offered in a prompt to copy by hand.
 *
 * Links to one role (#jd-1025) or to a role list ([data-roles-anchor], e.g.
 * #roles) on the pages that list them land on it below the sticky header,
 * with that role's full description open. The browser's own jump happens
 * while the cards are still mid-entrance and before the pins above have added
 * their spacing, so it lands short; this re-aims once the page has settled,
 * and again after each layout refresh in the first moments, until the reader
 * scrolls on their own.
 *
 * Role illustrations (RoleArt.astro) animate only while on screen: .is-live
 * runs their CSS animations, and their SMIL motion is paused otherwise. With
 * reduced motion they stay still.
 */
import { gsap, ScrollTrigger, scrollToY, headerH } from './scroll/core';

let live: HTMLElement | null = null;
function announce(text: string) {
  if (!live) {
    live = document.createElement('p');
    live.className = 'visually-hidden';
    live.setAttribute('aria-live', 'polite');
    document.body.append(live);
  }
  const region = live;
  region.textContent = '';
  window.setTimeout(() => (region.textContent = text), 60);
}

function initShare() {
  const timers = new WeakMap<HTMLElement, number>();
  document.querySelectorAll<HTMLButtonElement>('[data-role-share]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const url = btn.dataset.url!;
      if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
        try {
          await navigator.share({ title: btn.dataset.title, url });
        } catch {
          /* closed without sharing */
        }
        return;
      }
      try {
        await navigator.clipboard.writeText(url);
      } catch {
        window.prompt('Copy this link to the role:', url);
        return;
      }
      if (!btn.hasAttribute('data-copied')) btn.style.minWidth = `${btn.getBoundingClientRect().width}px`;
      btn.setAttribute('data-copied', '');
      announce('Link copied');
      window.clearTimeout(timers.get(btn));
      timers.set(
        btn,
        window.setTimeout(() => {
          btn.removeAttribute('data-copied');
          btn.style.minWidth = '';
        }, 2000)
      );
    })
  );
}

function initDeepLinks() {
  const target = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const el = id ? document.getElementById(id) : null;
    return el && (el.classList.contains('role') || el.hasAttribute('data-roles-anchor')) ? el : null;
  };
  // Layout position, ignoring the entrance transform on the cards.
  const topOf = (el: HTMLElement) => {
    const list = el.parentElement!;
    const y = el.classList.contains('role')
      ? list.getBoundingClientRect().top + (el.offsetTop - list.offsetTop)
      : el.getBoundingClientRect().top;
    return Math.max(0, y + window.scrollY - headerH() - 24);
  };
  let userMoved = false;
  const aim = (first: boolean) => {
    const el = target();
    if (!el || userMoved) return;
    if (first && el.classList.contains('role')) {
      const d = el.querySelector('details');
      if (d) d.open = true;
      gsap.set(el, { opacity: 1, y: 0, scale: 1 });
      el.classList.remove('is-linked');
      void el.offsetWidth;
      el.classList.add('is-linked');
    }
    scrollToY(topOf(el));
  };
  if (target()) {
    const stop = () => (userMoved = true);
    for (const t of ['wheel', 'touchstart', 'keydown', 'pointerdown']) window.addEventListener(t, stop, { once: true, passive: true });
    const onRefresh = () => requestAnimationFrame(() => aim(false));
    const settle = () =>
      (document.fonts?.ready ?? Promise.resolve()).then(() =>
        requestAnimationFrame(() => {
          aim(true);
          ScrollTrigger.addEventListener('refresh', onRefresh);
          window.setTimeout(() => ScrollTrigger.removeEventListener('refresh', onRefresh), 1500);
        })
      );
    if (document.readyState === 'complete') settle();
    else window.addEventListener('load', settle, { once: true });
  }
  window.addEventListener('hashchange', () => {
    userMoved = false;
    aim(true);
  });
}

function initArt() {
  const arts = document.querySelectorAll<SVGSVGElement>('[data-role-art]');
  if (!arts.length) return;
  arts.forEach((svg) => svg.pauseAnimations?.());
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        const svg = target as SVGSVGElement;
        svg.classList.toggle('is-live', isIntersecting);
        if (isIntersecting) svg.unpauseAnimations?.();
        else svg.pauseAnimations?.();
      }),
    { rootMargin: '80px 0px' }
  );
  arts.forEach((svg) => io.observe(svg));
}

initShare();
initDeepLinks();
initArt();
