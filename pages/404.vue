<template>
  <div class="error-404 text-center py-16">
    <h2 class="text-6xl font-bold mb-4 text-blue-600">404</h2>
    <h3 class="text-2xl font-semibold mb-4">页面未找到</h3>
    <p class="text-gray-600 mb-8">抱歉，您访问的页面不存在或已被移动。</p>
    <NuxtLink to="/" class="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition duration-300">
      返回首页
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: '404 - 页面未找到'
})

// 设置 404 状态码
useServerSeoMeta({
  // 状态码将通过 Nuxt 的内置机制处理
})

// 在服务端设置状态码
if (process.server) {
  const event = useRequestEvent()
  if (event) {
    event.node.res.statusCode = 404
  }
}
</script>