import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const accent = z.enum(['red', 'blue', 'plum']);

/**
 * Structured content blocks for Insights posts. Every block type here is
 * authorable in the CMS (see public/admin/config.yml) so cards, stats,
 * callouts, steps and icons can be created without a developer.
 */
const richtext = z.object({
  type: z.literal('richtext'),
  markdown: z.string(),
});
const stats = z.object({
  type: z.literal('stats'),
  heading: z.string().optional(),
  accent: accent.default('red'),
  items: z.array(z.object({ value: z.string(), label: z.string() })),
});
const cards = z.object({
  type: z.literal('cards'),
  heading: z.string().optional(),
  columns: z.coerce.number().default(3),
  items: z.array(
    z.object({
      icon: z.string().optional(),
      title: z.string(),
      body: z.string(),
      accent: accent.optional(),
    })
  ),
});
const steps = z.object({
  type: z.literal('steps'),
  heading: z.string().optional(),
  accent: accent.default('red'),
  items: z.array(z.object({ title: z.string(), body: z.string() })),
});
const callout = z.object({
  type: z.literal('callout'),
  title: z.string().optional(),
  body: z.string(),
  tag: z.string().optional(),
  variant: z.enum(['light', 'dark']).default('dark'),
});
const quote = z.object({
  type: z.literal('quote'),
  text: z.string(),
  attribution: z.string().optional(),
});
const imageBlock = z.object({
  type: z.literal('image'),
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
});

/** A downloadable resource (a guide, a template) offered inside a post. */
const download = z.object({
  type: z.literal('download'),
  eyebrow: z.string().optional(),
  title: z.string(),
  body: z.string(),
  /** What's inside, as a short list. */
  items: z.array(z.string()).default([]),
  /** Public path of the file, e.g. /resources/guide.pdf. */
  file: z.string(),
  button: z.string().default('Download the free PDF'),
  /** Shown under the button, e.g. "PDF · 18 pages". */
  note: z.string().optional(),
});

/** Questions and answers as an accordion (answers: plain text, blank line between paragraphs). */
const faq = z.object({
  type: z.literal('faq'),
  items: z.array(z.object({ q: z.string(), a: z.string() })),
});

const block = z.discriminatedUnion('type', [
  richtext,
  stats,
  cards,
  steps,
  callout,
  quote,
  imageBlock,
  download,
  faq,
]);

export type Block = z.infer<typeof block>;

const insights = defineCollection({
  // Structured YAML posts (block-based). Adding a post is a commit or a CMS
  // publish (Sveltia writes to this folder). Never a Drive hotlink.
  loader: glob({ pattern: '**/*.yaml', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    /**
     * The browser and search title, when the source gives one that differs
     * from the headline. Used whole (include the brand suffix). Falls back
     * to the headline plus the brand.
     */
    metaTitle: z.string().optional(),
    /** ISO date. Sheet dates are day-first; convert before storing. */
    date: z.coerce.date(),
    category: z.enum(['perspectives', 'case-studies', 'guides', 'news']),
    excerpt: z.string(),
    /**
     * "The 30-Second Read": three short takeaways shown beside the article.
     * Written only from the post's own text; never a new claim.
     */
    takeaways: z.array(z.string()).default([]),
    cover: z.string().optional(),
    /**
     * Card image (Insights cards, related posts, the footer's Latest
     * Insights, Technology Strategy's list). 3:2. Falls back to `cover`.
     */
    thumbnail: z.string().optional(),
    /**
     * Link-preview image (Open Graph, 1200×630, PNG or JPEG). Falls back to
     * `cover`.
     */
    socialImage: z.string().optional(),
    coverAlt: z.string().optional(),
    topics: z.array(z.string()).default([]),
    author: z.string().optional(),
    readTime: z.string().optional(),
    draft: z.boolean().default(false),
    /** Ordered content blocks rendered by BlockRenderer. */
    blocks: z.array(block).default([]),
    /** Provenance: the Drive file ID this post was imported from. */
    source: z.string().optional(),
  }),
});

/**
 * Videos: the Video Theater (/insights/videos/), the homepage film band,
 * solution-page slots and case-study walkthroughs. One Markdown file per
 * video; the file name is the slug and a permanent URL. The body is the
 * narration transcript, word for word. Playback is YouTube only: no video
 * file ever lives in the repo. An entry goes live when it has a valid
 * youtubeId (see isLive in src/data/videos.ts); until then it is "pending"
 * and appears nowhere. Cross-entry rules (one featured film, unique method
 * steps, known solution and case-study slugs) are checked in data/videos.ts.
 */
const videos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/videos' }),
  schema: z
    .object({
      title: z.string().max(70),
      summary: z.string().max(160),
      kind: z.enum(['explainer', 'case-walkthrough', 'short', 'method']),
      /** film = 16:9, short = 9:16. */
      format: z.enum(['film', 'short']),
      problems: z
        .array(
          z.enum([
            'inefficient-processes',
            'disconnected-systems',
            'scaling-teams',
            'underutilized-technology',
          ])
        )
        .default([]),
      startHere: z.boolean().default(false),
      methodStep: z.number().int().min(1).max(4).nullable().default(null),
      /** Solution-page slugs (the last segment of /services/<slug>/). */
      solutions: z.array(z.string()).default([]),
      /** Case-study post slug (/insights/<slug>/). */
      caseStudy: z.string().nullable().default(null),
      featured: z.boolean().default(false),
      durationSeconds: z.number().int().positive(),
      /** Empty until the video is on YouTube; then exactly 11 characters. */
      youtubeId: z
        .string()
        .regex(/^(|[A-Za-z0-9_-]{11})$/, 'youtubeId must be empty or exactly 11 characters [A-Za-z0-9_-]'),
      /** Sort order inside the video's playlist(s), ascending. */
      order: z.number().int(),
      /** Set when the youtubeId is filled in. */
      publishedAt: z.coerce.date().nullable().default(null),
      draft: z.boolean().default(false),
      /** Production file names in the Drive folder. Reference only; never rendered. */
      sourceFiles: z.object({ master: z.string(), thumbnail: z.string() }),
    })
    .superRefine((v, ctx) => {
      if (v.kind === 'short' && v.format !== 'short') {
        ctx.addIssue({ code: 'custom', path: ['format'], message: 'A kind: short entry must use format: short' });
      }
      if (v.kind === 'method' && v.methodStep === null) {
        ctx.addIssue({ code: 'custom', path: ['methodStep'], message: 'methodStep (1-4) is required when kind is method' });
      }
      if (v.kind !== 'method' && v.methodStep !== null) {
        ctx.addIssue({ code: 'custom', path: ['methodStep'], message: 'methodStep must be null unless kind is method' });
      }
    }),
});

export const collections = { insights, videos };
