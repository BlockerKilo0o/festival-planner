<script setup>
import TimeSlot from './TimeSlot.vue'
import { toMinutes } from '@/utils/time'

const props = defineProps({
  stage: { type: Object, required: true },
  artists: { type: Array, required: true },
  startMinutes: { type: Number, required: true },
  pxPerMinute: { type: Number, required: true },
  height: { type: Number, required: true },
  favoriteIds: { type: Array, default: () => [] },
})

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
  display: flex;
  align-items: center;
  justify-content: center;
  height: 2.75rem;
  font-size: 1.15rem;
  border-bottom: 2px solid var(--text);
}

.track {
  position: relative;
  border-left: 1px solid var(--text);
  background: repeating-linear-gradient(
    to bottom,
    rgba(26, 26, 26, 0.18) 0 1px,
    transparent 1px 60px
  );
}
</style>
