<template>
  <div class="container mx-auto px-4 py-8">
    <header class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-gray-800">公司官网</h1>
      <nav>
        <ul class="flex space-x-6">
          <li><a href="/" class="text-gray-600 hover:text-blue-600">首页</a></li>
          <li><a href="/about" class="text-gray-600 hover:text-blue-600">关于我们</a></li>
          <li><a href="/blog" class="text-blue-600 hover:text-blue-800">博客</a></li>
        </ul>
      </nav>
    </header>
    
    <main class="mb-12">
      <div v-if="post" class="mb-8">
        <h2 class="text-2xl font-semibold mb-4">{{ post.title }}</h2>
        <p class="text-gray-600 mb-6">{{ post.date }}</p>
        <div class="prose max-w-none">
          <p class="text-gray-700 mb-4">{{ post.content }}</p>
        </div>
      </div>
      
      <div v-else class="text-center py-12">
        <p class="text-gray-600">文章不存在</p>
        <a href="/blog" class="text-blue-600 hover:text-blue-800 mt-4 inline-block">返回博客列表</a>
      </div>
    </main>
    
    <footer class="border-t pt-8">
      <p class="text-gray-600 text-center">© 2024 公司官网. 保留所有权利。</p>
    </footer>
  </div>
</template>

<script setup>
const route = useRoute()
const { data: post } = await useFetch(`/api/blog/${route.params.id}`)
</script>
