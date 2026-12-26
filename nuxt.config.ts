export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },

  modules: ['@pinia/nuxt'],

  css: ['~/assets/css/main.css'],

  components: [
    { path: '~/components/atoms', pathPrefix: false },
    { path: '~/components/molecules', pathPrefix: false },
    { path: '~/components/organisms', pathPrefix: false },
  ],

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      titleTemplate: '%s | ZARÉ',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'ZARÉ — Minimalist yüksek moda, yeni sezon kadın, erkek ve aksesuar koleksiyonları.' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  typescript: {
    strict: true,
    typeCheck: true
  },

  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:3001/api',
      firebaseApiKey: '',
      firebaseAuthDomain: '',
      firebaseProjectId: '',
      firebaseStorageBucket: '',
      firebaseMessagingSenderId: '',
      firebaseAppId: '',
      firebaseMeasurementId: '',
    }
  },

  routeRules: {
    // SSR (Sunucuda render - en az 6 sayfa)
    '/': { ssr: true },
    '/category/**': { ssr: true },
    '/product/**': { ssr: true },
    '/search': { ssr: true },
    '/brands': { ssr: true },
    '/brands/**': { ssr: true },
    '/campaigns': { ssr: true },
    '/campaigns/**': { ssr: true },

    // SSG / Statik HTML (Prerender - en az 4 sayfa)
    '/about': { prerender: true },
    '/faq': { prerender: true },
    '/contact': { prerender: true },
    '/privacy': { prerender: true },
    '/privacy-policy': { prerender: true },
    '/returns': { prerender: true },
    '/terms': { prerender: true },

    // CSR (Sadece istemci tarafında - en az 2 sayfa)
    '/cart': { ssr: false },
    '/checkout': { ssr: false },
    '/checkout/**': { ssr: false },
    '/account': { ssr: false },
    '/account/**': { ssr: false },
    '/favorites': { ssr: false },
    '/login': { ssr: false },
    '/register': { ssr: false },
    '/forgot-password': { ssr: false },
  }
})
