import type { MetadataRoute } from "next";

const base = "https://www.titicoexports.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/legacy`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/craft`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/collections`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/manufacturing`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/privacy-policy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ];
}
