import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { products } from "@/lib/content";
import { publishedPosts } from "@/lib/blog";
import { cities } from "@/lib/cities";
import { allListings } from "@/lib/listings";

// Picks up new blog posts as they go live.
export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/design",
    ...allListings().map((l) => l.path),
    ...products.map((p) => `/${p.slug}`),
    "/faqs",
    "/blog",
    ...publishedPosts().map((p) => `/blog/${p.slug}`),
    "/number-plates-essex",
    "/number-plates",
    ...cities.map((c) => `/number-plates/${c.slug}`),
    "/trade",
    "/reviews",
    "/sell-plate",
    "/private-plates",
    "/about",
    "/contact",
    "/legal",
    "/upload-documents",
    "/track",
    "/refund-request",
    "/delivery",
    "/returns-policy",
    "/terms-conditions",
    "/privacy-policy",
  ];
  const posts = new Map(publishedPosts().map((p) => [`/blog/${p.slug}`, p.date]));
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    ...(posts.has(p) && { lastModified: posts.get(p) }),
    priority: p === "" ? 1 : p === "/design" || products.some((x) => `/${x.slug}` === p) ? 0.9 : p.startsWith("/blog/") ? 0.6 : 0.7,
  }));
}
