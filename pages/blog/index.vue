<template>
  <div class="min-h-screen bg-gray-50">
    <Navbar />
    <header class="bg-white shadow-sm mt-16">
      <div class="container mx-auto px-4 py-6">
        <h1 class="text-3xl font-bold text-gray-900">博客文章</h1>
        <p class="text-gray-600 mt-2">探索我们的最新见解和行业动态</p>
      </div>
    </header>
    <main class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <article 
          v-for="blog in blogs" 
          :key="blog.id"
          class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer"
          @click="$router.push(`/blog/${blog.id}`)"
        >
          <div class="h-48 bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
            <span class="text-white font-medium text-lg">博客封面</span>
          </div>
          <div class="p-6">
            <h2 class="text-xl font-semibold text-gray-900 mb-2">{{ blog.title }}</h2>
            <p class="text-gray-600 mb-4 line-clamp-2">{{ blog.excerpt }}</p>
            <div class="flex justify-between items-center text-sm text-gray-500">
              <span>{{ blog.date }}</span>
              <span class="text-blue-600 hover:text-blue-800 font-medium">阅读更多 →</span>
            </div>
          </div>
        </article>
      </div>
    </main>
    <footer class="bg-gray-900 text-white py-6">
      <div class="container mx-auto px-4 text-center">
        <p>&copy; 2024 公司官网. 保留所有权利.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
const blogs = [
  {
    id: 1,
    title: '企业数字化转型的关键步骤',
    excerpt: '探讨企业在数字化转型过程中需要采取的关键步骤和最佳实践，帮助您成功实现业务转型。',
    date: '2024-01-15'
  },
  {
    id: 2,
    title: '如何提升团队协作效率',
    excerpt: '分享实用的团队协作技巧和工具，帮助您的团队提高工作效率，实现更好的协作效果。',
    date: '2024-01-10'
  },
  {
    id: 3,
    title: '云计算技术的未来发展趋势',
    excerpt: '分析云计算技术的最新发展趋势和应用场景，展望未来云计算的发展方向。',
    date: '2024-01-05'
  }
]
</script>