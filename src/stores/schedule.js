import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import { useFestivalStore } from './festival'

const STORAGE_KEY = 'vlna-fest-favorites'

// Čas "HH:MM" na minúty
function toMinutes(time) {
  const [h, m] = time.split(':').map(Number)
  return (h < 12 ? h + 24 : h) * 60 + m
}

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

  // Kolízie v programe
  const clashes = computed(() => {
    const result = []
    const list = favoriteArtists.value
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i]
        const b = list[j]
        if (
          a.day === b.day &&
          toMinutes(a.start) < toMinutes(b.end) &&
          toMinutes(b.start) < toMinutes(a.end)
        ) {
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
