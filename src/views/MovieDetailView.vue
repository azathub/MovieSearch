<script setup>
import { onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useMovieStore } from '@/stores/movieStore'

const route = useRoute()
const movieStore = useMovieStore()

onMounted(() => {
  const movieId = route.params.id
  movieStore.fetchMovieDetail(movieId)
})

// check if movie is in favorites or watch later
const isFavorite = computed(() =>
  movieStore.favorites.some((m) => m.id === movieStore.movieDetail?.id),
)

const isWatchLater = computed(() =>
  movieStore.watchLater.some((m) => m.id === movieStore.movieDetail?.id),
)

const toggleFavorite = () => {
  movieStore.toggleFavorite(movieStore.movieDetail)
}

const toggleWatchLater = () => {
  movieStore.toggleWatchLater(movieStore.movieDetail)
}
</script>

<template>
  <div class="min-h-screen bg-black text-white">
    <!-- Backdrop Header -->
    <div
      v-if="movieStore.movieDetail"
      class="relative w-full h-[60vh] bg-cover bg-center mt-[80px] pt-6"
      :style="{
        backgroundImage: movieStore.movieDetail.backdrop_path
          ? `url(https://image.tmdb.org/t/p/original${movieStore.movieDetail.backdrop_path})`
          : 'linear-gradient(to right, #111, #222)',
      }"
    >
      <div
        class="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent backdrop-blur-sm"
      ></div>
      <div
        class="relative max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8 h-full pb-10"
      >
        <!-- Poster -->
        <img
          :src="
            movieStore.movieDetail.poster_path
              ? `https://image.tmdb.org/t/p/w500${movieStore.movieDetail.poster_path}`
              : 'https://via.placeholder.com/300x450?text=No+Image'
          "
          :alt="movieStore.movieDetail.title"
          class="w-48 md:w-72 rounded-xl shadow-lg mt-12 md:mt-0"
        />

        <!-- Info -->
        <div class="flex-1 space-y-4">
          <h1 class="text-4xl font-extrabold">
            {{ movieStore.movieDetail.title }}
            <span class="text-gray-400 text-2xl ml-2">
              ({{ (movieStore.movieDetail.release_date || '').slice(0, 4) }})
            </span>
          </h1>
          <h3 v-if="movieStore.movieDetail.tagline" class="text-gray-300 italic">
            "{{ movieStore.movieDetail.tagline }}"
          </h3>

          <!-- Meta info -->
          <div class="flex items-center gap-4 text-sm text-gray-300">
            <span>⭐ {{ movieStore.movieDetail.vote_average?.toFixed(1) }}/10</span>
            <span>{{ movieStore.movieDetail.runtime }} min</span>
            <span v-for="g in movieStore.movieDetail.genres" :key="g.id">{{ g.name }}</span>
          </div>

          <!-- Buttons -->
          <div class="flex gap-4 mt-4">
            <!-- Favorites Button -->
            <button
              @click="toggleFavorite"
              class="px-5 py-2 rounded-2xl font-semibold shadow-lg transition-all duration-300 transform hover:scale-105"
              :class="
                isFavorite
                  ? 'bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white'
                  : 'bg-gray-800 hover:bg-gray-700 text-white'
              "
            >
              ❤️ {{ isFavorite ? 'Remove Favorite' : 'Add to Favorites' }}
            </button>

            <!-- Watch Later Button -->
            <button
              @click="toggleWatchLater"
              class="px-5 py-2 rounded-2xl font-semibold shadow-lg transition-all duration-300 transform hover:scale-105"
              :class="
                isWatchLater
                  ? 'bg-gradient-to-r from-yellow-500 to-yellow-400 hover:from-yellow-400 hover:to-yellow-300 text-black'
                  : 'bg-gray-800 hover:bg-gray-700 text-white'
              "
            >
              ⏰ {{ isWatchLater ? 'Remove Watch Later' : 'Watch Later' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Main content -->
    <section v-if="movieStore.movieDetail" class="max-w-7xl mx-auto px-4 py-10 space-y-12">
      <!-- Overview -->
      <div>
        <h2 class="text-2xl font-bold mb-2">Overview</h2>
        <p class="text-gray-300 leading-relaxed">{{ movieStore.movieDetail.overview }}</p>
      </div>

      <!-- Trailer -->
      <div v-if="movieStore.movieDetail.videos?.results.length">
        <h2 class="text-2xl font-bold mb-4">🎬 Trailer</h2>
        <iframe
          class="w-full aspect-video rounded-xl shadow-lg"
          :src="`https://www.youtube.com/embed/${movieStore.movieDetail.videos.results[0].key}`"
          frameborder="0"
          allowfullscreen
        ></iframe>
      </div>

      <!-- Cast (Netflix-style horizontal carousel) -->
      <div v-if="movieStore.movieDetail.credits?.cast.length" class="mb-12">
        <h2 class="text-2xl font-bold mb-4">🌟 Top Cast</h2>
        <div
          class="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth scrollbar-yellow"
        >
          <div
            v-for="actor in movieStore.movieDetail.credits.cast.slice(0, 15)"
            :key="actor.id"
            class="min-w-[150px] flex-shrink-0 snap-start bg-gray-900 rounded-lg p-2 hover:scale-105 transition-transform relative"
          >
            <img
              :src="
                actor.profile_path
                  ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
                  : 'https://via.placeholder.com/150x200?text=No+Image'
              "
              :alt="actor.name"
              class="w-full h-48 object-cover rounded-lg mb-2"
            />
            <div
              class="absolute bottom-2 left-2 right-2 text-white text-sm font-semibold bg-black/50 rounded px-1 py-0.5 truncate"
            >
              {{ actor.name }}
            </div>
            <div
              class="absolute bottom-6 left-2 right-2 text-gray-300 text-xs bg-black/40 rounded px-1 py-0.5 truncate"
            >
              as {{ actor.character }}
            </div>
          </div>
        </div>
      </div>

      <!-- Recommendations (Netflix-style horizontal carousel) -->
      <div v-if="movieStore.movieDetail.recommendations?.results.length" class="mb-12">
        <h2 class="text-2xl font-bold mb-4">🎥 Recommended Movies</h2>
        <div
          class="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth scrollbar-yellow"
        >
          <router-link
            v-for="rec in movieStore.movieDetail.recommendations.results.slice(0, 20)"
            :key="rec.id"
            :to="`/movie/${rec.id}`"
            class="min-w-[160px] flex-shrink-0 snap-start bg-gray-900 rounded-lg overflow-hidden hover:scale-105 transition-transform relative"
          >
            <img
              :src="
                rec.poster_path
                  ? `https://image.tmdb.org/t/p/w300${rec.poster_path}`
                  : 'https://via.placeholder.com/300x450?text=No+Image'
              "
              :alt="rec.title"
              class="w-full h-64 object-cover"
            />
            <div
              class="absolute bottom-0 left-0 right-0 bg-black/60 p-2 text-white text-sm font-semibold truncate"
            >
              {{ rec.title }}
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Loading / Error -->
    <div v-if="movieStore.loading" class="text-center py-20 text-gray-400">Loading...</div>
    <div v-if="movieStore.error" class="text-center py-20 text-red-500">{{ movieStore.error }}</div>
  </div>
</template>

<style scoped>
/* Add in <style scoped> or global CSS */
.scrollbar-yellow::-webkit-scrollbar {
  height: 8px;
}
.scrollbar-yellow::-webkit-scrollbar-track {
  background: #1f1f1f; /* dark track */
}
.scrollbar-yellow::-webkit-scrollbar-thumb {
  background-color: #facc15; /* yellow */
  border-radius: 999px;
  border: 2px solid #1f1f1f; /* padding around thumb */
}
.scrollbar-yellow::-webkit-scrollbar-thumb:hover {
  background-color: #eab308; /* darker yellow on hover */
}

/* Firefox */
.scrollbar-yellow {
  scrollbar-width: thin;
  scrollbar-color: #facc15 #1f1f1f;
}
</style>
