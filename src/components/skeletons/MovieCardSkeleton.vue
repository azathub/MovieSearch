<template>
  <div class="relative overflow-hidden rounded-2xl shadow-lg bg-gray-800 h-80 w-full">
    <!-- Poster Skeleton -->
    <div class="w-full h-80 bg-gray-700 relative overflow-hidden rounded-2xl">
      <div class="absolute inset-0 shimmer"></div>
    </div>

    <!-- Overlay skeleton -->
    <div
      class="absolute bottom-0 w-full p-4 bg-gradient-to-t from-gray-900/90 via-gray-900/60 to-transparent"
    >
      <div class="h-6 bg-gray-600 rounded w-3/4 mb-2 relative overflow-hidden">
        <div class="absolute inset-0 shimmer"></div>
      </div>
      <div class="flex justify-between items-center">
        <div class="h-4 bg-gray-600 rounded w-1/4 relative overflow-hidden">
          <div class="absolute inset-0 shimmer"></div>
        </div>
        <div class="h-4 bg-yellow-500 rounded w-1/6 relative overflow-hidden">
          <div class="absolute inset-0 shimmer"></div>
        </div>
      </div>
    </div>

    <!-- Top-right buttons skeleton -->
    <div class="absolute top-2 right-2 flex flex-col gap-2 mt-2">
      <div class="w-8 h-8 bg-gray-700 rounded-full relative overflow-hidden">
        <div class="absolute inset-0 shimmer"></div>
      </div>
      <div class="w-8 h-8 bg-gray-700 rounded-full relative overflow-hidden">
        <div class="absolute inset-0 shimmer"></div>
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

.shimmer {
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.2) 50%,
    rgba(255, 255, 255, 0) 100%
  );
  animation: shimmer 1.5s infinite;
}
</style>
