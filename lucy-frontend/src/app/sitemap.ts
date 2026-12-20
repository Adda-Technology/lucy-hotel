import type { MetadataRoute } from "next";
import { SITE_URL } from "@/src/shared/lib/site";

const PAGES = [
  "",
  "/about",
  "/rooms%26suites",
  "/dining",
  "/offers",
  "/events",
  "/things-to-do",
  "/meetings%26events",
  "/weddings%26celebrations",
  "/hotel-information",
  "/hotel-policies",
  "/parking%26transportation",
  "/gallery",
  "/reviews",
  "/faqs",
  "/spa%26wellness",
  "/careers",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((page, index) => ({
    url: new URL(page, SITE_URL).toString(),
    changeFrequency: index === 0 ? "weekly" : "monthly",
    priority: index === 0 ? 1 : 0.7,
  }));
}
