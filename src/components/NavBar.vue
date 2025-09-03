<script setup>
import SearchBar from './SearchBar.vue'
import { computed } from 'vue'
import { useWindowScroll } from '@vueuse/core'

// Scroll effect
const { y } = useWindowScroll()
const isScrolled = computed(() => y.value > 10)
</script>

<template>
  <nav
    :class="[
      'fixed top-0 left-0 w-full z-50 px-4 sm:px-6 py-4 transition-shadow duration-500 overflow-visible',
      'bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 animate-gradient-x',
      isScrolled ? 'shadow-2xl backdrop-blur-md transition-shadow' : 'shadow-lg transition-shadow',
    ]"
  >
    <div
      class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center sm:justify-between gap-4 sm:gap-0"
    >
      <!-- Logo -->
      <div class="flex items-center gap-2 cursor-pointer group">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-8 w-8 text-yellow-400 transition-transform duration-500 group-hover:rotate-[20deg]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M15 10l4.553-2.276A2 2 0 0122 9.618v4.764a2 2 0 01-2.447 1.894L15 14M4 6h16v12H4V6z"
          />
        </svg>
        <router-link to="/">
          <h1
            class="text-2xl sm:text-3xl font-extrabold text-yellow-400 tracking-wide hover:text-yellow-300 transition-colors"
          >
            TuesdayMovie
          </h1>
        </router-link>
      </div>

      <!-- Search -->
      <SearchBar />
    </div>
  </nav>
</template>

<style scoped>
@keyframes gradient-x {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}
.animate-gradient-x {
  background-size: 600% 600%;
  animation: gradient-x 15s ease infinite;
}
</style>
