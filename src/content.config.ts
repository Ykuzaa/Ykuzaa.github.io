import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const publications = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/publications" }),
  schema: z.object({
    title: z.string(),
    authors: z.array(
      z.object({
        name: z.string(),
        isMe: z.boolean().default(false),
      }),
    ),
    venue: z.string(),
    year: z.number(),
    month: z.number().min(1).max(12).optional(),
    kind: z.string().optional(),
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.string(),
        }),
      )
      .default([]),
    abstract: z.array(z.string()).default([]),
  }),
});

export const collections = { publications };
