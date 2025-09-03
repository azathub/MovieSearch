<script setup>
import CarouselTrending from '@/components/CarouselTrending.vue'
import CarouselSkeleton from '@/components/skeletons/CarouselSkeleton.vue'
import MovieSectionSkeleton from '@/components/skeletons/MovieSectionSkeleton.vue'
import MovieSection from '@/components/MovieSection.vue'
import { useMovieStore } from '../stores/movieStore'
import { useWindowSize } from '@vueuse/core'
import { onMounted, ref, watch, computed } from 'vue'
import { useRouter } from 'vue-router'

const movieStore = useMovieStore()
const { width } = useWindowSize()
const router = useRouter()

// Adjust skeleton count based on screen width
const skeletonCount = computed(() => (width.value < 640 ? 2 : width.value < 1180 ? 3 : 5)) // mobile < 640px => 2, else 5

const trendingType = ref('week')

const fetchTrending = async () => {
  if (trendingType.value === 'day') {
    await movieStore.fetchTrending('day')
  } else {
    await movieStore.fetchTrending('week')
  }
}

onMounted(() => {
  fetchTrending()
  movieStore.fetchPopular()
  movieStore.fetchNowPlaying()
  movieStore.fetchTopRated()
  movieStore.fetchUpcoming()
})

watch(trendingType, () => {
  fetchTrending()
})

const toggleFavorite = () => {
  router.push({ name: 'FavoritesView' })
}

const toggleWatchLater = () => {
  router.push({ name: 'WatchLaterView' })
}
</script>

<template>
  <div class="bg-gray-900 text-white min-h-screen pt-20">
    <section class="max-w-7xl mx-auto p-4">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-10 md:mt-0">
        <!-- Left: Trending toggle -->
        <div class="flex flex-col sm:flex-row sm:items-center gap-4">
          <h2 class="text-xl md:text-2xl lg:text-3xl font-bold">Trending</h2>

          <!-- Toggle -->
          <div class="relative bg-gray-800 rounded-full w-full sm:w-max shadow-lg flex">
            <!-- Sliding indicator -->
            <div
              class="absolute top-0 left-0 h-full w-1/2 bg-yellow-500 rounded-full transition-all duration-300"
              :style="{ transform: trendingType === 'day' ? 'translateX(0%)' : 'translateX(100%)' }"
            ></div>

            <!-- Buttons -->
            <button
              @click="trendingType = 'day'"
              class="relative z-10 flex-1 sm:w-32 px-4 py-2 text-center font-semibold transition-colors duration-300"
              :class="trendingType === 'day' ? 'text-black' : 'text-white'"
            >
              Today
            </button>
            <button
              @click="trendingType = 'week'"
              class="relative z-10 flex-1 sm:w-32 px-4 py-2 text-center font-semibold transition-colors duration-300"
              :class="trendingType === 'week' ? 'text-black' : 'text-white'"
            >
              This Week
            </button>
          </div>
        </div>

        <!-- Right: Favorites & Watch Later -->
        <div class="flex flex-wrap sm:flex-nowrap items-center gap-3">
          <button
            @click="toggleFavorite"
            class="flex-1 sm:flex-none px-3 sm:px-4 py-2 rounded-full bg-red-500 hover:bg-red-600 text-white font-semibold transition text-sm sm:text-base"
          >
            ❤️ Favorites
          </button>
          <button
            @click="toggleWatchLater"
            class="flex-1 sm:flex-none px-3 sm:px-4 py-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-semibold transition text-sm sm:text-base"
          >
            ⏱️ Watch Later
          </button>
        </div>
      </div>

      <!-- Carousel -->
      <CarouselTrending v-if="!movieStore.loadingTrending" :movies="movieStore.trendingMovies" />
      <CarouselSkeleton v-else :count="skeletonCount" />

      <!-- Sections -->
      <MovieSectionSkeleton v-if="movieStore.loading" />
      <MovieSection v-else title="Now Playing" :movies="movieStore.nowPlaying" />

      <MovieSectionSkeleton v-if="movieStore.loading" />
      <MovieSection v-else title="Popular" :movies="movieStore.popular" />

      <MovieSectionSkeleton v-if="movieStore.loading" />
      <MovieSection v-else title="Top Rated" :movies="movieStore.topRated" />

      <MovieSectionSkeleton v-if="movieStore.loading" />
      <MovieSection v-else title="Upcoming" :movies="movieStore.upcoming" />
    </section>
  </div>
</template>

<style scoped>
/* Optional: smooth fade-in for carousel and movie cards */
</style>
