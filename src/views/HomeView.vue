<script setup>
import { useFestivalStore } from '@/stores/festival'
import CountdownTimer from '@/components/CountdownTimer.vue'

const festival = useFestivalStore()
</script>

<template>
  <main class="home">
    <!-- Úvod -->
    <section class="hero">
      <p class="date">15. – 17. júla 2027</p>
      <h1>{{ festival.name }}</h1>
      <CountdownTimer :target="festival.start" />
    </section>

    <!-- Čísla -->
    <section class="stats">
      <div class="stat">
        <strong>{{ festival.days.length }}</strong>
        <span>dni</span>
      </div>
      <div class="stat">
        <strong>{{ festival.stages.length }}</strong>
        <span>stage</span>
      </div>
      <div class="stat">
        <strong>{{ festival.artists.length }}</strong>
        <span>interpretov</span>
      </div>
    </section>
  </main>
</template>

<style scoped>
.hero {
  padding: 4rem 1.5rem;
  text-align: center;
  border-radius: var(--radius);
  background: linear-gradient(135deg, var(--surface-2), var(--surface));
}

.hero h1 {
  font-size: clamp(2.5rem, 8vw, 3.5rem);
  margin-bottom: 0.5rem;
}

.date {
  color: var(--accent-2);
  font-weight: 600;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 1.5rem;
}

.stat {
  padding: 1.25rem;
  text-align: center;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
}

.stat strong {
  display: block;
  font-size: 2rem;
  color: var(--accent);
}

.stat span {
  color: var(--muted);
}

@media (max-width: 700px) {
  .hero {
    padding: 2.5rem 1rem;
  }

  .stats {
    gap: 0.5rem;
  }

  .stat strong {
    font-size: 1.5rem;
  }
}
</style>
