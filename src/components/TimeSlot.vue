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
  left: 3px;
  right: 3px;
  display: flex;
  flex-direction: column;
  padding: 0.35rem 0.55rem;
  overflow: hidden;
  font-size: 0.8rem;
  border: 2px solid var(--text);
  border-left-width: 6px;
  border-left-color: var(--accent-2);
  background: var(--surface);
  transition: background 0.15s;
}

.time-slot:hover {
  background: var(--surface-2);
}

.time-slot.favorite {
  color: var(--surface);
  border-left-color: var(--text);
  background: var(--accent);
}

strong {
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

span {
  font-size: 0.75rem;
}
</style>
