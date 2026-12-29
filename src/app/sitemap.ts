import type { MetadataRoute } from "next";
import { policies } from "@/data/policies";
import { site } from "@/data/site";

const pages = ["", "/services", "/cargo", "/courier", "/pricing", "/calculator", "/track", "/book", "/about", "/help", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...Object.keys(policies).map((slug) => `/policies/${slug}`)].map((path) => ({ url: `${site.url}${path || "/"}` }));
}
