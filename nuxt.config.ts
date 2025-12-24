// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  compatibilityDate: '2025-12-24',
  app: {
    head: {
      title: '公司官网 - 专业的企业解决方案',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: '我们提供专业的企业解决方案，帮助您的业务增长' },
        { name: 'keywords', content: '公司官网,企业解决方案,专业服务' }
      ]
    }
  },
  ssr: true
})
