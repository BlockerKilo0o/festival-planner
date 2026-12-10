<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useFestivalStore } from '@/stores/festival'
import { useScheduleStore } from '@/stores/schedule'
import ArtistCard from '@/components/ArtistCard.vue'
import ClashWarning from '@/components/ClashWarning.vue'

const festival = useFestivalStore()
const schedule = useScheduleStore()

// Obľúbení rozdelení podľa dní
const byDay = computed(() =>
  festival.days
    .map((day) => ({
      ...day,
      artists: festival.sortArtists(schedule.favoriteArtists.filter((a) => a.day === day.id)),
    }))
    .filter((day) => day.artists.length),
)
</script>

<template>
  <main>
    <h1>Môj program</h1>

    <ClashWarning :clashes="schedule.clashes" />

    <!-- Program po dňoch -->
    <section v-for="day in byDay" :key="day.id" class="day">
      <h2>{{ day.label }}</h2>
      <div class="grid">
        <ArtistCard
          v-for="artist in day.artists"
          :key="artist.id"
          :artist="artist"
          :stage-name="festival.getStage(artist.stage)?.name"
          :day-label="day.label"
          favorite
          @toggle-favorite="schedule.toggle(artist.id)"
        />
      </div>
    </section>

    <!-- Prázdny program -->
    <div v-if="!byDay.length" class="empty">
      <p>Zatiaľ nemáš v programe žiadneho interpreta.</p>
      <RouterLink to="/lineup" class="button">Prejsť na lineup</RouterLink>
    </div>
  </main>
</template>

<style scoped>
.day {
  margin-bottom: 2.5rem;
}

h2 {
  margin-bottom: 1rem;
  padding-bottom: 0.4rem;
  font-size: 2rem;
  border-bottom: 2px solid var(--text);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1.25rem;
}

.empty {
  padding: 3rem 1rem;
  text-align: center;
  font-size: 1.1rem;
  border: 2px dashed var(--text);
}

.button {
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
  margin-top: 1.25rem;
}

.button:hover {
  border-color: var(--accent);
  background: var(--accent);
}
</style>
