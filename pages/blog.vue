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
      <section class="mb-12">
        <h1 class="text-3xl font-bold text-gray-900 mb-4">动态博客</h1>
        <p class="text-lg text-gray-600">查看我们的最新动态和行业资讯。</p>
      </section>

      <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div class="h-48 bg-gray-200 flex items-center justify-center">
            <p class="text-gray-500">图片占位符</p>
          </div>
          <div class="p-6">
            <div class="flex items-center text-sm text-gray-500 mb-3">
              <span>2025-12-20</span>
              <span class="mx-2">•</span>
              <span>行业动态</span>
            </div>
            <h2 class="text-xl font-semibold text-gray-900 mb-3">公司获得行业奖项</h2>
            <p class="text-gray-600 mb-4">我们的产品在行业评选中获得了优秀奖项，这是对我们努力的认可。</p>
            <a href="#" class="text-blue-600 hover:text-blue-800 font-medium">阅读更多 →</a>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div class="h-48 bg-gray-200 flex items-center justify-center">
            <p class="text-gray-500">图片占位符</p>
          </div>
          <div class="p-6">
            <div class="flex items-center text-sm text-gray-500 mb-3">
              <span>2025-12-15</span>
              <span class="mx-2">•</span>
              <span>产品发布</span>
            </div>
            <h2 class="text-xl font-semibold text-gray-900 mb-3">新产品发布</h2>
            <p class="text-gray-600 mb-4">我们发布了全新的产品线，提供更多选择和更好的性能。</p>
            <a href="#" class="text-blue-600 hover:text-blue-800 font-medium">阅读更多 →</a>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div class="h-48 bg-gray-200 flex items-center justify-center">
            <p class="text-gray-500">图片占位符</p>
          </div>
          <div class="p-6">
            <div class="flex items-center text-sm text-gray-500 mb-3">
              <span>2025-12-10</span>
              <span class="mx-2">•</span>
              <span>技术分享</span>
            </div>
            <h2 class="text-xl font-semibold text-gray-900 mb-3">技术创新与发展</h2>
            <p class="text-gray-600 mb-4">我们在技术创新方面取得了重要进展，为客户提供更高效的解决方案。</p>
            <a href="#" class="text-blue-600 hover:text-blue-800 font-medium">阅读更多 →</a>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div class="h-48 bg-gray-200 flex items-center justify-center">
            <p class="text-gray-500">图片占位符</p>
          </div>
          <div class="p-6">
            <div class="flex items-center text-sm text-gray-500 mb-3">
              <span>2025-12-05</span>
              <span class="mx-2">•</span>
              <span>行业资讯</span>
            </div>
            <h2 class="text-xl font-semibold text-gray-900 mb-3">行业趋势分析</h2>
            <p class="text-gray-600 mb-4">我们对行业发展趋势进行了深入分析，为客户提供有价值的参考。</p>
            <a href="#" class="text-blue-600 hover:text-blue-800 font-medium">阅读更多 →</a>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div class="h-48 bg-gray-200 flex items-center justify-center">
            <p class="text-gray-500">图片占位符</p>
          </div>
          <div class="p-6">
            <div class="flex items-center text-sm text-gray-500 mb-3">
              <span>2025-12-01</span>
              <span class="mx-2">•</span>
              <span>公司新闻</span>
            </div>
            <h2 class="text-xl font-semibold text-gray-900 mb-3">公司团队拓展活动</h2>
            <p class="text-gray-600 mb-4">我们组织了团队拓展活动，增强了团队凝聚力和协作能力。</p>
            <a href="#" class="text-blue-600 hover:text-blue-800 font-medium">阅读更多 →</a>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div class="h-48 bg-gray-200 flex items-center justify-center">
            <p class="text-gray-500">图片占位符</p>
          </div>
          <div class="p-6">
            <div class="flex items-center text-sm text-gray-500 mb-3">
              <span>2025-11-25</span>
              <span class="mx-2">•</span>
              <span>客户案例</span>
            </div>
            <h2 class="text-xl font-semibold text-gray-900 mb-3">成功客户案例分享</h2>
            <p class="text-gray-600 mb-4">我们的产品帮助客户取得了成功，这是我们的骄傲。</p>
            <a href="#" class="text-blue-600 hover:text-blue-800 font-medium">阅读更多 →</a>
          </div>
        </div>
      </section>

      <section class="mt-12">
        <div class="flex justify-center">
          <nav class="inline-flex rounded-md shadow-sm">
            <a href="#" class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-l-md hover:bg-gray-50">上一页</a>
            <a href="#" class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border-t border-b border-gray-300 hover:bg-gray-50">1</a>
            <a href="#" class="px-3 py-2 text-sm font-medium text-white bg-blue-600 border border-blue-600 hover:bg-blue-700">2</a>
            <a href="#" class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border-t border-b border-gray-300 hover:bg-gray-50">3</a>
            <a href="#" class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-r-md hover:bg-gray-50">下一页</a>
          </nav>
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
// 可以在这里添加页面逻辑
</script>

<style scoped>
/* 可以在这里添加自定义样式 */
</style>