import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import data from '@/data/festivals.json'
import { toMinutes } from '@/utils/time'
import { formatDateRange } from '@/utils/date'

export const useFestivalStore = defineStore('festival', () => {
  // State
  const festivals = ref(data)
  const currentId = ref(data[0].id)

  // Getters – vybraný festival
  const current = computed(() => festivals.value.find((f) => f.id === currentId.value) ?? null)

  const name = computed(() => current.value?.name ?? '')
  const location = computed(() => current.value?.location ?? '')
  const description = computed(() => current.value?.description ?? '')
  const days = computed(() => current.value?.days ?? [])
  const stages = computed(() => current.value?.stages ?? [])
  const artists = computed(() => current.value?.artists ?? [])
  const map = computed(() => current.value?.map ?? null)

  const genres = computed(() => [...new Set(artists.value.map((a) => a.genre))].sort())

  const dateRange = computed(() => formatDateRange(days.value[0]?.date, days.value.at(-1)?.date))

  // Začiatok festivalu = prvý koncert prvého dňa
  const start = computed(() => {
    const firstDay = days.value[0]
    if (!firstDay) return ''
    const times = artists.value.filter((a) => a.day === firstDay.id).map((a) => a.start)
    const first = times.sort((a, b) => toMinutes(a) - toMinutes(b))[0] ?? '12:00'
    return `${firstDay.date}T${first}:00`
  })

  // Akcie
  function select(id) {
    if (!festivals.value.some((f) => f.id === id)) return false
    currentId.value = id
    return true
  }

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

  return {
    festivals,
    currentId,
    current,
    name,
    location,
    description,
    days,
    stages,
    artists,
    map,
    genres,
    dateRange,
    start,
    select,
    getArtist,
    getDay,
    getStage,
    sortArtists,
  }
})
