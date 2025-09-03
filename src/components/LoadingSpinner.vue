<script setup>
const props = defineProps({
  message: {
    type: String,
    default: 'Loading...',
  },
})
</script>

<template>
  <div class="flex flex-col justify-center items-center py-20">
    <!-- Spinner -->
    <div
      class="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin mb-4"
    ></div>
    <!-- Text -->
    <p class="text-gray-400 text-lg font-medium animate-pulse">{{ message }}</p>
  </div>
</template>

<style scoped>
/* Optional: can customize animation timing here if needed */
</style>
