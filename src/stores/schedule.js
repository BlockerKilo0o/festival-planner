import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import { useFestivalStore } from './festival'

const STORAGE_KEY = 'festival-planner-favorites'

// Načítanie z localStorage
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(data) ? data : []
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

  const count = computed(() => favoriteArtists.value.length)

  // Kolízie v programe – dva koncerty v ten istý deň, ktoré sa prekrývajú
  const clashes = computed(() => {
    const result = []
    const list = favoriteArtists.value
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i]
        const b = list[j]
        if (a.day === b.day && a.start < b.end && b.start < a.end) {
          result.push({ first: a, second: b })
        }
      }
    }
    return result
  })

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

  return { favoriteIds, favoriteArtists, count, clashes, isFavorite, toggle }
})
