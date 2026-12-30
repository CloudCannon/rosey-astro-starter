import { defineCollection } from "astro:content";
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const seoSchema = z
  .object({
    page_description: z.string().nullable(),
    canonical_url: z.string().nullable(),
    featured_image: z.string().nullable(),
    featured_image_alt: z.string().nullable(),
    author_twitter_handle: z.string().nullable(),
    open_graph_type: z.string().nullable(),
    no_index: z.boolean(),
    translations: z
      .record(
        z.string(),
        z.object({
          title: z.string().nullable(),
          page_description: z.string().nullable(),
        }),
      )
      .optional(),
  })
  .optional();

const blogSchema = z.object({
  title: z.string(),
  post_hero: z.object({
    date: z.string().or(z.date()),
    heading: z.string(),
    tags: z.array(z.string()),
    author: z.string(),
    image: z.string(),
    image_alt: z.string(),
  }),
  thumb_image_path: z.string(),
  thumb_image_alt: z.string(),
  seo: seoSchema,
});

// One collection per language for split-by-directory blog bodies. The default
// language lives in ./src/content/blog; each locale mirrors it in blog_<code>.
const blogCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/blog" }),
  schema: blogSchema,
});

const blogFrCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/blog_fr" }),
  schema: blogSchema,
});

const blogDeCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/blog_de" }),
  schema: blogSchema,
});

const pageSchema = z.object({
  title: z.string(),
  hero_block: z.any().optional(),
  content_blocks: z.array(z.any()).optional(),
  seo: seoSchema,
});

const paginatedCollectionSchema = z.object({
  title: z.string(),
  page_size: z.number().positive(),
  seo: seoSchema,
});

const pagesCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,astro}', base: "./src/content/pages" }),
  schema: z.union([paginatedCollectionSchema, pageSchema]),
});

export const collections = {
  blog: blogCollection,
  blog_fr: blogFrCollection,
  blog_de: blogDeCollection,
  pages: pagesCollection,
};
