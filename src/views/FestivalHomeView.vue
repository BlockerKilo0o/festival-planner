<script setup>
import { RouterLink } from 'vue-router'
import { useFestivalStore } from '@/stores/festival'
import { plural } from '@/utils/plural'
import CountdownTimer from '@/components/CountdownTimer.vue'

const festival = useFestivalStore()
</script>

<template>
  <main>
    <!-- Úvod -->
    <section class="hero">
      <span class="date">{{ festival.dateRange }}</span>
      <h1>{{ festival.name }}</h1>
      <p v-if="festival.location" class="place">{{ festival.location }}</p>
      <p class="lead">
        {{ festival.description || 'Pozri si lineup a zostav si vlastný program.' }}
      </p>

      <div class="actions">
        <RouterLink :to="{ name: 'lineup' }" class="button primary">Pozrieť lineup</RouterLink>
        <RouterLink :to="{ name: 'my-schedule' }" class="button">Môj program</RouterLink>
      </div>

      <CountdownTimer v-if="festival.start" :target="festival.start" />
    </section>

    <!-- Čísla -->
    <section class="stats">
      <div class="stat">
        <strong>{{ festival.days.length }}</strong>
        <span>{{ plural(festival.days.length, 'deň', 'dni', 'dní') }}</span>
      </div>
      <div class="stat">
        <strong>{{ festival.stages.length }}</strong>
        <span>stage</span>
      </div>
      <div class="stat">
        <strong>{{ festival.artists.length }}</strong>
        <span>{{ plural(festival.artists.length, 'interpret', 'interpreti', 'interpretov') }}</span>
      </div>
    </section>
  </main>
</template>

<style scoped>
.hero {
  margin-top: 0.25rem;
  padding: clamp(1.75rem, 5vw, 3.5rem);
  border: 1px solid var(--border);
  border-radius: 20px;
  background: var(--surface);
  box-shadow: var(--shadow);
}

.date {
  display: inline-block;
  padding: 0.3rem 0.75rem;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--accent);
  border-radius: 999px;
  background: var(--accent-soft);
}

.hero h1 {
  margin: 1rem 0 0.75rem;
  font-size: clamp(2.75rem, 8vw, 4.75rem);
  letter-spacing: -0.035em;
  line-height: 1;
}

.place {
  margin-top: 0.35rem;
  font-weight: 600;
}

.lead {
  max-width: 46ch;
  font-size: 1.1rem;
  color: var(--muted);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.75rem;
}

.button {
  padding: 0.7rem 1.2rem;
  font-weight: 700;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  transition: background 0.15s;
}

.button:hover {
  background: var(--surface-2);
}

.button.primary {
  color: var(--accent-contrast);
  border-color: var(--accent);
  background: var(--accent);
}

.button.primary:hover {
  background: var(--accent-hover);
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 1.25rem;
}

.stat {
  padding: 1.25rem 1.4rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
}

.stat strong {
  display: block;
  font-size: 2rem;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.stat span {
  font-size: 0.9rem;
  color: var(--muted);
}

@media (max-width: 600px) {
  .stats {
    gap: 0.5rem;
  }

  .stat {
    padding: 1rem 0.9rem;
  }
}
</style>
