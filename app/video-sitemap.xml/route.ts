import { SEO_LOCALES, pathFor } from '@/lib/seo-content'

// Required for static builds (e.g. Cloudflare Pages).
export const dynamic = 'force-static'

const SITE_URL = 'https://strong-4k.com'

// Hero background video (components/hero.tsx) renders only on the localized
// home pages, not on the region landing pages. Keep in sync with the
// VideoObject in components/structured-data.tsx.
const VIDEO = {
  thumbnailUrl: `${SITE_URL}/images/soccer-hero.png`,
  title: 'STRONG 8K IPTV stadium hero video',
  description:
    'Stadium football action looping behind the STRONG 8K IPTV homepage headline.',
  contentUrl: `${SITE_URL}/videos/soccer-hero.mp4`,
}

function esc(s: string): string {
  return s
    .split('&')
    .join('&amp;')
    .split('<')
    .join('&lt;')
    .split('>')
    .join('&gt;')
    .split('"')
    .join('&quot;')
}

export function GET() {
  const entries = SEO_LOCALES.map(
    (locale) => `  <url>
    <loc>${SITE_URL}${pathFor(locale)}/</loc>
    <video:video>
      <video:thumbnail_loc>${VIDEO.thumbnailUrl}</video:thumbnail_loc>
      <video:title>${esc(VIDEO.title)}</video:title>
      <video:description>${esc(VIDEO.description)}</video:description>
      <video:content_loc>${VIDEO.contentUrl}</video:content_loc>
    </video:video>
  </url>`
  ).join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${entries}
</urlset>
`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}