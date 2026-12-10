<script setup>
import { ref, computed } from 'vue'
import { useFestivalStore } from '@/stores/festival'
import { useScheduleStore } from '@/stores/schedule'
import ArtistCard from '@/components/ArtistCard.vue'
import FilterSelect from '@/components/FilterSelect.vue'

const festival = useFestivalStore()
const schedule = useScheduleStore()

// Vybrané filtre (prázdny text = všetko)
const day = ref('')
const stage = ref('')
const genre = ref('')

// Možnosti filtrov
const dayOptions = computed(() => festival.days.map((d) => ({ value: d.id, text: d.label })))
const stageOptions = computed(() => festival.stages.map((s) => ({ value: s.id, text: s.name })))
const genreOptions = computed(() => festival.genres.map((g) => ({ value: g, text: g })))

// Interpreti, ktorí vyhovujú filtrom
const filteredArtists = computed(() => {
  const list = festival.artists.filter(
    (a) =>
      (!day.value || a.day === day.value) &&
      (!stage.value || a.stage === stage.value) &&
      (!genre.value || a.genre === genre.value),
  )
  return festival.sortArtists(list)
})

const isFiltered = computed(() => day.value || stage.value || genre.value)

function resetFilters() {
  day.value = ''
  stage.value = ''
  genre.value = ''
}
</script>

<template>
  <main>
    <h1>Lineup</h1>

    <!-- Filtre -->
    <div class="filters">
      <FilterSelect v-model="day" label="Deň" :options="dayOptions" />
      <FilterSelect v-model="stage" label="Stage" :options="stageOptions" />
      <FilterSelect v-model="genre" label="Žáner" :options="genreOptions" />
      <button v-if="isFiltered" type="button" class="button" @click="resetFilters">Zrušiť filtre</button>
    </div>

    <p class="count">Nájdených: {{ filteredArtists.length }}</p>

    <!-- Zoznam interpretov -->
    <div v-if="filteredArtists.length" class="grid">
      <ArtistCard
        v-for="artist in filteredArtists"
        :key="artist.id"
        :artist="artist"
        :stage-name="festival.getStage(artist.stage)?.name"
        :day-label="festival.getDay(artist.day)?.label"
        :favorite="schedule.isFavorite(artist.id)"
        @toggle-favorite="schedule.toggle(artist.id)"
      />
    </div>
    <p v-else class="empty">Žiadny interpret nevyhovuje filtrom.</p>
  </main>
</template>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 1rem;
  margin-bottom: 1.25rem;
  padding: 1rem 1.1rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
}

.count,
.empty {
  margin-bottom: 1rem;
  font-size: 0.9rem;
  color: var(--muted);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
}
</style>
