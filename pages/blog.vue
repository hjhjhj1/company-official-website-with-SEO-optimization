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
      <h2 class="text-2xl font-semibold mb-8">博客文章</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="border p-6 rounded-lg hover:shadow-lg transition-shadow">
          <h3 class="text-xl font-semibold mb-2"><a href="/blog/1" class="text-blue-600 hover:text-blue-800">企业数字化转型的未来趋势</a></h3>
          <p class="text-gray-600 mb-4">2024年1月15日</p>
          <p class="text-gray-700">探讨企业数字化转型的最新趋势和最佳实践。</p>
        </div>
        
        <div class="border p-6 rounded-lg hover:shadow-lg transition-shadow">
          <h3 class="text-xl font-semibold mb-2"><a href="/blog/2" class="text-blue-600 hover:text-blue-800">AI在企业中的应用</a></h3>
          <p class="text-gray-600 mb-4">2024年1月10日</p>
          <p class="text-gray-700">人工智能如何改变企业的运营方式和业务流程。</p>
        </div>
        
        <div class="border p-6 rounded-lg hover:shadow-lg transition-shadow">
          <h3 class="text-xl font-semibold mb-2"><a href="/blog/3" class="text-blue-600 hover:text-blue-800">企业安全防护的重要性</a></h3>
          <p class="text-gray-600 mb-4">2024年1月5日</p>
          <p class="text-gray-700">如何保护企业数据安全，防范网络攻击。</p>
        </div>
        
        <div class="border p-6 rounded-lg hover:shadow-lg transition-shadow">
          <h3 class="text-xl font-semibold mb-2"><a href="/blog/4" class="text-blue-600 hover:text-blue-800">云计算在企业中的应用</a></h3>
          <p class="text-gray-600 mb-4">2024年1月1日</p>
          <p class="text-gray-700">云计算如何帮助企业降低成本，提高效率。</p>
        </div>
      </div>
    </main>
    
    <footer class="border-t pt-8">
      <p class="text-gray-600 text-center">© 2024 公司官网. 保留所有权利。</p>
    </footer>
  </div>
</template>
