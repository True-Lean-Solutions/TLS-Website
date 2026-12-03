/**
 * A video's own page (/insights/videos/<slug>/). The player is VideoPlayer's
 * (click to play, player.ts); this adds the copy button.
 *
 * The gallery puts this URL in the address bar while its overlay is open
 * (history.pushState). If the visitor reloads then, this page is loaded on
 * that history entry, and Back would only swap the URL without leaving the
 * page. So a history step that lands on another URL loads it for real.
 */
import { initCopyLinks } from './copy-link';

initCopyLinks();
const here = location.pathname;
window.addEventListener('popstate', () => {
  if (location.pathname !== here) location.reload();
});
