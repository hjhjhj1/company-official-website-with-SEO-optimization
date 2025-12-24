<template>
  <div>
    <h1 class="text-3xl font-bold text-gray-900 mb-6">博客</h1>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="bg-white p-6 rounded-lg shadow-sm">
        <h2 class="text-2xl font-semibold text-gray-900 mb-2">
          <NuxtLink to="/blog/1" class="hover:text-blue-600 transition-colors">
            第一篇博客
          </NuxtLink>
        </h2>
        <p class="text-gray-600 mb-4">这是第一篇博客的摘要内容，点击查看详情。</p>
        <p class="text-gray-500 text-sm">发布于 2024-01-01</p>
      </div>
      <div class="bg-white p-6 rounded-lg shadow-sm">
        <h2 class="text-2xl font-semibold text-gray-900 mb-2">
          <NuxtLink to="/blog/2" class="hover:text-blue-600 transition-colors">
            第二篇博客
          </NuxtLink>
        </h2>
        <p class="text-gray-600 mb-4">这是第二篇博客的摘要内容，点击查看详情。</p>
        <p class="text-gray-500 text-sm">发布于 2024-01-02</p>
      </div>
    </div>
  </div>
</template>