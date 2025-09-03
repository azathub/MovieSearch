import { defineStore } from 'pinia'
import axios from 'axios'
import { ref, watch } from 'vue'

const API_URL = 'https://api.themoviedb.org/3'
const API_KEY = 'ae8ddc6d6006afaed4aeae2679574593'

// A helper function for saving & loading
const loadFromStorage = (key, fallback) => {
  const stored = localStorage.getItem(key)
  return stored ? JSON.parse(stored) : fallback
}

export const useMovieStore = defineStore('movie', () => {
  // 🔹 STATE (load from localStorage if available)
  const movies = ref(loadFromStorage('movies', []))
  const popular = ref(loadFromStorage('popular', []))
  const trendingMovies = ref(loadFromStorage('trendingMovies', []))
  const nowPlaying = ref(loadFromStorage('nowPlaying', []))
  const topRated = ref(loadFromStorage('topRated', []))
  const upcoming = ref(loadFromStorage('upcoming', []))
  const movieDetail = ref(loadFromStorage('movieDetail', []))

  const currentPage = ref(1) // current page
  const totalPages = ref(1) // total pages

  const loadingTrending = ref(false)
  const loadingSearch = ref(false)
  const loading = ref(false)
  const error = ref(null)

  const favorites = ref(JSON.parse(localStorage.getItem('favorites')) || [])
  const watchLater = ref(JSON.parse(localStorage.getItem('watchLater')) || [])

  // 🔹 Watchers (auto-save to localStorage)
  watch(movies, (val) => localStorage.setItem('movies', JSON.stringify(val)), { deep: true })
  watch(popular, (val) => localStorage.setItem('popular', JSON.stringify(val)), { deep: true })
  watch(trendingMovies, (val) => localStorage.setItem('trendingMovies', JSON.stringify(val)), {
    deep: true,
  })
  watch(nowPlaying, (val) => localStorage.setItem('nowPlaying', JSON.stringify(val)), {
    deep: true,
  })
  watch(topRated, (val) => localStorage.setItem('topRated', JSON.stringify(val)), { deep: true })
  watch(upcoming, (val) => localStorage.setItem('upcoming', JSON.stringify(val)), { deep: true })
  watch(favorites, (val) => localStorage.setItem('favorites', JSON.stringify(val)), { deep: true })
  watch(watchLater, (val) => localStorage.setItem('watchLater', JSON.stringify(val)), {
    deep: true,
  })
  watch(movieDetail, (val) => localStorage.setItem('movieDetail', JSON.stringify(val)), {
    deep: true,
  })

  // 🔹 ACTIONS
  const fetchSearchResults = async (query, page = 1) => {
    loadingSearch.value = true
    error.value = null
    try {
      const res = await axios.get(`${API_URL}/search/movie`, {
        params: { api_key: API_KEY, query: query, page },
      })
      movies.value = res.data.results || []
      currentPage.value = res.data.page
      totalPages.value = res.data.total_pages
    } catch (error) {
      error.value = 'Failed search query'
    } finally {
      loadingSearch.value = false
    }
  }

  const fetchMovieDetail = async (movieId) => {
    loading.value = true
    error.value = null
    try {
      const res = await axios.get(`${API_URL}/movie/${movieId}`, {
        params: { api_key: API_KEY, append_to_response: 'credits,videos,recommendations' },
      })
      movieDetail.value = res.data
    } catch (error) {
      error.value = 'Failed to fetch movie detail'
    } finally {
      loading.value = false
    }
  }

  // Favorites actions
  const toggleFavorite = (movie) => {
    const index = favorites.value.findIndex((m) => m.id === movie.id)
    if (index >= 0) favorites.value.splice(index, 1)
    else favorites.value.push(movie)
  }

  const toggleWatchLater = (movie) => {
    const index = watchLater.value.findIndex((m) => m.id === movie.id)
    if (index >= 0) watchLater.value.splice(index, 1)
    else watchLater.value.push(movie)
  }

  // 🔹 PAGINATION HELPERS
  const nextPage = (query) => {
    if (currentPage.value < totalPages.value) {
      return fetchSearchResults(query, currentPage.value + 1)
    }
  }

  const prevPage = (query) => {
    if (currentPage.value > 1) {
      return fetchSearchResults(query, currentPage.value - 1)
    }
  }

  const fetchPopular = async () => {
    loading.value = true
    error.value = null
    try {
      const res = await axios.get(`${API_URL}/movie/popular`, {
        params: { api_key: API_KEY },
      })
      popular.value = res.data.results || []
    } catch (error) {
      error.value = 'Failed to fetch popular movies'
    } finally {
      loading.value = false
    }
  }

  const fetchTrending = async (timeWindow = 'week') => {
    loadingTrending.value = true
    error.value = null
    try {
      const res = await axios.get(`${API_URL}/trending/movie/${timeWindow}`, {
        params: { api_key: API_KEY },
      })
      trendingMovies.value = res.data.results || []
    } catch (error) {
      error.value = 'Failed to fetch trending movies'
    } finally {
      loadingTrending.value = false
    }
  }

  const fetchNowPlaying = async () => {
    loading.value = true
    error.value = null
    try {
      const res = await axios.get(`${API_URL}/movie/now_playing`, {
        params: { api_key: API_KEY },
      })
      nowPlaying.value = res.data.results || []
    } catch (error) {
      error.value = 'Failed to fetch now playing movies'
    } finally {
      loading.value = false
    }
  }

  const fetchTopRated = async () => {
    loading.value = true
    error.value = null
    try {
      const res = await axios.get(`${API_URL}/movie/top_rated`, {
        params: { api_key: API_KEY },
      })
      topRated.value = res.data.results || []
    } catch (error) {
      error.value = 'Failed to fetch top rated movies'
    } finally {
      loading.value = false
    }
  }

  const fetchUpcoming = async () => {
    loading.value = true
    error.value = null
    try {
      const res = await axios.get(`${API_URL}/movie/upcoming`, {
        params: { api_key: API_KEY },
      })
      upcoming.value = res.data.results || []
    } catch (error) {
      error.value = 'Failed to fetch upcoming movies'
    } finally {
      loading.value = false
    }
  }

  // 🔹 GETTERS

  return {
    movies,
    popular,
    trendingMovies,
    nowPlaying,
    topRated,
    upcoming,
    currentPage,
    totalPages,
    loadingTrending,
    loadingSearch,
    loading,
    error,
    favorites,
    watchLater,
    movieDetail,
    fetchSearchResults,
    fetchPopular,
    fetchTrending,
    fetchNowPlaying,
    fetchTopRated,
    fetchUpcoming,
    nextPage,
    prevPage,
    toggleFavorite,
    toggleWatchLater,
    fetchMovieDetail,
  }
})
