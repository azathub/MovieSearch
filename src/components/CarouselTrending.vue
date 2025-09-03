<script setup>
import { useMovieStore } from '@/stores/movieStore'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/autoplay'

const movieStore = useMovieStore()

// Swiper Modules
import { Navigation, Pagination, Autoplay, Keyboard, Mousewheel } from 'swiper/modules'

const props = defineProps({
  movies: {
    type: Array,
    required: true,
  },
})

// Actions for favorites / watch later
const toggleFavorite = (movie) => movieStore.toggleFavorite(movie)
const toggleWatchLater = (movie) => movieStore.toggleWatchLater(movie)

const isFavorite = (movie) => movieStore.favorites?.some((m) => m.id === movie.id)
const isWatchLater = (movie) => movieStore.watchLater?.some((m) => m.id === movie.id)
</script>

<template>
  <div class="w-full max-w-6xl mx-auto py-6">
    <Swiper
      :modules="[Navigation, Pagination, Autoplay, Keyboard, Mousewheel]"
      :slides-per-view="5"
      :space-between="20"
      navigation
      pagination
      grab-cursor
      loop
      keyboard
      mousewheel
      :autoplay="{ delay: 2500, disableOnInteraction: false, pauseOnMouseEnter: true }"
      :breakpoints="{
        320: { slidesPerView: 2, spaceBetween: 10 },
        640: { slidesPerView: 3, spaceBetween: 15 },
        1024: { slidesPerView: 5, spaceBetween: 20 },
      }"
      class="rounded-2xl"
    >
      <SwiperSlide
        v-for="movie in props.movies"
        :key="movie.id"
        class="group relative cursor-pointer"
      >
        <!-- Poster -->
        <div
          class="relative overflow-hidden rounded-xl shadow-xl group-hover:shadow-2xl transition-shadow duration-300"
        >
          <router-link :to="`/movie/${movie.id}`">
            <img
              :src="`https://image.tmdb.org/t/p/w500${movie.poster_path}`"
              loading="lazy"
              class="w-60 h-80 sm:w-65 object-cover transform transition-all duration-500 group-hover:scale-105 group-hover:brightness-110"
            />

            <!-- Overlay -->
            <div
              class="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-4 rounded-xl"
            >
              <h3 class="text-white font-semibold text-lg truncate">
                {{ movie.title }}
              </h3>
              <p class="text-sm text-gray-300 line-clamp-2">
                {{ movie.overview }}
              </p>
            </div>
          </router-link>
          <!-- Action buttons (Favorites + Watch Later) -->
          <div
            class="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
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
        </div>

        <!-- Rating badge -->
        <span
          class="absolute top-2 left-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black text-xs font-bold px-2 py-1 rounded-full shadow-md"
        >
          ⭐ {{ movie.vote_average.toFixed(1) }}
        </span>
      </SwiperSlide>
    </Swiper>
  </div>
</template>

<style scoped>
/* Change Swiper navigation arrows to yellow */
::v-deep(.swiper-button-next),
::v-deep(.swiper-button-prev) {
  color: #facc15; /* Netflix-style yellow */
}

/* Optional: increase size or add hover effect */
::v-deep(.swiper-button-next:hover),
::v-deep(.swiper-button-prev:hover) {
  color: #ffd700; /* slightly brighter on hover */
}
</style>
