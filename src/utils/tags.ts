import type { CollectionEntry } from "astro:content";
import tags from "../../data/tags.json";

type Tag = {
  slug: string;
  name?: string | null;
  translations?: Record<string, string | null> | null;
};

/** A tag's name in a locale. A blank translation shows the English. */
export function tagName(slug: string, locale?: string): string {
  const tag = (tags as Tag[]).find((item) => item.slug === slug);
  return (locale && tag?.translations?.[locale]) || tag?.name || slug;
}

/**
 * Tags used in any language. Every language builds a page for each one, because
 * Rosey fills a missing `/fr/tags/x/` with a copy of the English page.
 */
export function usedTags(posts: CollectionEntry<"blog" | "blog_fr" | "blog_de">[]): string[] {
  return [...new Set(posts.flatMap((post) => post.data.post_hero.tags))];
}
