/**
 * The video section's data layer (2026-12-03; brief: TLS Media Section mega
 * prompt, Hemang; gallery design 2A the same day). Every page, slot, band, sitemap entry and
 * structured-data block reads videos through this module, never through
 * getCollection directly, so the live/pending rule and the cross-entry
 * validation apply everywhere.
 *
 * Live vs. pending:
 *  - live    = not draft AND youtubeId is a valid 11-character ID (isLive).
 *  - pending = not draft, youtubeId still empty. Pending entries appear
 *    nowhere and do not fail the build; the build prints one warning that
 *    lists them. Adding a youtubeId and redeploying publishes a video.
 *
 * Content (titles, summaries, transcripts) comes only from the entries in
 * src/content/videos/, imported from Appendix A of the brief. Never edit it.
 */
import fs from 'node:fs';
import path from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import { solutions } from './services';
import { site, canonicalUrl } from './site';

export type VideoEntry = CollectionEntry<'videos'>;
export type Problem = VideoEntry['data']['problems'][number];
export type PlaylistId = 'start-here' | Problem | 'method';

/** Playlists: the order rule (`order` is unique per playlist) and the flat list. */
export const PROBLEM_PLAYLISTS: PlaylistId[] = [
  'start-here',
  'inefficient-processes',
  'disconnected-systems',
  'scaling-teams',
  'underutilized-technology',
];
export const ALL_PLAYLISTS: PlaylistId[] = [...PROBLEM_PLAYLISTS, 'method'];

export const playlistLabels: Record<PlaylistId, string> = {
  'start-here': 'Start here',
  'inefficient-processes': 'Inefficient processes',
  'disconnected-systems': 'Disconnected systems',
  'scaling-teams': 'Scaling teams',
  'underutilized-technology': 'Underutilized technology',
  method: 'Method',
};

/**
 * The gallery (/insights/videos/, design 2A) groups videos into collections:
 * four in the library and its filter chips, plus the shorts in their own band.
 */
export type CollectionId = 'start-here' | 'solutions' | 'case-studies' | 'method' | 'short-takes';
export const LIBRARY_COLLECTIONS = ['start-here', 'solutions', 'case-studies', 'method'] as const;
export const collectionLabels: Record<CollectionId, string> = {
  'start-here': 'Start here',
  solutions: 'Solutions',
  'case-studies': 'Case studies',
  method: 'The method',
  'short-takes': 'Short takes',
};

/** Card order inside Solutions and Case studies (design 2A). New entries follow, by slug. */
const GALLERY_ORDER = [
  'custom-software',
  'system-integration',
  'workflow-automation',
  'ai-automation',
  'technical-talent',
  'commission-cascade',
  'six-account-tiers',
];

export function collectionOf(d: Pick<VideoEntry['data'], 'kind' | 'startHere'>): CollectionId {
  if (d.kind === 'short') return 'short-takes';
  if (d.kind === 'method') return 'method';
  if (d.kind === 'case-walkthrough') return 'case-studies';
  return d.startHere ? 'start-here' : 'solutions';
}

const kindLabels = {
  explainer: 'Explainer',
  'case-walkthrough': 'Case walkthrough',
  short: 'Short',
  method: 'Method',
} as const;

/** A video as the pages and the client scripts use it. */
export interface Video {
  slug: string;
  title: string;
  summary: string;
  kind: VideoEntry['data']['kind'];
  kindLabel: string;
  format: 'film' | 'short';
  problems: Problem[];
  startHere: boolean;
  methodStep: number | null;
  solutions: string[];
  caseStudy: string | null;
  featured: boolean;
  durationSeconds: number;
  /** m:ss */
  duration: string;
  youtubeId: string;
  order: number;
  /** publishedAt, or the build date when a live entry has none yet. */
  uploadDate: Date;
  /** The narration, word for word (the entry body). */
  transcript: string;
  /** Root-relative page path, e.g. /insights/videos/why-tls/ (no base). */
  path: string;
  /** https://www.trueleansolutions.com/insights/videos/<slug>/ */
  canonical: string;
  /** Its gallery collection, and that collection's label. */
  collection: CollectionId;
  collectionLabel: string;
}

