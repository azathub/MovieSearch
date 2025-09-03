<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Scrollbar } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/scrollbar'

import MovieCard from './MovieCard.vue'

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  movies: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <section class="mb-10 max-w-7xl mx-auto px-4">
    <!-- Section Title -->
    <h2 class="text-2xl font-bold text-yellow-400 mb-4">
      {{ title }}
    </h2>

    <!-- Swiper Carousel -->
    <Swiper
      :modules="[Scrollbar]"
      :slides-per-view="6"
      :space-between="15"
      grab-cursor
      :scrollbar="{ draggable: true }"
      class="rounded-xl pb-6"
      :breakpoints="{
        320: { slidesPerView: 2, spaceBetween: 10 },
        640: { slidesPerView: 3, spaceBetween: 12 },
        768: { slidesPerView: 4, spaceBetween: 15 },
        1024: { slidesPerView: 5, spaceBetween: 15 },
        1280: { slidesPerView: 6, spaceBetween: 20 },
      }"
    >
      <SwiperSlide v-for="movie in props.movies" :key="movie.id">
        <MovieCard :movie="movie" />
      </SwiperSlide>
    </Swiper>
  </section>
</template>

<style scoped>
section {
  padding: 1rem 0;
}

/* Netflix-style optimized scrollbar */
::v-deep(.swiper-scrollbar) {
  height: 8px !important;
  bottom: 4px !important;
  background: rgba(255, 255, 255, 0); /* hidden by default */
  border-radius: 4px;
  backdrop-filter: blur(4px); /* subtle blur */
  transition:
    background 0.3s,
    opacity 0.3s;
  opacity: 0;
}

/* Show scrollbar on hover */
::v-deep(.swiper:hover .swiper-scrollbar) {
  background: rgba(255, 255, 255, 0.1);
  opacity: 1;
}

/* Drag handle */
::v-deep(.swiper-scrollbar-drag) {
  height: 100%; /* full height of track */
  background: #facc15; /* Netflix yellow accent */
  border-radius: 4px;
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.3);
  opacity: 0.8;
  transition:
    opacity 0.3s,
    transform 0.2s;
  cursor: grab;
}

/* Drag handle hover */
::v-deep(.swiper-scrollbar:hover .swiper-scrollbar-drag),
::v-deep(.swiper-scrollbar-drag:hover) {
  opacity: 1;
  transform: scaleY(1.3); /* subtle enlargement on hover */
}

/* Mobile adjustments for easier touch */
@media (max-width: 768px) {
  ::v-deep(.swiper-scrollbar) {
    height: 12px !important;
    bottom: 2px !important;
  }
}
</style>
