<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  artist: { type: Object, required: true },
  stageName: { type: String, default: '' },
  dayLabel: { type: String, default: '' },
})
</script>

<template>
  <!-- Karta interpreta -->
  <RouterLink :to="{ name: 'artist', params: { id: artist.id } }" class="artist-card">
    <span class="genre">{{ artist.genre }}</span>
    <h3>{{ artist.name }}</h3>
    <p class="meta">{{ dayLabel }} · {{ artist.start }} – {{ artist.end }}</p>
    <p class="stage">{{ stageName }}</p>
  </RouterLink>
</template>

<style scoped>
.artist-card {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  height: 100%;
  padding: 1.25rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  transition: transform 0.2s, border-color 0.2s;
}

.artist-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
}

.genre {
  align-self: flex-start;
  padding: 0.15rem 0.6rem;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 999px;
  color: var(--bg);
  background: var(--accent-2);
}

h3 {
  font-size: 1.25rem;
}

.meta,
.stage {
  color: var(--muted);
  font-size: 0.9rem;
}
</style>
