import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import data from '@/data/festival.json'
import { toMinutes } from '@/utils/time'

export const useFestivalStore = defineStore('festival', () => {
  // State
  const name = ref(data.name)
  const start = ref(data.start)
  const days = ref(data.days)
  const stages = ref(data.stages)
  const artists = ref(data.artists)

  // Getters
  const genres = computed(() => [...new Set(artists.value.map((a) => a.genre))].sort())

  // Akcie
  function getArtist(id) {
    return artists.value.find((a) => a.id === id)
  }

  function getDay(id) {
    return days.value.find((d) => d.id === id)
  }

  function getStage(id) {
    return stages.value.find((s) => s.id === id)
  }

  // Zoradenie podľa dňa a času
  function sortArtists(list) {
    const order = days.value.map((d) => d.id)
    return [...list].sort(
      (a, b) =>
        order.indexOf(a.day) - order.indexOf(b.day) || toMinutes(a.start) - toMinutes(b.start),
    )
  }

  return { name, start, days, stages, artists, genres, getArtist, getDay, getStage, sortArtists }
})
