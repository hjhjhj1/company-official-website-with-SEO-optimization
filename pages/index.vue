<template>
  <div class="min-h-screen bg-gray-50">
    <Navbar />
    <header class="bg-white shadow-sm mt-16">
      <div class="container mx-auto px-4 py-6">
        <h1 class="text-3xl font-bold text-gray-900">欢迎访问我们的公司官网</h1>
      </div>
    </header>
    <main class="container mx-auto px-4 py-8">
      <!-- Hero Section -->
      <section class="mb-16 text-center">
        <h2 class="text-4xl font-bold text-gray-900 mb-4">创新驱动，成就未来</h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          我们致力于为企业提供前沿的技术解决方案和专业服务，助力您在数字化时代中保持领先地位
        </p>
      </section>

      <!-- Services Section -->
      <section class="mb-16">
        <h2 class="text-3xl font-semibold text-gray-800 mb-8 text-center">我们的服务</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-medium text-blue-600 mb-3">专业咨询</h3>
            <p class="text-gray-600">提供全方位的专业咨询服务，帮助您实现业务目标，制定战略规划</p>
          </div>
          <div class="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
              </svg>
            </div>
            <h3 class="text-xl font-medium text-blue-600 mb-3">技术解决方案</h3>
            <p class="text-gray-600">创新的技术解决方案，助力企业数字化转型，提升核心竞争力</p>
          </div>
          <div class="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-medium text-blue-600 mb-3">客户支持</h3>
            <p class="text-gray-600">24/7 客户支持，确保您的问题得到及时解决，提供优质的用户体验</p>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="mb-16">
        <h2 class="text-3xl font-semibold text-gray-800 mb-8 text-center">为什么选择我们</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="flex items-start">
            <div class="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mt-1">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <div class="ml-4">
              <h3 class="text-lg font-medium text-gray-900 mb-2">专业团队</h3>
              <p class="text-gray-600">拥有行业顶尖专家组成的专业团队，具备丰富的项目经验</p>
            </div>
          </div>
          <div class="flex items-start">
            <div class="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mt-1">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <div class="ml-4">
              <h3 class="text-lg font-medium text-gray-900 mb-2">创新技术</h3>
              <p class="text-gray-600">持续跟踪最新技术趋势，为客户提供最先进的解决方案</p>
            </div>
          </div>
          <div class="flex items-start">
            <div class="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mt-1">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <div class="ml-4">
              <h3 class="text-lg font-medium text-gray-900 mb-2">客户至上</h3>
              <p class="text-gray-600">始终将客户需求放在首位，提供个性化的解决方案</p>
            </div>
          </div>
          <div class="flex items-start">
            <div class="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mt-1">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <div class="ml-4">
              <h3 class="text-lg font-medium text-gray-900 mb-2">成功案例</h3>
              <p class="text-gray-600">已为众多企业提供服务，拥有丰富的成功案例和客户好评</p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="bg-blue-600 rounded-lg shadow-lg p-8 text-center text-white mb-16">
        <h2 class="text-3xl font-bold mb-4">准备好开始了吗？</h2>
        <p class="text-blue-100 mb-6 max-w-2xl mx-auto">
          联系我们，了解如何通过我们的专业服务帮助您的企业实现更大的成功
        </p>
        <NuxtLink to="/contact" class="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-medium">
          立即联系
        </NuxtLink>
      </section>
    </main>
    <footer class="bg-gray-900 text-white py-6">
      <div class="container mx-auto px-4 text-center">
        <p>&copy; 2024 公司官网. 保留所有权利.</p>
      </div>
    </footer>
  </div>
</template>