import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import seed from '@/data/festivals.json'
import { toMinutes } from '@/utils/time'
import { formatDateRange, addDays, weekday } from '@/utils/date'
import { createId } from '@/utils/id'

const STORAGE_KEY = 'festival-planner-festivals'
const DEMO_ID = seed[0].id

// Načítanie z localStorage, inak ukážkové dáta
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(data) ? data : structuredClone(seed)
  } catch {
    return structuredClone(seed)
  }
}

export const useFestivalStore = defineStore('festival', () => {
  // State
  const festivals = ref(load())
  const currentId = ref(festivals.value[0]?.id ?? '')

  // Uloženie do localStorage
  watch(
    festivals,
    (value) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      } catch {
        // localStorage nie je dostupný
      }
    },
    { deep: true },
  )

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

  // Koniec festivalu = poludnie dňa po poslednom dni
  const end = computed(() => {
    const lastDay = days.value.at(-1)
    return lastDay ? `${addDays(lastDay.date, 1)}T12:00:00` : ''
  })

  function isDemo(id) {
    return id === DEMO_ID
  }

  // Akcie – výber
  function select(id) {
    if (!festivals.value.some((f) => f.id === id)) return false
    currentId.value = id
    return true
  }

  function getFestival(id) {
    return festivals.value.find((f) => f.id === id)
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

  // Dni festivalu podľa dátumu začiatku a počtu dní
  function createDays(startDate, count) {
    return Array.from({ length: count }, (_, i) => {
      const date = addDays(startDate, i)
      return { id: `d${i + 1}`, label: weekday(date), date }
    })
  }

  // Akcie – festival
  function addFestival({ name, location, description, startDate, dayCount }) {
    const festival = {
      id: createId(name, festivals.value.map((f) => f.id)),
      name,
      location,
      description,
      days: createDays(startDate, dayCount),
      stages: [],
      artists: [],
      map: null,
    }
    festivals.value.push(festival)
    return festival.id
  }

  function updateFestival(id, { name, location, description, startDate, dayCount }) {
    const festival = getFestival(id)
    if (!festival) return

    festival.name = name
    festival.location = location
    festival.description = description
    festival.days = createDays(startDate, dayCount)

    // Interpreti v dňoch, ktoré už neexistujú, sa presunú na posledný deň
    const lastDay = festival.days.at(-1).id
    const dayIds = festival.days.map((d) => d.id)
    festival.artists.forEach((a) => {
      if (!dayIds.includes(a.day)) a.day = lastDay
    })
  }

  function removeFestival(id) {
    festivals.value = festivals.value.filter((f) => f.id !== id)
  }

  // Vráti ukážkový festival, ak bol zmazaný alebo zmenený
  function restoreDemo() {
    const demo = structuredClone(seed[0])
    const index = festivals.value.findIndex((f) => f.id === demo.id)
    if (index === -1) festivals.value.unshift(demo)
    else festivals.value[index] = demo
  }

  // Akcie – stage
  function addStage(festivalId, stageName) {
    const festival = getFestival(festivalId)
    if (!festival) return
    const id = createId(stageName, festival.stages.map((s) => s.id))
    festival.stages.push({ id, name: stageName })
  }

  function renameStage(festivalId, stageId, stageName) {
    const stage = getFestival(festivalId)?.stages.find((s) => s.id === stageId)
    if (stage) stage.name = stageName
  }

  function removeStage(festivalId, stageId) {
    const festival = getFestival(festivalId)
    if (!festival) return
    festival.stages = festival.stages.filter((s) => s.id !== stageId)
    festival.artists = festival.artists.filter((a) => a.stage !== stageId)
  }

  // Akcie – interpreti
  function addArtist(festivalId, artist) {
    const festival = getFestival(festivalId)
    if (!festival) return
    const id = createId(artist.name, festival.artists.map((a) => a.id))
    festival.artists.push({ ...artist, id })
    return id
  }

  function updateArtist(festivalId, artistId, changes) {
    const artist = getFestival(festivalId)?.artists.find((a) => a.id === artistId)
    if (artist) Object.assign(artist, changes)
  }

  function removeArtist(festivalId, artistId) {
    const festival = getFestival(festivalId)
    if (!festival) return
    festival.artists = festival.artists.filter((a) => a.id !== artistId)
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
    end,
    select,
    getFestival,
    isDemo,
    getArtist,
    getDay,
    getStage,
    sortArtists,
    addFestival,
    updateFestival,
    removeFestival,
    restoreDemo,
    addStage,
    renameStage,
    removeStage,
    addArtist,
    updateArtist,
    removeArtist,
  }
})
