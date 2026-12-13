import type { MetadataRoute } from "next";
import { company } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] },
    sitemap: [`${company.website}/sitemap.xml`, "https://www.grimmfirepump.com/industry-news-map.xml"],
  };
}
