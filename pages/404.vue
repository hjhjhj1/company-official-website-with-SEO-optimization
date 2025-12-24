<template>
  <div class="text-center py-20">
    <h1 class="text-6xl font-bold text-gray-900 mb-4">404</h1>
    <h2 class="text-2xl font-semibold text-gray-600 mb-8">页面未找到</h2>
    <NuxtLink to="/" class="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
      返回首页
    </NuxtLink>
  </div>
</template>

<script setup>
useHead({
  statusCode: 404
})
</script>