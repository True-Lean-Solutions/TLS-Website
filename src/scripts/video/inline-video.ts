/**
 * Inline players outside the Video Theater: the homepage film band,
 * solution-page slots and case-study headers. Loaded only by
 * VideoPlayer.astro, so pages without a live video ship none of it.
 */
import { initPlayers } from './player';

initPlayers();
