import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// A "meta cell" is one box of the 3-box grid shown on a course page and on
// the catalogue card (label on top, bold value, small detail underneath).
const metaCell = z.object({
  label: z.string(),
  value: z.string(),
  detail: z.string(),
});

// Insights = blog posts. The collection starts EMPTY: no posts are published
// yet. New posts are created in the admin (/admin) or by adding a .md file
// here; the /insights list and the post page are generated automatically.
const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    tag: z.string().optional(),
  }),
});

// Courses = training catalogue entries. One entry = one course card on
// /training and one full page at /training/<filename>/.
// cardMeta is the 3-box grid on the catalogue card; pageMeta is the 3-box
// grid on the course page itself (the two wordings differ on the live site,
// so both are kept). statusBadge is the pill under the page title, e.g.
// "Coming soon — in development". shortTitle is the short name used in the
// breadcrumb, e.g. "Practical PKI, Certificates & TLS". introVideoId is
// the optional YouTube ID of a course-introduction video shown as a hero
// embed at the top of the course page; it renders only while the course
// is live (status not "Coming soon"), so the pre-launch variant simply
// leaves the field out. introVideoDuration is the short label shown in
// the embed heading, e.g. "79 seconds".
const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tag: z.string(),
    status: z.string(),
    statusBadge: z.string(),
    shortTitle: z.string(),
    lede: z.string(),
    order: z.number().optional(),
    // Small internal catalogue code label (catalogue/course page only;
    // never on certificates). ogImage overrides the site-wide OG image.
    code: z.string().optional(),
    ogImage: z.string().optional(),
    introVideoId: z.string().optional(),
    introVideoDuration: z.string().optional(),
    cardMeta: z.array(metaCell),
    pageMeta: z.array(metaCell),
  }),
});

// Lessons = individual lessons inside a course (currently TLS &
// Certificates Basics). One file per lesson in src/content/lessons;
// pages are generated at /training/<course>/<lesson-file>/. videoId is
// the YouTube video ID; while it still holds a VIDEO_ID placeholder the
// lesson page shows a "publishes at launch" panel instead of the player,
// and the full lesson text stays hidden. Replacing the placeholders with
// real IDs (and flipping the course status) is the launch step.
const lessons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lessons' }),
  schema: z.object({
    course: z.string(),
    module: z.number(),
    moduleTitle: z.string(),
    lesson: z.string(),
    order: z.number(),
    title: z.string(),
    description: z.string(),
    duration: z.string(),
    videoId: z.string(),
    exerciseTitle: z.string().optional(),
  }),
});

export const collections = { insights, courses, lessons };
