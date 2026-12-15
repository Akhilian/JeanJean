import tailwindcss from '@tailwindcss/vite'

const siteUrl = 'https://www.jeanjeanrestaurant.fr'
const description = 'Jeanjean, c’est un bistrot moderne à l’ambiance chaleureuse. '
  + 'Avec un menu rythmé par les saisons, les plats sont conçus sous vos yeux à partir de produits bruts.'

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', 'nuxt-gtag'],

  app: {
    head: {
      title: 'Jeanjean - Bistrot de saison',
      htmlAttrs: { lang: 'fr' },
      meta: [
        { name: 'description', content: description },
        { property: 'og:title', content: 'Jeanjean, bistrot moderne au cœur du quartier Garibaldi' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: siteUrl },
        { property: 'og:image', content: `${siteUrl}/bg-jeanjean.webp` },
        { property: 'og:description', content: description },
        { property: 'og:site_name', content: 'Jeanjean' },
        { property: 'og:locale', content: 'fr_FR' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'canonical', href: siteUrl },
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  // Le restaurant dépose ses menus (menu.pdf) dans static/ via l'interface GitHub :
  // on garde ce dossier comme dossier public pour ne pas changer sa procédure.
  dir: {
    public: 'static',
  },

  compatibilityDate: '2026-12-01',

  vite: {
    plugins: [tailwindcss()],
  },

  eslint: {
    config: {
      stylistic: true,
    },
  },

  gtag: {
    id: 'G-8R5TVLHPNG',
    // Consentement refusé par défaut (RGPD) : aucun cookie Analytics tant
    // qu'un bandeau de consentement ne l'a pas accordé.
    initCommands: [
      ['consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
      }],
    ],
  },
})
