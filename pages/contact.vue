<template>
  <div class="min-h-screen bg-gray-50">
    <Navbar />
    <header class="bg-white shadow-sm mt-16">
      <div class="container mx-auto px-4 py-6">
        <h1 class="text-3xl font-bold text-gray-900">联系我们</h1>
        <p class="text-gray-600 mt-2">我们随时准备为您提供帮助</p>
      </div>
    </header>
    <main class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- 联系表单 -->
        <section class="bg-white p-8 rounded-lg shadow-md">
          <h2 class="text-2xl font-semibold text-gray-800 mb-6">发送消息</h2>
          <form @submit.prevent="handleSubmit">
            <div class="mb-4">
              <label for="name" class="block text-gray-700 font-medium mb-2">姓名</label>
              <input 
                type="text" 
                id="name" 
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="请输入您的姓名"
                required
              >
            </div>
            <div class="mb-4">
              <label for="email" class="block text-gray-700 font-medium mb-2">邮箱</label>
              <input 
                type="email" 
                id="email" 
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="请输入您的邮箱"
                required
              >
            </div>
            <div class="mb-4">
              <label for="subject" class="block text-gray-700 font-medium mb-2">主题</label>
              <input 
                type="text" 
                id="subject" 
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="请输入消息主题"
                required
              >
            </div>
            <div class="mb-6">
              <label for="message" class="block text-gray-700 font-medium mb-2">消息内容</label>
              <textarea 
                id="message" 
                rows="5" 
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="请输入您的消息内容"
                required
              ></textarea>
            </div>
            <button 
              type="submit" 
              class="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
            >
              发送消息
            </button>
          </form>
        </section>
        
        <!-- 联系信息 -->
        <section class="space-y-6">
          <div class="bg-white p-8 rounded-lg shadow-md">
            <h2 class="text-2xl font-semibold text-gray-800 mb-6">联系方式</h2>
            <div class="space-y-4">
              <div class="flex items-start">
                <div class="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                </div>
                <div class="ml-4">
                  <h3 class="text-lg font-medium text-gray-900">地址</h3>
                  <p class="text-gray-600">上海市浦东新区张江高科技园区科苑路88号</p>
                </div>
              </div>
              <div class="flex items-start">
                <div class="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                </div>
                <div class="ml-4">
                  <h3 class="text-lg font-medium text-gray-900">电话</h3>
                  <p class="text-gray-600">+86 21 1234 5678</p>
                </div>
              </div>
              <div class="flex items-start">
                <div class="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div class="ml-4">
                  <h3 class="text-lg font-medium text-gray-900">邮箱</h3>
                  <p class="text-gray-600">contact@company.com</p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="bg-white p-8 rounded-lg shadow-md">
            <h2 class="text-2xl font-semibold text-gray-800 mb-6">工作时间</h2>
            <div class="space-y-2">
              <div class="flex justify-between">
                <span class="text-gray-700">周一至周五</span>
                <span class="text-gray-600">9:00 - 18:00</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-700">周六</span>
                <span class="text-gray-600">10:00 - 16:00</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-700">周日</span>
                <span class="text-gray-600">休息</span>
              </div>
            </div>
          </div>
        </section>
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
const handleSubmit = () => {
  alert('感谢您的留言！我们会尽快与您联系。')
}
</script>