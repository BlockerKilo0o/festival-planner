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
      artists: schedule.favoriteArtists
        .filter((a) => a.day === day.id)
        .sort((a, b) => a.start.localeCompare(b.start)),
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
  margin-bottom: 2rem;
}

h2 {
  margin-bottom: 0.75rem;
  color: var(--accent-2);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 1rem;
}

.empty {
  padding: 3rem 1rem;
  text-align: center;
  color: var(--muted);
  border: 1px dashed var(--border);
  border-radius: var(--radius);
}

.button {
  display: inline-block;
  margin-top: 1rem;
  padding: 0.5rem 1.2rem;
  color: var(--bg);
  border-radius: 999px;
  background: var(--accent);
}
</style>
