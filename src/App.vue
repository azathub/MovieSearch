<script setup>
import NavBar from './components/NavBar.vue'
import FooterBar from './components/FooterBar.vue'
// import HomeView from './views/HomeView.vue'
// import SearchResultsView from './views/SearchResultsView.vue'
</script>

<template>
  <NavBar />
  <!-- <HomeView /> -->
  <RouterView />
  <!-- <SearchResultsView /> -->
  <FooterBar />
</template>

<style scoped></style>
