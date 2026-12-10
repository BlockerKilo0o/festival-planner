<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { formatDateRange } from '@/utils/date'
import { plural } from '@/utils/plural'

const props = defineProps({
  festival: { type: Object, required: true },
})

const dates = computed(() =>
  formatDateRange(props.festival.days[0]?.date, props.festival.days.at(-1)?.date),
)
</script>

<template>
  <!-- Karta festivalu -->
  <article class="festival-card">
    <p class="dates">{{ dates }}</p>
    <h2>
      <RouterLink :to="{ name: 'festival', params: { festivalId: festival.id } }" class="link">
        {{ festival.name }}
      </RouterLink>
    </h2>
    <p v-if="festival.location" class="location">{{ festival.location }}</p>

    <ul class="facts">
      <li>{{ festival.days.length }} {{ plural(festival.days.length, 'deň', 'dni', 'dní') }}</li>
      <li>{{ festival.stages.length }} stage</li>
      <li>
        {{ festival.artists.length }}
        {{ plural(festival.artists.length, 'interpret', 'interpreti', 'interpretov') }}
      </li>
    </ul>
  </article>
</template>

<style scoped>
.festival-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 1.4rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
  transition: transform 0.15s, box-shadow 0.15s;
}

.festival-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
}

.dates {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--accent);
}

h2 {
  margin: 0.4rem 0 0.2rem;
  font-size: 1.5rem;
}

.link::after {
  content: '';
  position: absolute;
  inset: 0;
}

.location {
  color: var(--muted);
}

.facts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 1.25rem;
  padding: 0;
  list-style: none;
}

.facts li {
  padding: 0.25rem 0.65rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--muted);
  border-radius: 999px;
  background: var(--surface-2);
}
</style>
