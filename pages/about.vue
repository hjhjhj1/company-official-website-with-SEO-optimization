<template>
  <div class="min-h-screen bg-gray-50">
    <Header />
    
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="max-w-4xl mx-auto">
          <h1 class="text-4xl font-bold text-gray-800 mb-8 text-center">关于我们</h1>
          
          <div class="bg-gray-50 p-8 rounded-xl shadow-sm mb-12">
            <h2 class="text-2xl font-semibold mb-4 text-gray-800">我们的使命</h2>
            <p class="text-gray-600 leading-relaxed">
              我们致力于为客户提供最优质的产品和服务，帮助他们实现业务增长和成功。我们相信，通过创新、协作和卓越的执行力，我们能够成为客户值得信赖的合作伙伴。
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div class="bg-gray-50 p-8 rounded-xl shadow-sm">
              <h2 class="text-2xl font-semibold mb-4 text-gray-800">我们的愿景</h2>
              <p class="text-gray-600 leading-relaxed">
                成为行业领先的解决方案提供商，通过持续创新和技术进步，为客户创造更大的价值。
              </p>
            </div>
            
            <div class="bg-gray-50 p-8 rounded-xl shadow-sm">
              <h2 class="text-2xl font-semibold mb-4 text-gray-800">我们的价值观</h2>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-center gap-2">
                  <span class="text-blue-600">✓</span>
                  客户至上
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-blue-600">✓</span>
                  创新精神
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-blue-600">✓</span>
                  团队协作
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-blue-600">✓</span>
                  诚信正直
                </li>
              </ul>
            </div>
          </div>
          
          <div class="text-center">
            <button class="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors">
              联系我们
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
  title: '关于我们 - 公司官网',
  meta: [
    { name: 'description', content: '了解我们的公司使命、愿景和价值观' },
    { name: 'keywords', content: '关于我们,公司简介,使命,愿景,价值观' },
    { name: 'author', content: '公司官网' }
  ]
})
</script>