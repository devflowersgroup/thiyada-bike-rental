import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const domain = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || 'thiyada-bike-rental.vercel.app'
const origin = new URL(/^https?:\/\//i.test(domain) ? domain : `https://${domain}`).origin
const robots = process.env.PUBLIC_LAUNCH === 'true' ? 'index,follow,max-image-preview:large' : 'noindex,follow'
const brand = 'Thiyada Bike Rental'
const poster = `${origin}/images/poster.webp`

const pages = {
  en: {
    url: `${origin}/`,
    locale: 'en_US',
    title: 'Motorbike & Scooter Rental in Hua Hin | Thiyada Bike Rental',
    description: 'Explore Hua Hin with a scooter, sport bike or adventure motorcycle. Compare daily and monthly rates and ask Thiyada about hotel delivery on WhatsApp.',
    imageAlt: 'Thiyada Bike Rental in Hua Hin, Thailand',
  },
  th: {
    url: `${origin}/th/`,
    locale: 'th_TH',
    title: 'เช่ามอเตอร์ไซค์และสกู๊ตเตอร์ในหัวหิน | Thiyada Bike Rental',
    description: 'เช่าสกู๊ตเตอร์ รถสปอร์ต หรือรถแอดเวนเจอร์เที่ยวหัวหิน ดูราคาตั้งแต่รายวันถึงรายเดือน สอบถามรถว่างและบริการส่งรถถึงโรงแรมกับ Thiyada ผ่าน WhatsApp',
    imageAlt: 'Thiyada Bike Rental ร้านเช่ามอเตอร์ไซค์ในหัวหิน ประเทศไทย',
  },
}

function localizedHtml(template: string, lang: keyof typeof pages) {
  const page = pages[lang]
  const alternate = pages[lang === 'en' ? 'th' : 'en']
  const business = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${origin}/#business`,
    name: brand,
    url: pages.en.url,
    image: poster,
    description: page.description,
    telephone: '+66826575485',
    currenciesAccepted: 'THB',
    address: {
      '@type': 'PostalAddress', streetAddress: '299/2 Moo 7', addressLocality: 'Hua Hin',
      addressRegion: 'Prachuap Khiri Khan', postalCode: '77110', addressCountry: 'TH',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 12.578885, longitude: 99.925446 },
    hasMap: 'https://www.google.com/maps/search/?api=1&query=12.578885,99.925446',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '10:00', closes: '18:00',
    },
    sameAs: ['https://www.facebook.com/profile.php?id=61586990399778'],
  }
  const title = page.title.replaceAll('&', '&amp;')
  const metadata = `<title>${title}</title>
    <meta name="description" content="${page.description}">
    <meta name="robots" content="${robots}">
    <link rel="canonical" href="${page.url}">
    <link rel="alternate" hreflang="en" href="${pages.en.url}">
    <link rel="alternate" hreflang="th" href="${pages.th.url}">
    <link rel="alternate" hreflang="x-default" href="${pages.en.url}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${brand}">
    <meta property="og:locale" content="${page.locale}">
    <meta property="og:locale:alternate" content="${alternate.locale}">
    <meta property="og:url" content="${page.url}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${page.description}">
    <meta property="og:image" content="${poster}">
    <meta property="og:image:type" content="image/webp">
    <meta property="og:image:width" content="1254">
    <meta property="og:image:height" content="1254">
    <meta property="og:image:alt" content="${page.imageAlt}">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${page.description}">
    <meta name="twitter:image" content="${poster}">
    <meta name="twitter:image:alt" content="${page.imageAlt}">
    <script type="application/ld+json">${JSON.stringify(business)}</script>`
  return template
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace('<!-- localized metadata -->', metadata)
}

function localizedPages(): Plugin {
  return {
    name: 'thiyada-localized-pages',
    transformIndexHtml(html, context) {
      if (!context.server) return
      const path = context.originalUrl || context.path
      return localizedHtml(html, /^\/th(?:[/?#]|$)/.test(path) ? 'th' : 'en')
    },
    generateBundle: {
      // Both language pages use the same hashed JavaScript and CSS emitted by Vite.
      order: 'post',
      handler(_, bundle) {
        const entry = bundle['index.html']
        if (!entry || entry.type !== 'asset') return
        const template = entry.source.toString()
        entry.source = localizedHtml(template, 'en')
        const emit = (fileName: string, source: string) => this.emitFile({ type: 'asset', fileName, source })
        emit('th/index.html', localizedHtml(template, 'th'))
        emit('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
        emit('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${pages.en.url}</loc></url>
  <url><loc>${pages.th.url}</loc></url>
</urlset>
`)
      },
    },
  }
}

export default defineConfig({ plugins: [react(), tailwindcss(), localizedPages()] })
