<template>
  <div class="blog-post">
    <h2 class="text-3xl font-bold mb-4">{{ blog.title }}</h2>
    <div class="text-gray-500 mb-6">
      <span>作者: {{ blog.author }}</span> | <span>发布日期: {{ blog.date }}</span>
    </div>
    <div class="bg-white p-8 rounded-lg shadow-md">
      <p class="text-gray-700 leading-relaxed">{{ blog.content }}</p>
    </div>
    <div class="mt-8">
      <NuxtLink to="/" class="text-blue-600 hover:text-blue-800 font-medium">
        ← 返回首页
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { id } = route.params

const { data: blog } = await useFetch(`/api/blog/${id}`)
</script>