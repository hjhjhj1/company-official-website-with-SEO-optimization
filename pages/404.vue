<template>
  <div class="min-h-screen bg-gray-50">
    <Navbar />
    <div class="flex items-center justify-center py-20">
      <div class="max-w-md w-full text-center">
        <h1 class="text-9xl font-bold text-blue-600 mb-4">404</h1>
        <h2 class="text-3xl font-semibold text-gray-900 mb-2">页面未找到</h2>
        <p class="text-gray-600 mb-8">抱歉，您访问的页面不存在或已被移动。</p>
        <NuxtLink to="/" class="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
          返回首页
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: '404 - 页面未找到'
})
</script>