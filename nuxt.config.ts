export default defineNuxtConfig({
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
      title: '公司官网 - 专业服务与解决方案',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: '专业的公司服务，提供优质的解决方案和产品' },
        { name: 'keywords', content: '公司,服务,解决方案,产品,专业' }
      ]
    }
  }
})