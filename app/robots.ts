import type { MetadataRoute } from "next"

const BASE_URL = "https://strong-4k.com"

export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/_next/static/media/", "/favicon.ico", "/*.woff2"],
    },
    sitemap: [`${BASE_URL}/sitemap.xml`, `${BASE_URL}/video-sitemap.xml`],
    host: BASE_URL,
  }
}
