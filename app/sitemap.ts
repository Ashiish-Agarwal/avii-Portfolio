import type { MetadataRoute } from "next";
import { domain } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `/${domain}`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `/${domain}/rust-developer`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
  ];
}