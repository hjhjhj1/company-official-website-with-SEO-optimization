<template>
  <div class="min-h-screen bg-gray-50">
    <Navbar />
    <header class="bg-white shadow-sm mt-16">
      <div class="container mx-auto px-4 py-6">
        <h1 class="text-3xl font-bold text-gray-900">关于我们</h1>
      </div>
    </header>
    <main class="container mx-auto px-4 py-8">
      <!-- Company Introduction -->
      <section class="bg-white p-8 rounded-lg shadow-md mb-8">
        <h2 class="text-3xl font-semibold text-gray-800 mb-6">公司简介</h2>
        <div class="prose max-w-none text-gray-600 space-y-4">
          <p>
            我们是一家专注于提供优质服务和创新解决方案的科技公司，致力于帮助客户实现业务增长和成功。
            自成立以来，我们始终坚持以客户为中心，凭借专业的团队和丰富的经验，为众多企业提供了卓越的服务。
          </p>
          <p>
            我们的使命是通过创新技术和专业服务，为客户创造更大的价值，助力企业在数字化时代中保持领先地位。
            我们相信，通过持续的创新和卓越的执行，能够帮助客户实现业务目标并取得长期成功。
          </p>
        </div>
      </section>

      <!-- Mission & Vision -->
      <section class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div class="bg-white p-8 rounded-lg shadow-md">
          <h3 class="text-2xl font-semibold text-gray-800 mb-4">我们的使命</h3>
          <p class="text-gray-600">
            通过创新技术和专业服务，为客户创造价值，助力企业数字化转型，推动行业发展
          </p>
        </div>
        <div class="bg-white p-8 rounded-lg shadow-md">
          <h3 class="text-2xl font-semibold text-gray-800 mb-4">我们的愿景</h3>
          <p class="text-gray-600">
            成为行业领先的技术解决方案提供商，为客户提供最优质的服务和最具创新性的产品
          </p>
        </div>
      </section>

      <!-- Team Section -->
      <section class="bg-white p-8 rounded-lg shadow-md mb-8">
        <h2 class="text-3xl font-semibold text-gray-800 mb-6">我们的团队</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="text-center">
            <div class="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span class="text-gray-500">CEO</span>
            </div>
            <h3 class="text-lg font-medium text-gray-900">张明</h3>
            <p class="text-gray-600 mb-2">首席执行官</p>
            <p class="text-sm text-gray-500">拥有15年行业经验，曾在多家知名科技公司担任高管</p>
          </div>
          <div class="text-center">
            <div class="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span class="text-gray-500">CTO</span>
            </div>
            <h3 class="text-lg font-medium text-gray-900">李华</h3>
            <p class="text-gray-600 mb-2">首席技术官</p>
            <p class="text-sm text-gray-500">技术专家，专注于云计算和人工智能领域</p>
          </div>
          <div class="text-center">
            <div class="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span class="text-gray-500">COO</span>
            </div>
            <h3 class="text-lg font-medium text-gray-900">王芳</h3>
            <p class="text-gray-600 mb-2">首席运营官</p>
            <p class="text-sm text-gray-500">丰富的运营管理经验，擅长企业战略规划</p>
          </div>
        </div>
      </section>

      <!-- Company History -->
      <section class="bg-white p-8 rounded-lg shadow-md">
        <h2 class="text-3xl font-semibold text-gray-800 mb-6">公司历程</h2>
        <div class="space-y-4">
          <div class="flex items-start">
            <div class="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mt-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <div class="ml-4">
              <h3 class="text-lg font-medium text-gray-900">2024年</h3>
              <p class="text-gray-600">公司扩大规模，新增多个服务产品线，客户数量突破500家</p>
            </div>
          </div>
          <div class="flex items-start">
            <div class="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mt-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <div class="ml-4">
              <h3 class="text-lg font-medium text-gray-900">2023年</h3>
              <p class="text-gray-600">推出创新技术解决方案，获得行业多项大奖</p>
            </div>
          </div>
          <div class="flex items-start">
            <div class="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mt-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <div class="ml-4">
              <h3 class="text-lg font-medium text-gray-900">2022年</h3>
              <p class="text-gray-600">公司成立，专注于为企业提供专业技术服务</p>
            </div>
          </div>
        </div>
      </section>
    </main>
    <footer class="bg-gray-900 text-white py-6">
      <div class="container mx-auto px-4 text-center">
        <p>&copy; 2024 公司官网. 保留所有权利.</p>
      </div>
    </footer>
  </div>
</template>