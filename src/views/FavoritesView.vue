<script setup>
import { useMovieStore } from '@/stores/movieStore'

const movieStore = useMovieStore()
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white pt-20">
    <section class="max-w-7xl mx-auto px-4">
      <!-- Header -->
      <h1 class="text-4xl mb-10 text-start tracking-wide">❤️ Favorites</h1>

      <!-- Empty State -->
      <div
        v-if="movieStore.favorites.length === 0"
        class="flex flex-col items-center justify-center py-20 text-gray-400"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-16 w-16 mb-4 text-gray-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            d="M11.48 3.499a.562.562 0 01.992 0l2.243 4.544a.562.562 0 00.423.307l5.019.73c.496.072.694.682.335 1.031l-3.628 3.536a.562.562 0 00-.162.497l.857 4.993c.085.495-.435.87-.874.637l-4.483-2.357a.562.562 0 00-.523 0l-4.483 2.357c-.439.233-.959-.142-.874-.637l.857-4.993a.562.562 0 00-.162-.497L3.51 10.111c-.36-.349-.162-.959.334-1.031l5.019-.73a.562.562 0 00.423-.307l2.243-4.544z"
          />
        </svg>
        <p class="text-lg font-medium">You have no favorite movies yet.</p>
        <p class="text-sm text-gray-500">Start adding some to see them here ✨</p>
      </div>

      <!-- Movies Grid -->
      <div v-else class="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        <div
          v-for="movie in movieStore.favorites"
          :key="movie.id"
          class="group relative rounded-2xl overflow-hidden bg-gray-900/50 backdrop-blur-md border border-gray-700/30 shadow-xl hover:shadow-red-500/30 hover:scale-105 transform transition-all duration-300"
        >
          <!-- Poster -->
          <router-link :to="`/movie/${movie.id}`">
            <img
              :src="
                movie.poster_path
                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                  : 'https://via.placeholder.com/300x450?text=No+Image'
              "
              :alt="movie.title"
              class="w-full h-80 object-cover rounded-t-2xl"
            />

            <!-- Overlay -->
            <div
              class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4"
            >
              <h3 class="text-lg font-bold truncate text-white">{{ movie.title }}</h3>
              <p class="text-sm text-gray-300">
                {{ movie.release_date ? movie.release_date.split('-')[0] : 'N/A' }}
              </p>
              <p v-if="movie.vote_average" class="text-yellow-400 font-semibold mt-1">
                ⭐ {{ movie.vote_average.toFixed(1) }}
              </p>
            </div>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>
