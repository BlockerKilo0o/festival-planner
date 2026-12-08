import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useFestivalStore } from './festival'

export const useScheduleStore = defineStore('schedule', () => {
  const festival = useFestivalStore()

  // State
  const favoriteIds = ref([])

  // Getters
  const favoriteArtists = computed(() =>
    festival.artists.filter((a) => favoriteIds.value.includes(a.id)),
  )

  const count = computed(() => favoriteIds.value.length)

  // Akcie
  function isFavorite(id) {
    return favoriteIds.value.includes(id)
  }

  function toggle(id) {
    if (isFavorite(id)) {
      favoriteIds.value = favoriteIds.value.filter((f) => f !== id)
    } else {
      favoriteIds.value.push(id)
    }
  }

  return { favoriteIds, favoriteArtists, count, isFavorite, toggle }
})
