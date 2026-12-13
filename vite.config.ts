import { createHash } from 'node:crypto';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { event, eventTitle, httpUrl, registrationUrl, seoDescription } from './src/data/event.ts';

export default defineConfig({
  base: './',
  plugins: [
    tailwindcss(),
    {
      name: 'ivc-event-metadata',
      transformIndexHtml() {
        const canonical = httpUrl(event.publication.canonicalUrl);
        const shareImage = httpUrl(event.publication.socialImage);
        const schema = {
          '@context': 'https://schema.org',
          '@type': 'Event',
          name: event.name,
          description: seoDescription,
          startDate: event.start,
          endDate: event.end,
          eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
          location: {
            '@type': 'Place',
            name: event.venue,
            address: { '@type': 'PostalAddress', addressLocality: event.locality, addressRegion: event.region, addressCountry: event.country },
          },
          organizer: { '@type': 'Organization', name: event.organiser, email: event.email },
          url: canonical,
          image: shareImage,
          offers: event.categories.flatMap(category => {
            const url = httpUrl(category.url) || registrationUrl;
            return url ? [{ '@type': 'Offer', name: category.title, price: category.price, priceCurrency: 'NGN', url }] : [];
          }),
        };
        return [
          { tag: 'title', children: eventTitle },
          { tag: 'meta', attrs: { name: 'description', content: seoDescription } },
          { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
          { tag: 'meta', attrs: { property: 'og:title', content: eventTitle } },
          { tag: 'meta', attrs: { property: 'og:description', content: seoDescription } },
          { tag: 'meta', attrs: { name: 'twitter:card', content: shareImage ? 'summary_large_image' : 'summary' } },
          { tag: 'meta', attrs: { name: 'twitter:title', content: eventTitle } },
          { tag: 'meta', attrs: { name: 'twitter:description', content: seoDescription } },
          ...(canonical ? [
            { tag: 'link', attrs: { rel: 'canonical', href: canonical } },
            { tag: 'meta', attrs: { property: 'og:url', content: canonical } },
          ] : []),
          ...(shareImage ? [
            { tag: 'meta', attrs: { property: 'og:image', content: shareImage } },
            { tag: 'meta', attrs: { name: 'twitter:image', content: shareImage } },
          ] : []),
          { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(schema).replace(/</g, '\\u003c') },
        ].map(tag => ({ ...tag, injectTo: 'head' as const }));
      },
    },
    {
      name: 'flyer-offline-shell',
      apply: 'build',
      generateBundle(_options, bundle) {
        const files = Object.keys(bundle).filter(file => file !== 'index.html');
        const version = createHash('sha256').update(JSON.stringify([event, files])).digest('hex').slice(0, 12);
        this.emitFile({
          type: 'asset',
          fileName: 'sw.js',
          source: `
const prefix = 'ipgon-flyer:' + self.registration.scope + ':';
const cacheName = prefix + '${version}';
const index = new URL('index.html', self.registration.scope).href;
const files = ${JSON.stringify(['index.html', ...files])};
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(
    files.map(file => new URL(file, self.registration.scope).href)
  )).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = event.request.url;
  if (event.request.method !== 'GET' || !url.startsWith(self.registration.scope)) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request, { cache: 'no-cache' }).then(response => {
      if (response.status >= 500) throw new Error('Site unavailable');
      return response;
    }).catch(() => caches.open(cacheName).then(cache => cache.match(index))
      .then(response => response || Response.error())));
    return;
  }
  event.respondWith(caches.open(cacheName).then(cache => cache.match(event.request, { ignoreVary: true }))
    .then(response => response || fetch(event.request)));
});
`,
        });
      },
    },
  ],
});
