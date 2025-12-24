<template>
  <div class="min-h-screen bg-gray-50">
    <Header />
    
    <section class="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div class="container mx-auto px-4">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-5xl font-bold mb-6">欢迎来到我们的公司</h1>
          <p class="text-xl mb-8 opacity-90">专注于提供高质量的产品和服务</p>
          <div class="flex flex-wrap justify-center gap-4">
            <button class="px-8 py-3 bg-white text-blue-600 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              了解更多
            </button>
            <button class="px-8 py-3 bg-transparent border-2 border-white rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              联系我们
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-800 mb-4">我们的服务</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">我们提供全方位的解决方案，满足您的各种需求</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div class="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <span class="text-blue-600 text-2xl">🚀</span>
            </div>
            <h3 class="text-xl font-semibold mb-3">产品开发</h3>
            <p class="text-gray-600">专业的产品开发团队，为您打造高质量的软件产品</p>
          </div>
          
          <div class="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <span class="text-green-600 text-2xl">💡</span>
            </div>
            <h3 class="text-xl font-semibold mb-3">设计服务</h3>
            <p class="text-gray-600">创意设计团队，为您提供专业的UI/UX设计服务</p>
          </div>
          
          <div class="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
              <span class="text-purple-600 text-2xl">🔧</span>
            </div>
            <h3 class="text-xl font-semibold mb-3">技术支持</h3>
            <p class="text-gray-600">24/7技术支持，确保您的业务顺利运行</p>
          </div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script setup>
useHead({
  title: '首页 - 公司官网',
  meta: [
    { name: 'description', content: '我们是一家专注于提供高质量产品和服务的公司' },
    { name: 'keywords', content: '公司,产品,服务,解决方案' },
    { name: 'author', content: '公司官网' }
  ]
})
</script>