export interface Playlist {
  id: PlaylistId;
  label: string;
  /** Live entries only, sorted by `order`. */
  items: Video[];
}

export interface VideoLibrary {
  /** Live videos, in playlist order (Start here, problems, Method). */
  live: Video[];
  bySlug: Map<string, Video>;
  /** Every playlist, including empty ones (callers hide those). */
  playlists: Record<PlaylistId, Playlist>;
  /** Live videos by gallery collection, in display order (the featured film included). */
  collections: Record<CollectionId, Video[]>;
  /** The live featured film, if any. */
  featured: Video | null;
}

const YT_ID = /^[A-Za-z0-9_-]{11}$/;

/** The one rule for "is this video published?". Use it everywhere. */
export function isLive(entry: VideoEntry): boolean {
  return !entry.data.draft && YT_ID.test(entry.data.youtubeId);
}

export function kindLabel(kind: Video['kind'], methodStep: number | null): string {
  return kind === 'method' && methodStep ? `Method · 0${methodStep}` : kindLabels[kind];
}

/** 76 -> "1:16" */
export function formatDuration(s: number): string {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** 76 -> "PT1M16S" */
export function isoDuration(s: number): string {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `PT${m ? `${m}M` : ''}${r || !m ? `${r}S` : ''}`;
}

export function watchUrl(id: string): string {
  return `https://www.youtube.com/watch?v=${id}`;
}

export function inPlaylist(v: Pick<Video, 'startHere' | 'problems' | 'kind'>, id: PlaylistId): boolean {
  if (id === 'start-here') return v.startHere;
  if (id === 'method') return v.kind === 'method';
  return v.problems.includes(id);
}

/** Solution pages a video may point to: the last segment of each solution URL. */
const solutionSlugs = (): string[] => solutions.map((s) => s.href.split('/').filter(Boolean).pop()!);

let cached: Promise<VideoLibrary> | null = null;

/**
 * Load, validate and index the videos once per build. Throws (failing the
 * build) on any rule in brief §2.4; warns about pending entries.
 */
export function getVideoLibrary(): Promise<VideoLibrary> {
  cached ??= build();
  return cached;
}

/** True when at least one video is live: the whole section keys off this. */
export async function hasLiveVideos(): Promise<boolean> {
  return (await getVideoLibrary()).live.length > 0;
}

async function build(): Promise<VideoLibrary> {
  const entries = (await getCollection('videos')).filter((e) => !e.data.draft);
  const problems: string[] = [];
  const fail = (msg: string) => problems.push(msg);

  // ---- Cross-entry validation (brief §2.4). Runs on every non-draft entry,
  // live or pending, so a mistake is caught before the ID is ever filled in.
  const featured = entries.filter((e) => e.data.featured);
  if (featured.length > 1) {
    fail(`More than one entry has featured: true (${featured.map((e) => e.id).join(', ')}).`);
  }
  for (const e of featured) {
    if (e.data.kind === 'short') fail(`${e.id}: a short cannot be featured.`);
  }

  const steps = new Map<number, string>();
  for (const e of entries) {
    const d = e.data;
    if (d.kind === 'method') {
      if (d.methodStep === null) fail(`${e.id}: methodStep is required on a method entry.`);
      else if (steps.has(d.methodStep)) fail(`methodStep ${d.methodStep} is used by both ${steps.get(d.methodStep)} and ${e.id}.`);
      else steps.set(d.methodStep, e.id);
    }
    if (d.problems.length === 0 && !d.startHere && d.kind !== 'method') {
      fail(`${e.id}: no problems, not startHere and not a method episode, so it would appear nowhere.`);
    }
    if (d.youtubeId !== '' && !YT_ID.test(d.youtubeId)) {
      fail(`${e.id}: youtubeId "${d.youtubeId}" is not a valid 11-character ID.`);
    }
  }

  const known = solutionSlugs();
  for (const e of entries) {
    for (const s of e.data.solutions) {
      if (!known.includes(s)) fail(`${e.id}: solutions slug "${s}" does not match a solution page (${known.join(', ')}).`);
    }
  }

  const caseStudies = new Set(
    (await getCollection('insights', (p) => !p.data.draft && p.data.category === 'case-studies')).map((p) => p.id)
  );
  for (const e of entries) {
    const c = e.data.caseStudy;
    if (c && !caseStudies.has(c)) fail(`${e.id}: caseStudy "${c}" does not match a published case study.`);
  }

  for (const id of ALL_PLAYLISTS) {
    const seen = new Map<number, string>();
    for (const e of entries) {
      if (!inPlaylist(e.data, id)) continue;
      const prev = seen.get(e.data.order);
      if (prev) fail(`Playlist "${id}": ${prev} and ${e.id} share order ${e.data.order}.`);
      else seen.set(e.data.order, e.id);
    }
  }

  if (problems.length > 0) {
    throw new Error(`Video content is invalid (src/content/videos/):\n  - ${problems.join('\n  - ')}`);
  }

  // ---- Live vs. pending (brief §2.3).
  const pending = entries.filter((e) => !isLive(e)).map((e) => e.id).sort();
  if (pending.length > 0) {
    console.warn(
      `[videos] ${pending.length} pending (no youtubeId yet, hidden everywhere): ${pending.join(', ')}`
    );
  }

  const buildDate = new Date();
  const noDate: string[] = [];
  const toVideo = (e: VideoEntry): Video => {
    const d = e.data;
    if (!d.publishedAt) noDate.push(e.id);
    const p = `/insights/videos/${e.id}/`;
    return {
      slug: e.id,
      title: d.title,
      summary: d.summary,
      kind: d.kind,
      kindLabel: kindLabel(d.kind, d.methodStep),
      format: d.format,
      problems: d.problems,
      startHere: d.startHere,
      methodStep: d.methodStep,
      solutions: d.solutions,
      caseStudy: d.caseStudy,
      featured: d.featured,
      durationSeconds: d.durationSeconds,
      duration: formatDuration(d.durationSeconds),
      youtubeId: d.youtubeId,
      order: d.order,
      uploadDate: d.publishedAt ?? buildDate,
      transcript: (e.body ?? '').trim(),
      path: p,
      canonical: canonicalUrl(p),
      collection: collectionOf(d),
      collectionLabel: collectionLabels[collectionOf(d)],
    };
  };

  const liveVideos = entries.filter(isLive).map(toVideo);
  if (noDate.length > 0) {
    console.warn(`[videos] live without publishedAt (structured data uses the build date): ${noDate.join(', ')}`);
  }

  const byOrder = (a: Video, b: Video) => a.order - b.order;
  const playlists = Object.fromEntries(
    ALL_PLAYLISTS.map((id) => [
      id,
      { id, label: playlistLabels[id], items: liveVideos.filter((v) => inPlaylist(v, id)).sort(byOrder) },
    ])
  ) as Record<PlaylistId, Playlist>;

  // One flat list in playlist order (each video appears once).
  const live: Video[] = [];
  for (const id of ALL_PLAYLISTS) for (const v of playlists[id].items) if (!live.includes(v)) live.push(v);

  const missingThumbs = live.filter((v) => !hasThumbnail(v.slug)).map((v) => v.slug);
  if (missingThumbs.length > 0) {
    console.warn(
      `[videos] no thumbnail at public/og/videos/<slug>.jpg; og:image falls back to the site default: ${missingThumbs.join(', ')}`
    );
  }

  // Gallery collections. Start here by `order`; the method by step; the
  // shorts by the order of the problems they name; the rest by GALLERY_ORDER.
  const rank = (v: Video) => {
    if (v.collection === 'method') return v.methodStep ?? 99;
    if (v.collection === 'short-takes') return PROBLEM_PLAYLISTS.indexOf(v.problems[0]) + 1 || 99;
    if (v.collection === 'start-here') return v.order;
    const i = GALLERY_ORDER.indexOf(v.slug);
    return i < 0 ? 99 : i;
  };
  const collections = Object.fromEntries(
    (Object.keys(collectionLabels) as CollectionId[]).map((id) => [
      id,
      liveVideos.filter((v) => v.collection === id).sort((x, y) => rank(x) - rank(y) || x.slug.localeCompare(y.slug)),
    ])
  ) as Record<CollectionId, Video[]>;

  return {
    live,
    bySlug: new Map(live.map((v) => [v.slug, v])),
    playlists,
    collections,
    featured: live.find((v) => v.featured) ?? null,
  };
}

/** The first live explainer that names this solution page, if any. */
export async function videoForSolution(solution: string): Promise<Video | null> {
  const lib = await getVideoLibrary();
  return lib.live.find((v) => v.kind === 'explainer' && v.solutions.includes(solution)) ?? null;
}

/** The live walkthrough for a case study, if any. */
export async function videoForCaseStudy(postSlug: string): Promise<Video | null> {
  const lib = await getVideoLibrary();
  return lib.live.find((v) => v.caseStudy === postSlug) ?? null;
}

function hasThumbnail(slug: string): boolean {
  return fs.existsSync(path.join(process.cwd(), 'public', 'og', 'videos', `${slug}.jpg`));
}

/**
 * A short's preview assets (public/videos/previews/<slug>.jpg, .webm, .mp4):
 * a real frame as its poster, and a 6-second silent loop for the Short takes
 * cards. Null until the three files exist; callers fall back to the line art.
 */
export function previewFor(slug: string): { poster: string; webm: string; mp4: string } | null {
  const dir = path.join(process.cwd(), 'public', 'videos', 'previews');
  const has = (ext: string) => fs.existsSync(path.join(dir, `${slug}.${ext}`));
  if (!has('jpg') || !has('webm') || !has('mp4')) return null;
  const base = `/videos/previews/${slug}`;
  return { poster: `${base}.jpg`, webm: `${base}.webm`, mp4: `${base}.mp4` };
}

/**
 * A film's 5-second hover preview (16:9, silent), for desktop cards: site
 * paths, or null when the clips are not there. Shorts have none: their loops
 * are 9:16 and belong to the Short takes band.
 */
export function filmPreviewFor(v: Pick<Video, 'slug' | 'format'>): { webm: string; mp4: string } | null {
  if (v.format !== 'film') return null;
  const dir = path.join(process.cwd(), 'public', 'videos', 'previews');
  const has = (ext: string) => fs.existsSync(path.join(dir, `${v.slug}.${ext}`));
  if (!has('webm') || !has('mp4')) return null;
  const base = `/videos/previews/${v.slug}`;
  return { webm: `${base}.webm`, mp4: `${base}.mp4` };
}

/** og:image for a video page: the produced thumbnail, else the site default. */
export function ogImageFor(slug: string): string {
  return hasThumbnail(slug) ? canonicalUrl(`/og/videos/${slug}.jpg`) : canonicalUrl('/og-default.png');
}

/** A short's card title in the gallery: the problem it names, as a question. */
export function shortTakeTitle(v: Video): string {
  return v.problems.length > 0 ? `${playlistLabels[v.problems[0]]}?` : v.title;
}

/** What the gallery overlay needs to show and play a video: data attributes for its opener. */
export function openVideoData(v: Video): Record<`data-${string}`, string> {
  return {
    'data-open-video': '',
    'data-slug': v.slug,
    'data-youtube-id': v.youtubeId,
    'data-format': v.format,
    'data-title': v.title,
    'data-summary': v.summary,
    'data-collection-label': v.collectionLabel,
    'data-canonical': v.canonical,
  };
}

/** VideoObject JSON-LD (brief §3.3). */
export function videoObjectSchema(v: Video) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    description: v.summary,
    thumbnailUrl: [ogImageFor(v.slug)],
    uploadDate: v.uploadDate.toISOString(),
    duration: isoDuration(v.durationSeconds),
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.youtubeId}`,
    contentUrl: watchUrl(v.youtubeId),
    url: v.canonical,
    transcript: v.transcript,
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: canonicalUrl('/'),
      logo: { '@type': 'ImageObject', url: canonicalUrl('/brand/tls-mark.png') },
    },
  };
}
