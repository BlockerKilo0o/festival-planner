<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useFestivalStore } from '@/stores/festival'
import { useFilterStore } from '@/stores/filters'
import { useScheduleStore } from '@/stores/schedule'
import ArtistCard from '@/components/ArtistCard.vue'
import FilterSelect from '@/components/FilterSelect.vue'

const festival = useFestivalStore()
const filters = useFilterStore()
const schedule = useScheduleStore()
const { day, stage, genre } = storeToRefs(filters)

// Možnosti filtrov
const dayOptions = computed(() => festival.days.map((d) => ({ value: d.id, text: d.label })))
const stageOptions = computed(() => festival.stages.map((s) => ({ value: s.id, text: s.name })))
const genreOptions = computed(() => festival.genres.map((g) => ({ value: g, text: g })))

const dayOrder = computed(() => festival.days.map((d) => d.id))

// Zoradenie podľa dňa a času
const sortedArtists = computed(() =>
  [...filters.filteredArtists].sort(
    (a, b) =>
      dayOrder.value.indexOf(a.day) - dayOrder.value.indexOf(b.day) ||
      a.start.localeCompare(b.start),
  ),
)
</script>

<template>
  <main>
    <h1>Lineup</h1>

    <!-- Filtre -->
    <div class="filters">
      <FilterSelect v-model="day" label="Deň" :options="dayOptions" />
      <FilterSelect v-model="stage" label="Stage" :options="stageOptions" />
      <FilterSelect v-model="genre" label="Žáner" :options="genreOptions" />
      <button v-if="filters.isActive" class="reset" @click="filters.reset()">Zrušiť filtre</button>
    </div>

    <p class="count">Nájdených: {{ sortedArtists.length }}</p>

    <!-- Zoznam interpretov -->
    <div v-if="sortedArtists.length" class="grid">
      <ArtistCard
        v-for="artist in sortedArtists"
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
  margin-bottom: 1rem;
}

.reset {
  padding: 0.5rem 1rem;
  font: inherit;
  color: var(--accent);
  border: 1px solid var(--accent);
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
}

.count,
.empty {
  color: var(--muted);
  margin-bottom: 1rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 1rem;
}
</style>
