<script setup>
import { ref, watch } from 'vue'
import { useMovieStore } from '@/stores/movieStore'
import { useRoute, useRouter } from 'vue-router'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const movieStore = useMovieStore()
const route = useRoute()
const router = useRouter()

// Reactive query and page from URL
const currentQuery = ref(route.query.q || '')
const currentPage = ref(Number(route.query.page) || 1)

// Fetch search results for a given query & page
const fetchResults = async (q, page = 1) => {
  if (!q) return
  await movieStore.fetchSearchResults(q, page)
}

// Watch for URL query changes
watch(
  () => route.query,
  (newQuery) => {
    currentQuery.value = newQuery.q || ''
    currentPage.value = Number(newQuery.page) || 1
    fetchResults(currentQuery.value, currentPage.value)
  },
  { immediate: true },
)

// Favorites / Watch Later
const toggleFavorite = (movie) => movieStore.toggleFavorite(movie)
const toggleWatchLater = (movie) => movieStore.toggleWatchLater(movie)

const isFavorite = (movie) => movieStore.favorites?.some((m) => m.id === movie.id)
const isWatchLater = (movie) => movieStore.watchLater?.some((m) => m.id === movie.id)

// Pagination: go to page and update URL
const goToPage = (page) => {
  if (page >= 1 && page <= movieStore.totalPages) {
    movieStore.currentPage = page
    fetchResults(currentQuery.value, page)
    router.replace({ path: '/search', query: { q: currentQuery.value, page } })
  }
}
</script>

<template>
  <div
    v-if="movieStore.loadingSearch"
    class="flex h-[100vh] justify-center items-center bg-gray-900 text-white"
  >
    <LoadingSpinner />
  </div>

  <div v-else class="bg-gray-900 text-white min-h-screen pt-20">
    <section class="max-w-7xl mx-auto p-4">
      <!-- Title -->
      <h1 class="mt-8 text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-center sm:text-left">
        Results for <span class="text-yellow-400">"{{ currentQuery }}"</span>
      </h1>

      <!-- No results -->
      <div v-if="movieStore.movies.length === 0" class="text-gray-400 text-center py-12">
        No movies found for <span class="text-yellow-400">"{{ currentQuery }}"</span>
      </div>

      <!-- Movies grid -->
      <div
        v-else
        class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5"
      >
        <div
          v-for="movie in movieStore.movies"
          :key="movie.id"
          class="bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300 cursor-pointer relative group"
        >
          <router-link :to="`/movie/${movie.id}`">
            <img
              :src="
                movie.poster_path
                  ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
                  : 'https://via.placeholder.com/300x450?text=No+Image'
              "
              :alt="movie.title"
              class="w-full h-64 xs:h-72 sm:h-80 object-cover"
            />
            <div class="p-2 sm:p-3 bg-gray-900/90">
              <div class="font-semibold text-xs sm:text-sm md:text-base truncate">
                {{ movie.title }}
              </div>
              <div
                class="flex justify-between items-center mt-1 text-gray-400 text-[10px] sm:text-xs md:text-sm"
              >
                <span>{{ (movie.release_date || '').slice(0, 4) }}</span>
                <span class="text-yellow-400 font-semibold"
                  >⭐ {{ movie.vote_average.toFixed(1) }}</span
                >
              </div>
            </div>
          </router-link>

          <!-- Favorites & Watch Later Buttons -->
          <div class="absolute top-2 right-2 flex flex-col gap-2">
            <button
              @click.stop="toggleFavorite(movie)"
              :class="isFavorite(movie) ? 'bg-red-500' : 'bg-gray-700'"
              class="text-white p-2 rounded-full text-xs sm:text-sm hover:scale-110 transition-transform"
            >
              ❤️
            </button>
            <button
              @click.stop="toggleWatchLater(movie)"
              :class="isWatchLater(movie) ? 'bg-blue-500' : 'bg-gray-700'"
              class="text-white p-2 rounded-full text-xs sm:text-sm hover:scale-110 transition-transform"
            >
              ⏱️
            </button>
          </div>
        </div>
      </div>

      <!-- Pagination controls -->
      <div
        v-if="movieStore.totalPages > 1"
        class="flex justify-center sm:justify-end items-center gap-2 mt-8 flex-wrap"
      >
        <button
          @click="goToPage(movieStore.currentPage - 1)"
          :disabled="movieStore.currentPage === 1"
          class="px-3 py-1 rounded bg-gray-700 hover:bg-gray-600 disabled:opacity-50"
        >
          Prev
        </button>
        <span class="text-sm"
          >Page {{ movieStore.currentPage }} of {{ movieStore.totalPages }}</span
        >
        <button
          @click="goToPage(movieStore.currentPage + 1)"
          :disabled="movieStore.currentPage === movieStore.totalPages"
          class="px-3 py-1 rounded bg-gray-700 hover:bg-gray-600 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </section>
  </div>
</template>
