<template>
  <div class="min-h-screen bg-gray-50">
    <NuxtRouteAnnouncer />
    <header class="bg-white shadow-md">
      <div class="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-blue-600">创新科技有限公司</h1>
        <nav class="flex space-x-6">
          <NuxtLink to="/" class="text-gray-700 hover:text-blue-600 font-medium">首页</NuxtLink>
          <NuxtLink to="/about" class="text-gray-700 hover:text-blue-600 font-medium">关于我们</NuxtLink>
          <NuxtLink to="/blog/1" class="text-gray-700 hover:text-blue-600 font-medium">博客</NuxtLink>
        </nav>
      </div>
    </header>
    <main class="container mx-auto px-4 py-8">
      <NuxtPage />
    </main>
    <footer class="bg-gray-800 text-white py-6 mt-12">
      <div class="container mx-auto px-4 text-center">
        <p>&copy; 2025 创新科技有限公司. 保留所有权利.</p>
      </div>
    </footer>
  </div>
</template>
