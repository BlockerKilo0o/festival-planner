<script setup>
import { computed } from 'vue'
import { useFestivalStore } from '@/stores/festival'
import ArtistCard from '@/components/ArtistCard.vue'

const festival = useFestivalStore()

const dayOrder = computed(() => festival.days.map((d) => d.id))

// Zoradenie podľa dňa a času
const sortedArtists = computed(() =>
  [...festival.artists].sort(
    (a, b) =>
      dayOrder.value.indexOf(a.day) - dayOrder.value.indexOf(b.day) ||
      a.start.localeCompare(b.start),
  ),
)
</script>

<template>
  <main>
    <h1>Lineup</h1>

    <!-- Zoznam interpretov -->
    <div class="grid">
      <ArtistCard
        v-for="artist in sortedArtists"
        :key="artist.id"
        :artist="artist"
        :stage-name="festival.getStage(artist.stage)?.name"
        :day-label="festival.getDay(artist.day)?.label"
      />
    </div>
  </main>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 1rem;
}
</style>
