import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { monasteryPhoto, heroPhoto, tourPhotos } from './src/data/photos.js'
import { localApi } from './server/dev.js'
import { copy, links, site } from './src/data/site.js'

export default defineConfig(({ mode }) => ({
  build: {
    rollupOptions: {
      input: [
        fileURLToPath(new URL('./index.html', import.meta.url)),
        fileURLToPath(new URL(`.${links.photoCredits}`, import.meta.url)),
        fileURLToPath(new URL('./admin.html', import.meta.url)),
      ],
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'local-api',
      configureServer: (server) => useLocalApi(server, mode),
      configurePreviewServer: (server) => useLocalApi(server, mode),
    },
    {
      name: 'site-metadata',
      transformIndexHtml(_, { path }) {
        if (path === links.photoCredits) return photoCreditsTags()
        if (path === '/admin.html') return pageHeadTags('Enquiries')
        const origin = site.domain ? new URL('/', site.domain).href : ''
        const image = origin ? new URL(site.shareImage, origin).href : site.shareImage
        const schema = {
          '@context': 'https://schema.org',
          '@type': 'TravelAgency',
          name: site.name,
          description: site.description,
          areaServed: site.offices.map(({ country }) => country),
          sameAs: site.socials.map(({ url }) => url),
          ...(origin && { url: origin, image }),
        }
        return [
          { tag: 'title', children: escapeText(site.title) },
          { tag: 'meta', attrs: { name: 'description', content: site.description } },
          { tag: 'link', attrs: { rel: 'icon', href: site.favicon } },
          ...Object.entries({
            type: 'website',
            title: site.title,
            description: site.description,
            site_name: site.name,
            image,
            'image:alt': site.shareImageAlt,
            'image:width': '1200',
            'image:height': '630',
            ...(origin && { url: origin }),
          }).map(([property, content]) => ({
            tag: 'meta', attrs: { property: `og:${property}`, content },
          })),
          ...(origin ? [{ tag: 'link', attrs: { rel: 'canonical', href: origin } }] : []),
          {
            tag: 'script',
            attrs: { type: 'application/ld+json' },
            children: JSON.stringify(schema).replaceAll('<', '\\u003c'),
          },
        ].map((tag) => ({ ...tag, injectTo: 'head' }))
      },
    },
  ],
}))

function useLocalApi(server, mode) {
  const env = loadEnv(mode, process.cwd(), ['ADMIN_', 'BLOB_', 'ENQUIRIES_'])
  for (const [key, value] of Object.entries(env)) process.env[key] ??= value
  server.middlewares.use(localApi)
}

function pageHeadTags(title) {
  return [
    { tag: 'title', children: escapeText(`${title} | ${site.name}`), injectTo: 'head' },
    { tag: 'link', attrs: { rel: 'icon', href: site.favicon }, injectTo: 'head' },
  ]
}

function photoCreditsTags() {
  return [
    ...pageHeadTags(copy.photoCredits),
    {
      tag: 'main',
      attrs: { class: 'wrap credits-page' },
      injectTo: 'body',
      children: [
        { tag: 'a', attrs: { href: '/' }, children: escapeText(copy.backToFlyworld) },
        { tag: 'h1', children: escapeText(copy.photoCredits) },
        { tag: 'p', children: escapeText(copy.photoEdits) },
        {
          tag: 'ul',
          children: [heroPhoto, ...tourPhotos, monasteryPhoto].map((photo) => ({
            tag: 'li',
            children: [
              { tag: 'strong', children: escapeText(photo.name) },
              { tag: 'a', attrs: { href: photo.source }, children: escapeText(photo.author) },
              { tag: 'a', attrs: { href: photo.licenseUrl }, children: escapeText(photo.license) },
            ],
          })),
        },
      ],
    },
  ]
}

function escapeText(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}
