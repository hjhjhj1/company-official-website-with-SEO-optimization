<template>
  <div>
    <h1 class="text-3xl font-bold text-gray-900 mb-6">{{ blog.title }}</h1>
    <div class="bg-white p-6 rounded-lg shadow-sm">
      <p class="text-gray-500 text-sm mb-4">{{ blog.date }}</p>
      <div class="prose max-w-none">
        <p>{{ blog.content }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const id = route.params.id

const { data: blog } = await useAsyncData('blog', () =>
  $fetch(`/api/blog/${id}`)
)
</script>