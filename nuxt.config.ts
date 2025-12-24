export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/tailwind.css'],
  compatibilityDate: '2025-12-24',
  app: {
    head: {
      title: '公司官网 - 专业的解决方案提供商',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: '我们是一家专业的解决方案提供商，致力于为客户提供优质的产品和服务。' },
        { name: 'keywords', content: '公司官网, 解决方案, 专业服务' }
      ]
    }
  }
})