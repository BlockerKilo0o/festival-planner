import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import { useFestivalStore } from './festival'

const STORAGE_KEY = 'vlna-fest-favorites'

// Načítanie z localStorage
function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

export const useScheduleStore = defineStore('schedule', () => {
  const festival = useFestivalStore()

  // State
  const favoriteIds = ref(load())

  // Uloženie do localStorage
  watch(
    favoriteIds,
    (ids) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
      } catch {
        // localStorage nie je dostupný
      }
    },
    { deep: true },
  )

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
