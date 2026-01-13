<template>
  <div class="min-h-screen bg-gray-50">
    <Navbar />
    <header class="bg-white shadow-sm mt-16">
      <div class="container mx-auto px-4 py-6">
        <h1 class="text-3xl font-bold text-gray-900">{{ blogData?.title }}</h1>
      </div>
    </header>
    <main class="container mx-auto px-4 py-8">
      <article v-if="blog" class="bg-white p-8 rounded-lg shadow-md">
        <div class="mb-4 text-gray-500">
          <span>作者: {{ blog.author }}</span> | <span>发布日期: {{ blog.date }}</span>
        </div>
        <div class="prose max-w-none text-gray-700">
          {{ blog.content }}
        </div>
      </article>
      <div v-else class="bg-white p-8 rounded-lg shadow-md">
        <p class="text-gray-600">加载中...</p>
      </div>
    </main>
    <footer class="bg-gray-900 text-white py-6">
      <div class="container mx-auto px-4 text-center">
        <p>&copy; 2024 公司官网. 保留所有权利.</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { data: blog } = await useFetch(`/api/blog/${route.params.id}`)
</script>