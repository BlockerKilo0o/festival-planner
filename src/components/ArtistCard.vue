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
      <span class="genre">{{ artist.genre }}</span>
      <span class="time">{{ dayLabel }} · {{ artist.start }}–{{ artist.end }}</span>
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
  padding: 1.15rem 1.2rem 1.2rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
  transition: transform 0.15s, box-shadow 0.15s, border-color 0.15s;
}

.artist-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
}

.artist-card.favorite {
  border-color: var(--accent);
}

.top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.genre {
  padding: 0.2rem 0.6rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--accent);
  border-radius: 999px;
  background: var(--accent-soft);
}

.time {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--muted);
}

h3 {
  margin: 0.9rem 0 0.2rem;
  font-size: 1.2rem;
}

.link::after {
  content: '';
  position: absolute;
  inset: 0;
}

.stage {
  font-size: 0.9rem;
  color: var(--muted);
}

.actions {
  position: relative;
  z-index: 1;
  margin-top: auto;
  padding-top: 1rem;
}
</style>
