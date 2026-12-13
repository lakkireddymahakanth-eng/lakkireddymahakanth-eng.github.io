import { defineCollection, z } from "astro:content";

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string().max(160),
    track: z.array(z.enum(["ai", "data", "ml", "fullstack", "responsible-ai"])),
    stack: z.array(z.string()),
    repo: z.string().url(),
    demo: z.string().url().optional(),
    cover: z.string(),
    metrics: z.array(z.object({ label: z.string(), value: z.string() })).max(4),
    role: z.string().default("Solo project"),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    date: z.coerce.date(),
    status: z.enum(["active", "evaluation", "team"]).default("active"),
  }),
});

export const collections = { projects };
