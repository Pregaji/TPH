import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const str = z.string().optional().nullable().transform((v) => v ?? "");
const list = z.array(z.string()).optional().nullable().transform((v) => (v ?? []).filter(Boolean));

const teachings = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/teachings" }),
  schema: z.object({
    title: z.string(),
    series: str,
    series_es: str,
    episode: str,
    date: z.coerce.date(),
    scripture: str,
    summary: str,
    youtube: str,
    notes_pdf: str,
    spanish_link: str,
    topics: list,
    book: str,
    draft: z.boolean().optional().default(false),
  }),
});

const lessons = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/lessons" }),
  schema: z.object({
    number: z.number().int().min(1).max(50),
    title: z.string(),
    passage: str,
    passage_version: str,
    passage_text: str,
    spanish_link: str,
    minutes: z.number().optional().nullable(),
    youtube: str,
    study_guide: str,
    memory_verse: str,
    memory_ref: str,
    memory_tip: str,
    questions: list,
    practice: str,
    prayer: str,
    published: z.boolean().optional().default(false),
  }),
});

const readings = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/readings" }),
  schema: z.object({
    week_start: z.coerce.date(),
    passage: z.string(),
    book: str,
    book_chapters: z.number().optional().nullable(),
    chapters_done: z.number().optional().nullable(),
    days: z.array(z.object({ day: z.string(), passage: z.string() })).optional().nullable().transform((v) => v ?? []),
    short_note: str,
  }),
});

const answers = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/answers" }),
  schema: z.object({
    question: z.string(),
    topic: str,
    summary: str,
    date: z.coerce.date(),
  }),
});

export const collections = { teachings, lessons, readings, answers };
