<script setup>
import { RouterLink } from 'vue-router'
import FavoriteButton from './FavoriteButton.vue'

defineProps({
  artist: { type: Object, required: true },
  stageName: { type: String, default: '' },
  dayLabel: { type: String, default: '' },
  favorite: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle-favorite'])
</script>

<template>
  <!-- Karta interpreta -->
  <article class="artist-card" :class="{ favorite }">
    <span class="genre">{{ artist.genre }}</span>
    <h3>
      <RouterLink :to="{ name: 'artist', params: { id: artist.id } }" class="link">
        {{ artist.name }}
      </RouterLink>
    </h3>
    <p class="meta">{{ dayLabel }} · {{ artist.start }} – {{ artist.end }}</p>
    <p class="stage">{{ stageName }}</p>

    <div class="actions">
      <FavoriteButton :active="favorite" @toggle="emit('toggle-favorite')" />
    </div>
  </article>
</template>

<style scoped>
.artist-card {
  position: relative;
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

.artist-card.favorite {
  border-color: var(--accent);
}

.link::after {
  content: '';
  position: absolute;
  inset: 0;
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

.actions {
  position: relative;
  z-index: 1;
  margin-top: auto;
  padding-top: 0.75rem;
}
</style>
