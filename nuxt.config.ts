// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {}
    }
  },
  app: {
    head: {
      title: '创新科技有限公司 - 专业的技术解决方案提供商',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: '创新科技有限公司是一家专业的技术解决方案提供商，致力于为客户提供高质量的产品和服务。' },
        { name: 'keywords', content: '创新科技, 技术解决方案, 软件开发, 人工智能, 云计算' }
      ]
    }
  }
})
