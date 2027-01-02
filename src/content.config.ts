import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob, type Loader } from 'astro/loaders';

// Reads Markdown files without rendering them: src/lib/markdown.mjs renders each body when its page is generated.
const markdown = (options: Parameters<typeof glob>[0]): Loader => {
  const loader = glob(options);
  return {
    ...loader,
    load: (context) => loader.load({
      ...context,
      entryTypes: new Map([...context.entryTypes!].map(([ext, type]) => [ext, { ...type, getRenderFunction: undefined }])),
    } as typeof context),
  };
};

const base = (p: string) => p.split('/').pop()!.replace(/\.(md|yaml)$/, '');

export const KINDS = ['definition', 'axiom', 'theorem', 'lemma', 'proposition', 'corollary', 'method'] as const;
export const LEVELS = ['intro', 'undergrad', 'grad', 'research'] as const;
export const STATUSES = ['reviewed', 'source-checked', 'unverified'] as const;

const concepts = defineCollection({
  loader: markdown({ pattern: '**/*.md', base: './content/concepts', generateId: ({ entry }) => base(entry) }),
  schema: z.object({
    title: z.string(),
    title_en: z.string(),
    aliases: z.array(z.string()).default([]),
    kind: z.enum(KINDS),
    field: z.string(),
    msc: z.array(z.string()).default([]),
    level: z.enum(LEVELS),
    summary: z.string(),
    requires: z.array(z.string()).default([]),
    proof: z.enum(['full', 'sketch', 'none']).default('none'),
    proof_note: z.string().optional(),
    sources: z.array(z.object({
      ref: z.string(),
      loc: z.string(),
      checked: z.enum(['original', 'mirror', 'not-opened']),
      note: z.string().optional(),
    })).min(1),
    status: z.enum(STATUSES),
    review_note: z.string().optional(),
    added: z.coerce.date(),
    updated: z.coerce.date().optional(),
  }).strict(),
});

const sources = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './content/sources', generateId: ({ entry }) => base(entry) }),
  schema: z.object({
    type: z.enum(['book', 'paper', 'lecture-notes', 'web', 'thesis']),
    authors: z.array(z.string()).min(1),
    title: z.string(),
    edition: z.string().optional(),
    year: z.number().int(),
    publisher: z.string().optional(),
    journal: z.string().optional(),
    url: z.string().url(),
    doi: z.string().optional(),
    arxiv: z.string().optional(),
    isbn: z.string().optional(),
    access: z.enum(['open', 'closed']),
    license: z.string().optional(),
    note: z.string().optional(),
  }).strict(),
});

const courses = defineCollection({
  loader: markdown({ pattern: '*/index.md', base: './content/courses', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: z.object({
    title: z.string(),
    title_en: z.string(),
    summary: z.string(),
    level: z.enum(LEVELS),
    order: z.number(),
    track: z.string(),
    requires: z.array(z.string()).default([]),
    status: z.enum(['planned', 'in-progress', 'complete']),
    planned_units: z.array(z.string()).default([]),
  }).strict(),
});

const units = defineCollection({
  loader: markdown({ pattern: '*/!(index).md', base: './content/courses', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    concepts: z.array(z.string()).min(1),
  }).strict(),
});

const exercises = defineCollection({
  loader: markdown({ pattern: '*/*.md', base: './content/exercises', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    written_by: z.string(),
    status: z.enum(['reviewed', 'unreviewed']),
    sources: z.array(z.object({ ref: z.string(), loc: z.string() })).default([]),
    added: z.coerce.date(),
  }).strict(),
});

// 길잡이: 이미 있는 강의와 단원을 공부할 순서로 묶은 안내. 단원은 '강의 id/두 자리 번호'로 적고 링크는 쪽에서 만든다.
const unitRef = z.string().regex(/^[a-z0-9-]+\/\d\d$/);
const guides = defineCollection({
  loader: markdown({ pattern: '*.md', base: './content/guides', generateId: ({ entry }) => base(entry) }),
  schema: z.object({
    title: z.string(),
    title_en: z.string(),
    summary: z.string(),
    stages: z.array(z.object({
      title: z.string(),
      optional: z.boolean().default(false),
      note: z.string().optional(),
      courses: z.array(z.object({
        course: z.string(),
        why: z.string(),
        core: z.array(unitRef).default([]),
        more: z.array(unitRef).default([]),
      }).strict()).min(1),
    }).strict()).min(1),
    topics: z.array(z.object({
      topic: z.string(),
      units: z.array(unitRef).min(1),
      items: z.array(z.string()).default([]),
      note: z.string().optional(),
    }).strict()).min(1),
    gaps: z.array(z.object({ topic: z.string(), note: z.string() }).strict()).default([]),
    updated: z.coerce.date(),
  }).strict(),
});

export const collections = { concepts, sources, courses, units, exercises, guides };
