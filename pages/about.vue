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
        <h1 class="text-3xl font-bold text-gray-900 mb-4">关于我们</h1>
        <p class="text-lg text-gray-600 mb-6">我们是一家专业的公司，致力于为客户提供高质量的产品和服务。</p>
      </section>

      <section class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div class="bg-white p-6 rounded-lg shadow-md">
          <h2 class="text-xl font-semibold text-gray-900 mb-4">公司简介</h2>
          <p class="text-gray-600 mb-4">我们成立于2010年，总部位于中国上海。经过多年的发展，我们已经成为行业内的领先企业。</p>
          <p class="text-gray-600">我们的团队由一群经验丰富、充满激情的专业人士组成，他们致力于为客户提供最好的解决方案。</p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow-md">
          <h2 class="text-xl font-semibold text-gray-900 mb-4">公司愿景</h2>
          <p class="text-gray-600 mb-4">我们的愿景是成为行业内的领导者，为客户创造价值，为社会做出贡献。</p>
          <p class="text-gray-600">我们相信，通过不断创新和努力，我们能够实现这一目标。</p>
        </div>
      </section>

      <section class="bg-white p-8 rounded-lg shadow-md mb-12">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">我们的团队</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div class="text-center">
            <div class="w-24 h-24 rounded-full bg-blue-100 mx-auto mb-4 flex items-center justify-center">
              <span class="text-2xl font-bold text-blue-600">CEO</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900">张三</h3>
            <p class="text-gray-600">首席执行官</p>
          </div>
          <div class="text-center">
            <div class="w-24 h-24 rounded-full bg-blue-100 mx-auto mb-4 flex items-center justify-center">
              <span class="text-2xl font-bold text-blue-600">CTO</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900">李四</h3>
            <p class="text-gray-600">首席技术官</p>
          </div>
          <div class="text-center">
            <div class="w-24 h-24 rounded-full bg-blue-100 mx-auto mb-4 flex items-center justify-center">
              <span class="text-2xl font-bold text-blue-600">CFO</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900">王五</h3>
            <p class="text-gray-600">首席财务官</p>
          </div>
        </div>
      </section>

      <section class="bg-white p-8 rounded-lg shadow-md">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">联系方式</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 class="text-lg font-semibold text-gray-900 mb-3">公司地址</h3>
            <p class="text-gray-600">上海市浦东新区张江高科技园区博云路2号</p>
            <p class="text-gray-600 mt-2">电话：123-456-7890</p>
            <p class="text-gray-600 mt-2">邮箱：info@company.com</p>
          </div>
          <div>
            <h3 class="text-lg font-semibold text-gray-900 mb-3">地图</h3>
            <div class="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
              <p class="text-gray-500">地图占位符</p>
            </div>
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
  title: '公司官网 - 关于我们',
  meta: [
    { name: 'description', content: '了解我们的公司、团队和价值观，以及我们的联系方式。' },
    { name: 'keywords', content: '公司官网,关于我们,团队,价值观,联系方式' },
    { property: 'og:title', content: '公司官网 - 关于我们' },
    { property: 'og:description', content: '了解我们的公司、团队和价值观，以及我们的联系方式。' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://www.company.com/about' },
  ]
})
</script>

<style scoped>
/* 可以在这里添加自定义样式 */
</style>