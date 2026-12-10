<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { RouterLink } from 'vue-router'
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
    <div class="top">
      <h1>Lineup</h1>
      <RouterLink :to="{ name: 'artist-new' }" class="button primary">+ Pridať interpreta</RouterLink>
    </div>

    <!-- Filtre -->
    <div class="filters">
      <FilterSelect v-model="day" label="Deň" :options="dayOptions" />
      <FilterSelect v-model="stage" label="Stage" :options="stageOptions" />
      <FilterSelect v-model="genre" label="Žáner" :options="genreOptions" />
      <button v-if="filters.isActive" class="reset" @click="filters.reset()">Zrušiť filtre</button>
    </div>

    <p v-if="festival.artists.length" class="count">Nájdených: {{ sortedArtists.length }}</p>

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
    <p v-else-if="festival.artists.length" class="empty">Žiadny interpret nevyhovuje filtrom.</p>
    <p v-else class="empty">Festival zatiaľ nemá žiadnych interpretov.</p>
  </main>
</template>

<style scoped>
.top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.top h1 {
  margin-bottom: 0;
}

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

.reset {
  padding: 0.6rem 1rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface-2);
  cursor: pointer;
}

.reset:hover {
  border-color: var(--muted);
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
