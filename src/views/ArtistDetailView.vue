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
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  border-bottom: 2px solid transparent;
}

.back:hover {
  border-bottom-color: var(--text);
}

.genre {
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-2);
}

h1 {
  margin: 0.4rem 0 1rem;
  font-size: clamp(3rem, 10vw, 7rem);
  line-height: 0.9;
}

.description {
  max-width: 55ch;
  font-size: 1.2rem;
}

.info {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin-top: 2rem;
  border-top: 2px solid var(--text);
  border-bottom: 2px solid var(--text);
}

.info div {
  padding: 1rem 1rem 1rem 0;
}

.info div + div {
  padding-left: 1rem;
  border-left: 1px solid var(--text);
}

dt {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

dd {
  margin: 0.2rem 0 0;
  font-family: var(--font-display);
  font-size: 1.6rem;
  text-transform: uppercase;
  line-height: 1.1;
}

.favorite {
  margin-top: 1.5rem;
}

.missing {
  font-size: 1.2rem;
}

@media (max-width: 700px) {
  .info {
    grid-template-columns: 1fr 1fr;
  }

  .info div:nth-child(3) {
    padding-left: 0;
    border-left: 0;
    border-top: 1px solid var(--text);
  }

  .info div:nth-child(4) {
    border-top: 1px solid var(--text);
  }
}
</style>
