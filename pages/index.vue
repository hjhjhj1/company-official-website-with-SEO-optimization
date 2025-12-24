<template>
  <div class="container mx-auto px-4 py-8">
    <header class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-gray-800">公司官网</h1>
      <nav>
        <ul class="flex space-x-6">
          <li><a href="/" class="text-blue-600 hover:text-blue-800">首页</a></li>
          <li><a href="/about" class="text-gray-600 hover:text-blue-600">关于我们</a></li>
          <li><a href="/blog" class="text-gray-600 hover:text-blue-600">博客</a></li>
        </ul>
      </nav>
    </header>
    
    <main class="mb-12">
      <section class="bg-blue-50 p-8 rounded-lg mb-8">
        <h2 class="text-2xl font-semibold mb-4">欢迎来到我们的公司</h2>
        <p class="text-gray-700 mb-4">我们提供专业的企业解决方案，帮助您的业务增长和发展。</p>
        <p class="text-gray-700">联系我们：info@company.com | 电话：+86 123 4567 8900</p>
      </section>
      
      <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="border p-6 rounded-lg">
          <h3 class="text-xl font-semibold mb-2">专业服务</h3>
          <p class="text-gray-700">我们提供全方位的专业服务，满足您的各种需求。</p>
        </div>
        <div class="border p-6 rounded-lg">
          <h3 class="text-xl font-semibold mb-2">创新技术</h3>
          <p class="text-gray-700">我们采用最新的技术，为您提供最优质的解决方案。</p>
        </div>
        <div class="border p-6 rounded-lg">
          <h3 class="text-xl font-semibold mb-2">客户至上</h3>
          <p class="text-gray-700">我们始终将客户的需求放在首位，提供最贴心的服务。</p>
        </div>
      </section>
    </main>
    
    <footer class="border-t pt-8">
      <p class="text-gray-600 text-center">© 2024 公司官网. 保留所有权利。</p>
    </footer>
  </div>
</template>
