<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Scrollbar } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/scrollbar'
import MovieCardSkeleton from './MovieCardSkeleton.vue'

const props = defineProps({
  count: {
    type: Number,
    default: 6,
  },
})
</script>

<template>
  <section class="mb-10 max-w-7xl mx-auto px-4">
    <!-- Section Title Skeleton -->
    <div class="h-8 bg-gray-700 rounded w-1/4 mb-4 relative overflow-hidden">
      <div class="absolute inset-0 shimmer"></div>
    </div>

    <!-- Swiper Skeleton Carousel -->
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
      <SwiperSlide v-for="n in props.count" :key="n">
        <MovieCardSkeleton />
      </SwiperSlide>
    </Swiper>
  </section>
</template>

<style scoped>
@keyframes shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

.shimmer {
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.15) 50%,
    rgba(255, 255, 255, 0) 100%
  );
  animation: shimmer 1.5s infinite;
}
</style>
