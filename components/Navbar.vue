<template>
  <nav class="bg-white shadow-lg sticky top-0 z-50">
    <div class="container mx-auto px-4">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <NuxtLink to="/" class="text-2xl font-bold text-blue-600">
          公司官网
        </NuxtLink>
        
        <!-- Desktop Navigation -->
        <div class="hidden md:flex space-x-8">
          <NuxtLink 
            to="/" 
            class="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
            :class="{ 'text-blue-600': $route.path === '/' }"
          >
            首页
          </NuxtLink>
          <NuxtLink 
            to="/about" 
            class="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
            :class="{ 'text-blue-600': $route.path === '/about' }"
          >
            关于我们
          </NuxtLink>
          <NuxtLink 
            to="/blog" 
            class="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
            :class="{ 'text-blue-600': $route.path.startsWith('/blog') }"
          >
            博客
          </NuxtLink>
          <NuxtLink 
            to="/contact" 
            class="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
            :class="{ 'text-blue-600': $route.path === '/contact' }"
          >
            联系我们
          </NuxtLink>
        </div>
        
        <!-- Mobile Menu Button -->
        <button 
          class="md:hidden text-gray-700 hover:text-blue-600" 
          @click="toggleMobileMenu"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>
      
      <!-- Mobile Navigation -->
      <div v-if="mobileMenuOpen" class="md:hidden pb-4">
        <div class="flex flex-col space-y-3">
          <NuxtLink 
            to="/" 
            class="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
            @click="mobileMenuOpen = false"
            :class="{ 'text-blue-600': $route.path === '/' }"
          >
            首页
          </NuxtLink>
          <NuxtLink 
            to="/about" 
            class="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
            @click="mobileMenuOpen = false"
            :class="{ 'text-blue-600': $route.path === '/about' }"
          >
            关于我们
          </NuxtLink>
          <NuxtLink 
            to="/blog" 
            class="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
            @click="mobileMenuOpen = false"
            :class="{ 'text-blue-600': $route.path.startsWith('/blog') }"
          >
            博客
          </NuxtLink>
          <NuxtLink 
            to="/contact" 
            class="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
            @click="mobileMenuOpen = false"
            :class="{ 'text-blue-600': $route.path === '/contact' }"
          >
            联系我们
          </NuxtLink>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const mobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}
</script>