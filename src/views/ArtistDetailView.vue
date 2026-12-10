<script setup>
import { computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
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

const router = useRouter()

// Zmazanie interpreta
function remove() {
  if (!window.confirm(`Naozaj zmazať interpreta ${artist.value.name}?`)) return
  festival.removeArtist(festival.currentId, props.id)
  router.push({ name: 'lineup' })
}
</script>

<template>
  <main>
    <RouterLink :to="{ name: 'lineup' }" class="back">← Späť na lineup</RouterLink>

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
        <div v-if="artist.country">
          <dt>Krajina</dt>
          <dd>{{ artist.country }}</dd>
        </div>
      </dl>

      <div class="actions">
        <FavoriteButton
          :active="schedule.isFavorite(artist.id)"
          @toggle="schedule.toggle(artist.id)"
        />
        <RouterLink :to="{ name: 'artist-edit', params: { id: artist.id } }" class="button small">
          Upraviť
        </RouterLink>
        <button type="button" class="button small danger" @click="remove">Zmazať</button>
      </div>
    </article>

    <!-- Neexistujúci interpret -->
    <p v-else class="missing">Tento interpret neexistuje.</p>
  </main>
</template>

<style scoped>
.back {
  display: inline-block;
  margin-bottom: 1.25rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--muted);
}

.back:hover {
  color: var(--accent);
}

.detail {
  padding: clamp(1.5rem, 4vw, 2.5rem);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
}

.genre {
  display: inline-block;
  padding: 0.25rem 0.7rem;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--accent);
  border-radius: 999px;
  background: var(--accent-soft);
}

h1 {
  margin: 0.9rem 0 0.6rem;
  font-size: clamp(2.25rem, 6vw, 3.5rem);
  letter-spacing: -0.03em;
}

.description {
  max-width: 60ch;
  font-size: 1.1rem;
  color: var(--muted);
}

.info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0.75rem;
  margin-top: 1.75rem;
}

.info div {
  padding: 0.9rem 1rem;
  border-radius: var(--radius-sm);
  background: var(--surface-2);
}

dt {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--muted);
}

dd {
  margin: 0.15rem 0 0;
  font-size: 1.05rem;
  font-weight: 700;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1.5rem;
}

.missing {
  color: var(--muted);
}
</style>
