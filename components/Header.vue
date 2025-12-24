<template>
  <header class="bg-white shadow-sm sticky top-0 z-50">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between py-4">
        <div class="flex items-center gap-3">
          <div class="text-2xl font-bold text-blue-600">📊</div>
          <span class="text-xl font-semibold text-gray-800">公司名称</span>
        </div>
        
        <nav class="hidden md:flex items-center gap-8">
          <NuxtLink to="/" class="text-gray-600 hover:text-blue-600 font-medium transition-colors">
            首页
          </NuxtLink>
          <NuxtLink to="/about" class="text-gray-600 hover:text-blue-600 font-medium transition-colors">
            关于我们
          </NuxtLink>
          <NuxtLink to="/blog" class="text-gray-600 hover:text-blue-600 font-medium transition-colors">
            动态博客
          </NuxtLink>
          <button class="px-6 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors">
            联系我们
          </button>
        </nav>
        
        <button class="md:hidden text-gray-600">
          <span class="text-2xl">☰</span>
        </button>
      </div>
    </div>
  </header>
</template>