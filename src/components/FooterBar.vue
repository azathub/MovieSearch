<script setup>
// import { computed } from 'vue'
// import { useMovieStore } from '@/stores/movieStore'

const year = new Date().getFullYear()
// const movieStore = useMovieStore()

// Get top 5 movies for footer preview
// const topMovies = computed(() => (movieStore.topRated || []).slice(0, 5))
</script>

<template>
  <footer
    class="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 animate-gradient-x shadow-inner text-gray-300"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <!-- Logo + Name -->
      <div class="flex flex-col items-start gap-4">
        <div class="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6 text-yellow-400 transition-transform duration-500 group-hover:rotate-[20deg]"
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
          <span class="font-extrabold text-yellow-400 text-lg sm:text-xl">TuesdayMovie</span>
        </div>
        <div class="text-sm text-gray-400">
          &copy; {{ year }} TuesdayMovie. All rights reserved.
        </div>
      </div>
    </div>
  </footer>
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
