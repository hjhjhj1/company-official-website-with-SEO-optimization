<template>
  <div class="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
    <div class="text-center">
      <div class="text-8xl font-bold text-blue-600 mb-6">404</div>
      <h1 class="text-4xl font-bold text-gray-800 mb-4">页面未找到</h1>
      <p class="text-gray-600 mb-8 max-w-xl mx-auto">
        抱歉，您访问的页面不存在或已被移动。请检查URL是否正确，或返回首页继续浏览。
      </p>
      <NuxtLink to="/" class="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors">
        返回首页
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
useHead({
  title: '404 - 页面未找到',
  meta: [
    { name: 'description', content: '您访问的页面不存在或已被移动' },
    { name: 'robots', content: 'noindex, nofollow' }
  ]
})

definePageMeta({
  statusCode: 404
})
</script>