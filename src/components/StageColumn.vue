<script setup>
import TimeSlot from './TimeSlot.vue'

const props = defineProps({
  stage: { type: Object, required: true },
  artists: { type: Array, required: true },
  startMinutes: { type: Number, required: true },
  pxPerMinute: { type: Number, required: true },
  height: { type: Number, required: true },
  favoriteIds: { type: Array, default: () => [] },
})

// Čas "HH:MM" na minúty, časy po polnoci idú na koniec dňa
function toMinutes(time) {
  const [h, m] = time.split(':').map(Number)
  return (h < 12 ? h + 24 : h) * 60 + m
}

function slotTop(artist) {
  return (toMinutes(artist.start) - props.startMinutes) * props.pxPerMinute
}

function slotHeight(artist) {
  return (toMinutes(artist.end) - toMinutes(artist.start)) * props.pxPerMinute
}
</script>

<template>
  <!-- Stĺpec jednej stage -->
  <div class="stage-column">
    <h3>{{ stage.name }}</h3>
    <div class="track" :style="{ height: `${height}px` }">
      <TimeSlot
        v-for="artist in artists"
        :key="artist.id"
        :artist="artist"
        :top="slotTop(artist)"
        :height="slotHeight(artist)"
        :favorite="favoriteIds.includes(artist.id)"
      />
    </div>
  </div>
</template>

<style scoped>
.stage-column {
  flex: 1;
  min-width: 180px;
}

h3 {
  height: 2.5rem;
  font-size: 1rem;
  text-align: center;
}

.track {
  position: relative;
  border-left: 1px solid var(--border);
  background: repeating-linear-gradient(
    to bottom,
    var(--border) 0 1px,
    transparent 1px 60px
  );
}
</style>
