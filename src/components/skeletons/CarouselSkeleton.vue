<script setup>
const props = defineProps({
  count: {
    type: Number,
    default: 5, // number of skeleton cards to show
  },
})
</script>

<template>
  <div class="w-full max-w-6xl mx-auto py-6">
    <div class="flex gap-4 overflow-hidden">
      <div
        v-for="n in props.count"
        :key="n"
        class="relative w-60 h-80 rounded-xl overflow-hidden bg-gray-800 animate-pulse"
      >
        <!-- shimmer gradient -->
        <div
          class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent
                 animate-shimmer"
        ></div>

        <!-- fake rating badge -->
        <div class="absolute top-2 left-2 w-12 h-6 rounded-full bg-gray-700"></div>

        <!-- fake title / overview (overlay skeleton) -->
        <div
          class="absolute bottom-0 left-0 right-0 p-4 space-y-2 bg-gradient-to-t
                 from-gray-900/80 via-gray-900/40 to-transparent"
        >
          <div class="h-4 w-3/4 bg-gray-700 rounded"></div>
          <div class="h-3 w-full bg-gray-700 rounded"></div>
          <div class="h-3 w-2/3 bg-gray-700 rounded"></div>
        </div>
      </div>
    </div>
  </div>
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

.animate-shimmer {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 50%;
  background: linear-gradient(
    to right,
    transparent,
    rgba(255, 255, 255, 0.15),
    transparent
  );
  animation: shimmer 1.5s infinite;
}
</style>
