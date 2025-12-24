<template>
  <div class="min-h-screen bg-gray-100">
    <header class="bg-white shadow-sm">
      <div class="container mx-auto px-4 py-4 flex justify-between items-center">
        <div class="text-2xl font-bold text-blue-600">公司名称</div>
        <nav>
          <ul class="flex space-x-6">
            <li><a href="/" class="text-gray-700 hover:text-blue-600">首页</a></li>
            <li><a href="/about" class="text-gray-700 hover:text-blue-600">关于我们</a></li>
            <li><a href="/blog" class="text-gray-700 hover:text-blue-600">动态博客</a></li>
          </ul>
        </nav>
      </div>
    </header>

    <main class="container mx-auto px-4 py-8">
      <section class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">欢迎来到我们的公司官网</h1>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">我们是一家专业的公司，提供高质量的产品和服务。</p>
      </section>

      <section class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <h2 class="text-xl font-semibold text-gray-900 mb-3">产品与服务</h2>
          <p class="text-gray-600">我们提供多种高质量的产品和服务，满足您的各种需求。</p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <h2 class="text-xl font-semibold text-gray-900 mb-3">公司文化</h2>
          <p class="text-gray-600">我们秉承诚信、创新、卓越的价值观，为客户创造价值。</p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <h2 class="text-xl font-semibold text-gray-900 mb-3">联系方式</h2>
          <p class="text-gray-600">欢迎联系我们，了解更多信息。</p>
        </div>
      </section>

      <section class="bg-white p-8 rounded-lg shadow-md">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">最新动态</h2>
        <div class="space-y-4">
          <div class="border-b border-gray-200 pb-4">
            <h3 class="text-lg font-semibold text-gray-900">公司获得行业奖项</h3>
            <p class="text-gray-600">我们的产品在行业评选中获得了优秀奖项，这是对我们努力的认可。</p>
            <p class="text-sm text-gray-500 mt-2">发布于 2025-12-20</p>
          </div>
          <div class="border-b border-gray-200 pb-4">
            <h3 class="text-lg font-semibold text-gray-900">新产品发布</h3>
            <p class="text-gray-600">我们发布了全新的产品线，提供更多选择和更好的性能。</p>
            <p class="text-sm text-gray-500 mt-2">发布于 2025-12-15</p>
          </div>
        </div>
      </section>
    </main>

    <footer class="bg-gray-800 text-white py-8">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 class="text-lg font-semibold mb-4">关于我们</h3>
            <p class="text-gray-300">我们是一家专业的公司，致力于提供高质量的产品和服务。</p>
          </div>
          <div>
            <h3 class="text-lg font-semibold mb-4">联系方式</h3>
            <p class="text-gray-300">电话：123-456-7890</p>
            <p class="text-gray-300">邮箱：info@company.com</p>
          </div>
          <div>
            <h3 class="text-lg font-semibold mb-4">快速链接</h3>
            <ul class="space-y-2">
              <li><a href="/" class="text-gray-300 hover:text-white">首页</a></li>
              <li><a href="/about" class="text-gray-300 hover:text-white">关于我们</a></li>
              <li><a href="/blog" class="text-gray-300 hover:text-white">动态博客</a></li>
            </ul>
          </div>
        </div>
        <div class="mt-8 text-center text-gray-400">
          <p>&copy; 2025 公司名称. 保留所有权利.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
useHead({
  title: '公司官网 - 首页',
  meta: [
    { name: 'description', content: '欢迎来到我们的公司官网，了解我们的产品、服务和最新动态。' },
    { name: 'keywords', content: '公司官网,产品,服务,动态' },
    { property: 'og:title', content: '公司官网 - 首页' },
    { property: 'og:description', content: '欢迎来到我们的公司官网，了解我们的产品、服务和最新动态。' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://www.company.com/' },
  ]
})
</script>

<style scoped>
/* 可以在这里添加自定义样式 */
</style>