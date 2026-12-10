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
    <div class="top">
      <span>{{ dayLabel }} {{ artist.start }}–{{ artist.end }}</span>
      <span class="genre">{{ artist.genre }}</span>
    </div>
    <h3>
      <RouterLink :to="{ name: 'artist', params: { id: artist.id } }" class="link">
        {{ artist.name }}
      </RouterLink>
    </h3>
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
  height: 100%;
  padding: 1rem 1.1rem 1.1rem;
  border: 2px solid var(--text);
  background: var(--surface);
  transition: transform 0.15s, box-shadow 0.15s;
}

.artist-card:hover {
  transform: translate(-3px, -3px);
  box-shadow: 6px 6px 0 var(--text);
}

.artist-card.favorite {
  background: var(--accent-soft);
}

.top {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  padding-bottom: 0.5rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 1px solid var(--text);
}

.genre {
  color: var(--accent-2);
}

h3 {
  margin: 0.75rem 0 0.25rem;
  font-size: 1.75rem;
}

.link::after {
  content: '';
  position: absolute;
  inset: 0;
}

.stage {
  color: var(--muted);
  font-size: 0.9rem;
}

.actions {
  position: relative;
  z-index: 1;
  margin-top: auto;
  padding-top: 1rem;
}
</style>
