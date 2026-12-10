export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],
  app: {
    head: {
      title: 'Nuxt Store',
      meta: [
        { name: 'description', content: 'Nuxt 3 Fake Store application' }
      ]
    }
  }
})
