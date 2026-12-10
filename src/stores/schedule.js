import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import { useFestivalStore } from './festival'
import { toMinutes } from '@/utils/time'

const STORAGE_KEY = 'festival-planner-favorites'

// Načítanie z localStorage
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return data && typeof data === 'object' && !Array.isArray(data) ? data : {}
  } catch {
    return {}
  }
}

export const useScheduleStore = defineStore('schedule', () => {
  const festival = useFestivalStore()

  // State – obľúbení pre každý festival zvlášť { festivalId: [artistId, ...] }
  const favoritesByFestival = ref(load())

  // Uloženie do localStorage
  watch(
    favoritesByFestival,
    (value) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      } catch {
        // localStorage nie je dostupný
      }
    },
    { deep: true },
  )

  // Getters
  const favoriteIds = computed(() => favoritesByFestival.value[festival.currentId] ?? [])

  const favoriteArtists = computed(() =>
    festival.artists.filter((a) => favoriteIds.value.includes(a.id)),
  )

  const count = computed(() => favoriteArtists.value.length)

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
    const ids = isFavorite(id)
      ? favoriteIds.value.filter((f) => f !== id)
      : [...favoriteIds.value, id]
    favoritesByFestival.value[festival.currentId] = ids
  }

  // Pri zmazaní festivalu
  function clearFestival(festivalId) {
    delete favoritesByFestival.value[festivalId]
  }

  return { favoriteIds, favoriteArtists, count, clashes, isFavorite, toggle, clearFestival }
})
