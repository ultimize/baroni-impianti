import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/chi-siamo', destination: '/specialista-elettrico-sestri-levante', permanent: true },
      { source: '/servizi', destination: '/elettricista-a-chiavari-e-sestri-levante', permanent: true },
      { source: '/servizi/impianti-cablati', destination: '/progettazione-impianti-rete-cablata-a-sestri-levante', permanent: true },
      { source: '/servizi/impianti-sicurezza', destination: '/progettazione-e-realizzazione-impianti-di-sicurezza-sestri-levante', permanent: true },
      { source: '/servizi/protezione-spd', destination: '/protezione-dalle-scariche-atmosferiche-installazione-spd', permanent: true },
      { source: '/blog', destination: '/blog-per-elettricisti', permanent: true },
      // Alias comuni del feed RSS: una sola sorgente di verita' su /feed.xml
      { source: '/rss.xml', destination: '/feed.xml', permanent: true },
      { source: '/feed', destination: '/feed.xml', permanent: true },
      { source: '/2024/01/30/realizzazione-di-impianti-digitali-integrati', destination: '/realizzazione-di-impianti-digitali-integrati', permanent: true },

      // URL legacy WordPress segnalati come 404 in Search Console (dic 2026)
      { source: '/blog/:path+', destination: '/blog-per-elettricisti/:path+', permanent: true },
      { source: '/category/blog/:slug', destination: '/blog-per-elettricisti/categoria/:slug', permanent: true },
      { source: '/category/:slug', destination: '/blog-per-elettricisti/categoria/:slug', permanent: true },
      { source: '/:wp(sitemap_index|page-sitemap|post-sitemap|category-sitemap|post_tag-sitemap).xml', destination: '/sitemap.xml', permanent: true },
      { source: '/tag/:slug/page/:n',destination: '/blog-per-elettricisti/tag/:slug', permanent: true },
      { source: '/tag/:slug', destination: '/blog-per-elettricisti/tag/:slug', permanent: true },
      // Pagine allegato WP (/aaaa/mm/gg/articolo/allegato) -> articolo
      { source: '/:y(\\d{4})/:m(\\d{2})/:d(\\d{2})/:slug/:attachment', destination: '/:y/:m/:d/:slug', permanent: true },
      // Vecchie pagine servizio -> pagina servizio attuale piu' vicina
      { source: '/assistenza-dispositivi-spd-genova', destination: '/protezione-dalle-scariche-atmosferiche-installazione-spd', permanent: true },
      { source: '/protezione-dalle-scariche-atmosferiche-installazione-spd/:sub', destination: '/protezione-dalle-scariche-atmosferiche-installazione-spd', permanent: true },
      { source: '/specialisti-impianti-antintrusione-genova', destination: '/progettazione-e-realizzazione-impianti-di-sicurezza-sestri-levante', permanent: true },
      { source: '/cosa-si-intende-per-assistenza-impianto-tvcc', destination: '/progettazione-e-realizzazione-impianti-di-sicurezza-sestri-levante', permanent: true },
      { source: '/2025/11/07/assistenza-impianto-tvcc-in-provincia-di-genoa', destination: '/progettazione-e-realizzazione-impianti-di-sicurezza-sestri-levante', permanent: true },
      { source: '/assistenza-elettrica-in-provincia-di-genova/allarme-intrusione', destination: '/progettazione-e-realizzazione-impianti-di-sicurezza-sestri-levante', permanent: true },
      { source: '/assistenza-elettrica-in-provincia-di-genova/:sub*', destination: '/elettricista-a-chiavari-e-sestri-levante', permanent: true },
      { source: '/realizzazione-impianti-diffusione-sonora-a-sestri-levante', destination: '/elettricista-a-chiavari-e-sestri-levante', permanent: true },
      { source: '/elettricista-a-chiavari-e-sestri-levante/:sub', destination: '/elettricista-a-chiavari-e-sestri-levante', permanent: true },
      { source: '/specialista-elettrico-sestri-levante/:sub', destination: '/specialista-elettrico-sestri-levante', permanent: true },
      { source: '/bonus-sicurezza-2025', destination: '/2026/06/04/bonus-fiscali-ecobonus-impianto-elettrico-2026', permanent: true },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "igtwzuxufrdflhmwuzpq.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "secure.gravatar.com",
      },
    ],
  },
}

export default nextConfig
