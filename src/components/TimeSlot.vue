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
  padding: 0.4rem 0.6rem;
  overflow: hidden;
  font-size: 0.85rem;
  border: 1px solid var(--border);
  border-left: 4px solid var(--accent-2);
  border-radius: 8px;
  background: var(--surface-2);
  transition: border-color 0.2s;
}

.time-slot:hover {
  border-color: var(--accent-2);
}

.time-slot.favorite {
  border-left-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 18%, var(--surface-2));
}

span {
  color: var(--muted);
  font-size: 0.8rem;
}
</style>
