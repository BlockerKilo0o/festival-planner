<script setup>
import { RouterLink } from 'vue-router'
import { useFestivalStore } from '@/stores/festival'
import CountdownTimer from '@/components/CountdownTimer.vue'

const festival = useFestivalStore()
</script>

<template>
  <main>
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

    <!-- Odkazy -->
    <section class="links">
      <RouterLink to="/lineup" class="link">
        <span>Kto hrá</span>
        <strong>Lineup →</strong>
      </RouterLink>
      <RouterLink to="/my-schedule" class="link">
        <span>Vyber si koncerty</span>
        <strong>Môj program →</strong>
      </RouterLink>
    </section>
  </main>
</template>

<style scoped>
.hero {
  padding: clamp(2rem, 6vw, 4rem) clamp(1.25rem, 4vw, 3rem);
  border: 2px solid var(--text);
  background: var(--accent);
}

.date {
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.hero h1 {
  margin: 0.5rem 0 0;
  font-size: clamp(4rem, 15vw, 10rem);
  line-height: 0.85;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: 2rem;
  border-top: 2px solid var(--text);
  border-bottom: 2px solid var(--text);
}

.stat {
  padding: 1.25rem 1rem;
}

.stat + .stat {
  border-left: 2px solid var(--text);
}

.stat strong {
  display: block;
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 7vw, 4rem);
  font-weight: 400;
  line-height: 1;
}

.stat span {
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.links {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 2rem;
}

.link {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1.5rem;
  border: 2px solid var(--text);
  background: var(--surface);
  transition: background 0.15s, color 0.15s;
}

.link:hover {
  color: var(--surface);
  background: var(--text);
}

.link span {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.link strong {
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 400;
  text-transform: uppercase;
}

@media (max-width: 700px) {
  .stat {
    padding: 1rem 0.6rem;
  }

  .links {
    grid-template-columns: 1fr;
  }
}
</style>
