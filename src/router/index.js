import { createRouter, createWebHistory } from 'vue-router'
import SearchResultsView from '@/views/SearchResultsView.vue'
import HomeView from '@/views/HomeView.vue'
import FavoritesView from '@/views/FavoritesView.vue'
import WatchLaterView from '@/views/WatchLaterView.vue'
import MovieDetailView from '@/views/MovieDetailView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView,
  },
  {
    path: '/search',
    name: 'SearchResultsView',
    component: SearchResultsView,
  },
  {
    path: '/favorites',
    name: 'FavoritesView',
    component: FavoritesView,
  },
  {
    path: '/watchlater',
    name: 'WatchLaterView',
    component: WatchLaterView,
  },
  {
    path: '/movie/:id',
    name: 'movieDetailView',
    component: MovieDetailView,
    props: true,
  },
  // add other routes...
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
