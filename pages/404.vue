<template>
  <div class="container mx-auto px-4 py-8">
    <header class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-gray-800">公司官网</h1>
      <nav>
        <ul class="flex space-x-6">
          <li><a href="/" class="text-gray-600 hover:text-blue-600">首页</a></li>
          <li><a href="/about" class="text-gray-600 hover:text-blue-600">关于我们</a></li>
          <li><a href="/blog" class="text-gray-600 hover:text-blue-600">博客</a></li>
        </ul>
      </nav>
    </header>
    
    <main class="mb-12 text-center py-12">
      <h2 class="text-4xl font-bold text-gray-800 mb-4">404</h2>
      <p class="text-xl text-gray-600 mb-8">页面未找到</p>
      <a href="/" class="text-blue-600 hover:text-blue-800 text-lg">返回首页</a>
    </main>
    
    <footer class="border-t pt-8">
      <p class="text-gray-600 text-center">© 2024 公司官网. 保留所有权利。</p>
    </footer>
  </div>
</template>

<script setup>
useHead({
  statusCode: 404
})
</script>
