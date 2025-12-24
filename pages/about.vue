<template>
  <div class="container mx-auto px-4 py-8">
    <header class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-gray-800">公司官网</h1>
      <nav>
        <ul class="flex space-x-6">
          <li><a href="/" class="text-gray-600 hover:text-blue-600">首页</a></li>
          <li><a href="/about" class="text-blue-600 hover:text-blue-800">关于我们</a></li>
          <li><a href="/blog" class="text-gray-600 hover:text-blue-600">博客</a></li>
        </ul>
      </nav>
    </header>
    
    <main class="mb-12">
      <section class="mb-8">
        <h2 class="text-2xl font-semibold mb-4">关于我们</h2>
        <p class="text-gray-700 mb-4">我们是一家专业的企业解决方案提供商，致力于为客户提供最优质的服务和产品。</p>
        <p class="text-gray-700">公司成立于2010年，拥有一支专业的团队，为各行各业的客户提供全方位的服务。</p>
      </section>
      
      <section class="mb-8">
        <h3 class="text-xl font-semibold mb-4">我们的使命</h3>
        <p class="text-gray-700">为客户提供最优质的企业解决方案，帮助他们实现业务增长和发展。</p>
      </section>
      
      <section>
        <h3 class="text-xl font-semibold mb-4">我们的团队</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="border p-6 rounded-lg">
            <h4 class="text-lg font-medium mb-2">张三</h4>
            <p class="text-gray-600">首席执行官</p>
          </div>
          <div class="border p-6 rounded-lg">
            <h4 class="text-lg font-medium mb-2">李四</h4>
            <p class="text-gray-600">技术总监</p>
          </div>
          <div class="border p-6 rounded-lg">
            <h4 class="text-lg font-medium mb-2">王五</h4>
            <p class="text-gray-600">市场总监</p>
          </div>
        </div>
      </section>
    </main>
    
    <footer class="border-t pt-8">
      <p class="text-gray-600 text-center">© 2024 公司官网. 保留所有权利。</p>
    </footer>
  </div>
</template>
