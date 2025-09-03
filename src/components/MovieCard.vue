<script setup>
import { useMovieStore } from '@/stores/movieStore'

defineProps({
  movie: {
    type: Object,
    required: true,
  },
})

const movieStore = useMovieStore()

// Actions for favorites / watch later
const toggleFavorite = (movie) => movieStore.toggleFavorite(movie)
const toggleWatchLater = (movie) => movieStore.toggleWatchLater(movie)

const isFavorite = (movie) => movieStore.favorites?.some((m) => m.id === movie.id)
const isWatchLater = (movie) => movieStore.watchLater?.some((m) => m.id === movie.id)
</script>

<template>
  <div
    class="relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer bg-gray-800 transform transition-transform duration-300 hover:scale-105"
  >
    <!-- Poster -->
    <router-link :to="`/movie/${movie.id}`">
      <img
        :src="`https://image.tmdb.org/t/p/w500${movie.poster_path}`"
        :alt="movie.title"
        loading="lazy"
        class="w-full h-80 object-cover transition-all duration-500 group-hover:brightness-110"
      />
    </router-link>

    <!-- Action buttons (Favorites + Watch Later) -->
    <div
      class="absolute top-2 right-2 flex flex-col gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
    >
      <!-- Favorite -->
      <button
        @click.stop="toggleFavorite(movie)"
        :class="isFavorite(movie) ? 'bg-red-500' : 'bg-gray-700'"
        class="text-white px-2 py-2 rounded-full text-xs hover:scale-110 transition-transform"
      >
        ❤️
      </button>
      <button
        @click.stop="toggleWatchLater(movie)"
        :class="isWatchLater(movie) ? 'bg-blue-500' : 'bg-gray-700'"
        class="text-white px-2 py-2 rounded-full text-xs hover:scale-110 transition-transform"
      >
        ⏱️
      </button>
    </div>

    <!-- Overlay: title, release year, overview -->
    <div
      class="absolute bottom-0 w-full bg-gradient-to-t from-gray-900/90 via-gray-900/60 to-transparent p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"
    >
      <h3 class="text-white font-semibold text-lg truncate">{{ movie.title }}</h3>
      <div class="flex justify-between items-center mt-1 text-sm text-gray-300">
        <span>{{ movie.release_date?.slice(0, 4) }}</span>
        <span class="text-yellow-400 font-semibold">⭐ {{ movie.vote_average.toFixed(1) }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
