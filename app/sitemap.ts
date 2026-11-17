import type { MetadataRoute } from "next";

const base = "https://immediatenext-gen.net";

const pages = [
  { path: "/", priority: 1 },
  { path: "/ai-trading-platform/", priority: 0.9 },
  { path: "/ai-trading-chart-analysis/", priority: 0.9 },
  { path: "/automated-trading-system/", priority: 0.9 },
  { path: "/automated-trading-software/", priority: 0.9 },
  { path: "/ai-trading-assistant/", priority: 0.9 },
  { path: "/contact/", priority: 0.7 },
  { path: "/terms-and-conditions/", priority: 0.3 },
  { path: "/privacy-policy/", priority: 0.3 },
  { path: "/risk-disclosure/", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: `${base}${p.path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: p.priority,
  }));
}
