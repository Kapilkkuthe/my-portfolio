import { getCollection, type CollectionEntry } from "astro:content";

export const POSTS_PER_PAGE = 6;

const displayDateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

/** Format Date in UTC as YYYY-MM-DD with zero timezone shift. */
export function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Format Date in UTC as "MMMM d, yyyy" with zero timezone shift. */
export function formatDisplayDate(date: Date): string {
  return displayDateFormatter.format(date);
}

/** Return all blog posts sorted newest-first by date (tie-broken by id). */
export async function getSortedPosts(): Promise<CollectionEntry<"blog">[]> {
  const posts = await getCollection("blog");
  return posts.sort((a, b) => {
    const diff = b.data.date.valueOf() - a.data.date.valueOf();
    return diff !== 0 ? diff : a.id.localeCompare(b.id);
  });
}

/** Build post summary matching description -> excerpt -> 150-char plain-text fallback. */
export function getPostSummary(post: CollectionEntry<"blog">): string {
  if (post.data.description) return post.data.description;
  if (post.data.excerpt) return post.data.excerpt;

  const plain = (post.body ?? "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_~-]+/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (plain.length <= 150) return plain;
  return `${plain.slice(0, 150).trimEnd()}...`;
}
