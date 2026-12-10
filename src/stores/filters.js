import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import { useFestivalStore } from './festival'

export const useFilterStore = defineStore('filters', () => {
  const festival = useFestivalStore()

  // State
  const day = ref('')
  const stage = ref('')
  const genre = ref('')

  // Getters
  const filteredArtists = computed(() =>
    festival.artists.filter(
      (a) =>
        (!day.value || a.day === day.value) &&
        (!stage.value || a.stage === stage.value) &&
        (!genre.value || a.genre === genre.value),
    ),
  )

  const isActive = computed(() => Boolean(day.value || stage.value || genre.value))

  // Akcie
  function reset() {
    day.value = ''
    stage.value = ''
    genre.value = ''
  }

  // Pri zmene festivalu sa filtre vynulujú
  watch(() => festival.currentId, reset)

  return { day, stage, genre, filteredArtists, isActive, reset }
})
