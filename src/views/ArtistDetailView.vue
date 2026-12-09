<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useFestivalStore } from '@/stores/festival'
import { useScheduleStore } from '@/stores/schedule'
import FavoriteButton from '@/components/FavoriteButton.vue'

const props = defineProps({
  id: { type: String, required: true },
})

const festival = useFestivalStore()
const schedule = useScheduleStore()

const artist = computed(() => festival.getArtist(props.id))
const day = computed(() => festival.getDay(artist.value?.day))
const stage = computed(() => festival.getStage(artist.value?.stage))
</script>

<template>
  <main>
    <RouterLink to="/lineup" class="back">← Späť na lineup</RouterLink>

    <!-- Detail interpreta -->
    <article v-if="artist" class="detail">
      <span class="genre">{{ artist.genre }}</span>
      <h1>{{ artist.name }}</h1>
      <p class="description">{{ artist.description }}</p>

      <dl class="info">
        <div>
          <dt>Deň</dt>
          <dd>{{ day?.label }}</dd>
        </div>
        <div>
          <dt>Čas</dt>
          <dd>{{ artist.start }} – {{ artist.end }}</dd>
        </div>
        <div>
          <dt>Stage</dt>
          <dd>{{ stage?.name }}</dd>
        </div>
        <div>
          <dt>Krajina</dt>
          <dd>{{ artist.country }}</dd>
        </div>
      </dl>

      <FavoriteButton
        class="favorite"
        :active="schedule.isFavorite(artist.id)"
        @toggle="schedule.toggle(artist.id)"
      />
    </article>

    <!-- Neexistujúci interpret -->
    <p v-else class="missing">Tento interpret neexistuje.</p>
  </main>
</template>

<style scoped>
.back {
  display: inline-block;
  margin-bottom: 1.5rem;
  color: var(--muted);
}

.back:hover {
  color: var(--accent);
}

.detail {
  padding: clamp(1.25rem, 4vw, 2rem);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
}

.genre {
  display: inline-block;
  padding: 0.15rem 0.6rem;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: 999px;
  color: var(--bg);
  background: var(--accent-2);
}

h1 {
  margin: 0.5rem 0;
  font-size: clamp(1.75rem, 6vw, 2.5rem);
}

.description {
  max-width: 60ch;
  color: var(--muted);
}

.info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
}

dt {
  font-size: 0.8rem;
  color: var(--muted);
}

dd {
  margin: 0;
  font-weight: 600;
}

.favorite {
  margin-top: 1.5rem;
}

.missing {
  color: var(--muted);
}
</style>
