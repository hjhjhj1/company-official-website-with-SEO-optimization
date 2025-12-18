<template>
  <div class="home">
    <section class="hero bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-4xl font-bold mb-4">欢迎来到创新科技有限公司</h2>
        <p class="text-xl mb-8 opacity-90">专业的技术解决方案提供商，致力于为客户创造价值</p>
        <NuxtLink to="/about" class="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition duration-300">
          了解更多
        </NuxtLink>
      </div>
    </section>
    
    <section class="services py-16">
      <div class="container mx-auto px-4">
        <h3 class="text-3xl font-bold text-center mb-12">我们的服务</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="service-card bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300">
            <h4 class="text-xl font-semibold mb-3 text-blue-600">软件开发</h4>
            <p class="text-gray-600">为企业提供定制化的软件开发服务，满足您的特定业务需求</p>
          </div>
          <div class="service-card bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300">
            <h4 class="text-xl font-semibold mb-3 text-blue-600">人工智能</h4>
            <p class="text-gray-600">利用先进的人工智能技术，为您的业务带来智能化的解决方案</p>
          </div>
          <div class="service-card bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300">
            <h4 class="text-xl font-semibold mb-3 text-blue-600">云计算</h4>
            <p class="text-gray-600">提供安全、可靠的云计算服务，帮助企业实现数字化转型</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>