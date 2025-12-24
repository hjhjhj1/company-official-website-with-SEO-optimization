<template>
  <div class="min-h-screen bg-gray-50">
    <Header />
    
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="max-w-4xl mx-auto">
          <h1 class="text-4xl font-bold text-gray-800 mb-8 text-center">动态博客</h1>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div class="h-48 bg-blue-500 flex items-center justify-center">
                <span class="text-white text-4xl">📝</span>
              </div>
              <div class="p-6">
                <div class="flex items-center text-gray-500 text-sm mb-3">
                  <span class="mr-4">📅 2025-12-24</span>
                  <span>👤 管理员</span>
                </div>
                <h2 class="text-xl font-semibold mb-3 text-gray-800 hover:text-blue-600 transition-colors">
                  如何优化您的网站SEO
                </h2>
                <p class="text-gray-600 mb-4 line-clamp-3">
                  了解最新的SEO优化技巧和策略，帮助您的网站在搜索引擎中获得更好的排名...
                </p>
                <button class="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                  阅读更多 →
                </button>
              </div>
            </div>
            
            <div class="bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div class="h-48 bg-green-500 flex items-center justify-center">
                <span class="text-white text-4xl">🚀</span>
              </div>
              <div class="p-6">
                <div class="flex items-center text-gray-500 text-sm mb-3">
                  <span class="mr-4">📅 2025-12-23</span>
                  <span>👤 技术团队</span>
                </div>
                <h2 class="text-xl font-semibold mb-3 text-gray-800 hover:text-blue-600 transition-colors">
                  2026年Web开发趋势预测
                </h2>
                <p class="text-gray-600 mb-4 line-clamp-3">
                  展望未来一年的Web开发趋势，包括人工智能、WebAssembly、低代码平台等...
                </p>
                <button class="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                  阅读更多 →
                </button>
              </div>
            </div>
            
            <div class="bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div class="h-48 bg-purple-500 flex items-center justify-center">
                <span class="text-white text-4xl">💡</span>
              </div>
              <div class="p-6">
                <div class="flex items-center text-gray-500 text-sm mb-3">
                  <span class="mr-4">📅 2025-12-22</span>
                  <span>👤 设计团队</span>
                </div>
                <h2 class="text-xl font-semibold mb-3 text-gray-800 hover:text-blue-600 transition-colors">
                  现代UI设计原则与实践
                </h2>
                <p class="text-gray-600 mb-4 line-clamp-3">
                  掌握现代UI设计的核心原则，包括视觉层次、交互设计、响应式布局等...
                </p>
                <button class="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                  阅读更多 →
                </button>
              </div>
            </div>
            
            <div class="bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div class="h-48 bg-orange-500 flex items-center justify-center">
                <span class="text-white text-4xl">🔧</span>
              </div>
              <div class="p-6">
                <div class="flex items-center text-gray-500 text-sm mb-3">
                  <span class="mr-4">📅 2025-12-21</span>
                  <span>👤 技术团队</span>
                </div>
                <h2 class="text-xl font-semibold mb-3 text-gray-800 hover:text-blue-600 transition-colors">
                  前端性能优化最佳实践
                </h2>
                <p class="text-gray-600 mb-4 line-clamp-3">
                  学习如何优化前端应用性能，包括代码分割、懒加载、缓存策略等...
                </p>
                <button class="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                  阅读更多 →
                </button>
              </div>
            </div>
          </div>
          
          <div class="text-center mt-12">
            <button class="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors">
              加载更多
            </button>
          </div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script setup>
useHead({
  title: '动态博客 - 公司官网',
  meta: [
    { name: 'description', content: '了解最新的行业动态、技术资讯和公司新闻' },
    { name: 'keywords', content: '博客,动态,新闻,技术资讯,行业动态' },
    { name: 'author', content: '公司官网' }
  ]
})
</script>