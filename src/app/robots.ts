import type { MetadataRoute } from "next";
import { FRZE_CONFIG } from "@/lib/frze-data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${FRZE_CONFIG.siteUrl}/sitemap.xml`,
  };
}
