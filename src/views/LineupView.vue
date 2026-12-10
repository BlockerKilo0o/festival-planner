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

const sortedArtists = computed(() => festival.sortArtists(filters.filteredArtists))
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
  padding-bottom: 1.25rem;
  margin-bottom: 1rem;
  border-bottom: 2px solid var(--text);
}

.reset {
  display: inline-block;
  padding: 0.6rem 1.1rem;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--surface);
  border: 2px solid var(--text);
  background: var(--text);
  cursor: pointer;
}

.reset:hover {
  border-color: var(--accent);
  background: var(--accent);
}

.count,
.empty {
  margin-bottom: 1.25rem;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1.25rem;
}
</style>
