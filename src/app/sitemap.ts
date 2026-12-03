import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/services";
import { SITE_URL } from "@/lib/site";
import { CHAPTERS } from "@/content/handbook";
import { LANGUAGES, LEVELS, isAvailable, lessonHref, lessonsInOrder } from "@/lib/programming";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    priority,
  });

  return [
    page("/", 1),
    page("/about", 0.8),
    page("/products/resultsportal", 0.9),
    page("/programming", 0.8),
    page("/handbook", 0.8),
    page("/handbook/glossary", 0.5),
    ...CHAPTERS.filter((c) => c.body).map((c) => page(`/handbook/${c.slug}`, 0.7)),
    page("/chat", 0.5),
    page("/privacy", 0.3),
    page("/terms", 0.3),
    page("/security", 0.3),
    ...SERVICES.map((s) => page(`/services/${s.slug}`, 0.7)),
    ...LANGUAGES.filter(isAvailable).flatMap((l) => [
      page(`/programming/${l.slug}`, 0.7),
      ...LEVELS.map((level) => page(`/programming/${l.slug}/${level}`, 0.6)),
      ...lessonsInOrder(l).map(({ level, lesson }) => page(lessonHref(l.slug, level, lesson.slug), 0.6)),
    ]),
  ];
}
