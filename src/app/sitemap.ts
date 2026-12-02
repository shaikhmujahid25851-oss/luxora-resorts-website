import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { rooms } from "@/data/rooms";

const staticRoutes = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/rooms", priority: 0.9 },
  { path: "/experiences", priority: 0.7 },
  { path: "/dining", priority: 0.7 },
  { path: "/spa", priority: 0.7 },
  { path: "/gallery", priority: 0.6 },
  { path: "/offers", priority: 0.7 },
  { path: "/booking", priority: 0.9 },
  { path: "/contact", priority: 0.6 },
  { path: "/faqs", priority: 0.5 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...staticRoutes.map((r) => ({
      url: `${siteConfig.url}${r.path === "/" ? "" : r.path}`,
      lastModified,
      priority: r.priority,
    })),
    ...rooms.map((room) => ({
      url: `${siteConfig.url}/rooms/${room.slug}`,
      lastModified,
      priority: 0.8,
    })),
  ];
}
