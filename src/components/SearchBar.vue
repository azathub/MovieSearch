<script setup>
import { ref, computed } from 'vue'
import { watchDebounced, onClickOutside } from '@vueuse/core'
import { useMovieStore } from '@/stores/movieStore'
import { useRouter } from 'vue-router'

const movieStore = useMovieStore()
const router = useRouter()
const query = ref('')
const isOpen = ref(false)
const searchBox = ref(null)

// Debounce input to avoid spamming requests
watchDebounced(
  query,
  (val) => {
    const cleanVal = val.trim()
    if (cleanVal.length >= 3) {
      isOpen.value = true
      movieStore.fetchSearchResults(cleanVal) // make sure this fetches only movies
    } else {
      isOpen.value = false
      movieStore.movies = []
    }
  },
  { debounce: 300, maxWait: 800 },
)

// Limit to 6 recommendations
const recommendations = computed(() => {
  return (movieStore.movies || [])
    .filter((m) => m.vote_average > 0) // optional: ignore unrated
    .sort((a, b) => b.vote_average - a.vote_average) // highest rating first
    .sort((a, b) => new Date(b.release_date) - new Date(a.release_date))
    .slice(0, 6) // top 6
})

// Close dropdown on outside click
onClickOutside(searchBox, () => (isOpen.value = false))

// Submit handler
const searchMovie = () => {
  const cleanQuery = query.value.trim()
  if (!cleanQuery) return
  console.log('Searching for:', cleanQuery)
  isOpen.value = false
  // optionally navigate to a search page
  router.push({ name: 'SearchResultsView', query: { q: cleanQuery } })
}

// Selecting a movie
const selectMovie = (item) => {
  query.value = item.title || 'Unknown Movie'
  isOpen.value = false
}
</script>

<template>
  <form
    ref="searchBox"
    @submit.prevent="searchMovie"
    class="flex items-center w-full sm:w-1/2 relative group"
  >
    <!-- Icon -->
    <div
      class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 transition-transform duration-300 group-hover:scale-110"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
        />
      </svg>
    </div>

    <input
      v-model="query"
      type="text"
      placeholder="Search movies..."
      aria-label="Search movies"
      @focus="isOpen = query.trim().length >= 3"
      class="w-full pl-10 pr-24 py-3 rounded-full bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-1 shadow-md transition-shadow"
      autocomplete="off"
    />

    <button
      type="submit"
      aria-label="Submit search"
      class="absolute right-1 top-1 bottom-1 px-4 sm:px-5 py-2 bg-yellow-400 text-gray-900 font-semibold rounded-full shadow-lg transition-all hover:bg-yellow-300 hover:shadow-[0_0_12px_rgba(255,223,71,0.6)]"
    >
      Search
    </button>

    <!-- Dropdown -->
    <div
      v-show="isOpen"
      class="absolute top-full mt-2 left-0 w-full bg-gray-900/95 rounded-xl shadow-2xl border border-white/5 z-[60] overflow-hidden max-h-72 overflow-y-auto scroll-smooth"
    >
      <!-- Loading -->
      <div v-if="movieStore.loadingSearch" class="px-4 py-3 text-sm text-gray-200">Searching…</div>

      <!-- Results -->
      <ul v-else-if="recommendations.length" class="">
        <li
          v-for="item in recommendations"
          :key="item.id"
          class="flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-gray-800/95 hover:shadow-lg"
        >
          <router-link
            :to="`/movie/${item.id}`"
            class="flex items-center gap-3 w-full"
            @click="selectMovie(item)"
          >
            <img
              :src="
                item.poster_path
                  ? `https://image.tmdb.org/t/p/w92${item.poster_path}`
                  : 'https://via.placeholder.com/92x138?text=No+Image'
              "
              class="w-10 h-14 object-cover rounded-md bg-gray-700 transition-transform duration-200 hover:scale-105"
              :alt="item.title + ' poster'"
              loading="lazy"
            />
            <div class="flex-1">
              <div class="font-semibold text-white transition-colors duration-200">
                {{ item.title }}
              </div>
              <div class="text-xs text-gray-400 transition-colors duration-200">
                {{ (item.release_date || '').slice(0, 4) }}
              </div>
            </div>
          </router-link>
        </li>
      </ul>

      <!-- Empty -->
      <div v-else class="px-4 py-3 text-sm text-gray-300">No results for “{{ query }}”.</div>
    </div>
  </form>
</template>

<style></style>
