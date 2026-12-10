<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  artist: { type: Object, required: true },
  top: { type: Number, required: true },
  height: { type: Number, required: true },
  favorite: { type: Boolean, default: false },
})
</script>

<template>
  <!-- Blok v rozvrhu -->
  <RouterLink
    :to="{ name: 'artist', params: { id: artist.id } }"
    class="time-slot"
    :class="{ favorite }"
    :style="{ top: `${top}px`, height: `${height}px` }"
  >
    <strong>{{ artist.name }}</strong>
    <span>{{ artist.start }} – {{ artist.end }}</span>
  </RouterLink>
</template>

<style scoped>
.time-slot {
  position: absolute;
  left: 4px;
  right: 4px;
  display: flex;
  flex-direction: column;
  padding: 0.35rem 0.6rem;
  overflow: hidden;
  font-size: 0.8rem;
  border-left: 3px solid var(--accent);
  border-radius: 7px;
  background: var(--accent-soft);
  transition: filter 0.15s;
}

.time-slot:hover {
  filter: brightness(0.96);
}

.time-slot.favorite {
  color: var(--accent-contrast);
  border-left-color: var(--accent-hover);
  background: var(--accent);
}

strong {
  font-weight: 700;
}

span {
  font-size: 0.75rem;
  opacity: 0.8;
}
</style>
