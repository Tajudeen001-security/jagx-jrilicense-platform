import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://jagx-jrilicense-platform.vercel.app").replace(/\/$/, "");
  return {
    rules: [{ userAgent: "*", allow: ["/", "/agents"], disallow: ["/api/", "/auth/", "/account/", "/settings/"] }],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
