<script setup>
import { RouterLink } from 'vue-router'
import { useScheduleStore } from '@/stores/schedule'
import { useThemeStore } from '@/stores/theme'
import ThemeToggle from './ThemeToggle.vue'

const schedule = useScheduleStore()
const themeStore = useThemeStore()
</script>

<template>
  <!-- Hlavička -->
  <header class="app-header">
    <RouterLink to="/" class="logo">
      <span class="dot"></span>
      Festivalový plánovač
    </RouterLink>

    <!-- Navigácia -->
    <nav>
      <RouterLink to="/">Domov</RouterLink>
      <RouterLink to="/lineup">Lineup</RouterLink>
      <RouterLink to="/my-schedule">
        Môj program
        <span v-if="schedule.count" class="badge">{{ schedule.count }}</span>
      </RouterLink>
      <RouterLink to="/map">Mapa</RouterLink>
    </nav>

    <ThemeToggle :theme="themeStore.theme" @toggle="themeStore.toggle()" />
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid var(--border);
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.dot {
  width: 0.8rem;
  height: 0.8rem;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 4px var(--accent-soft);
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin-left: auto;
}

nav a {
  display: flex;
  align-items: center;
  padding: 0.45rem 0.8rem;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--muted);
  border-radius: var(--radius-sm);
}

nav a:hover {
  color: var(--text);
  background: var(--surface-2);
}

nav a.router-link-exact-active {
  color: var(--accent);
  background: var(--accent-soft);
}

.badge {
  min-width: 1.25rem;
  margin-left: 0.4rem;
  padding: 0 0.35rem;
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1.25rem;
  text-align: center;
  color: var(--accent-contrast);
  border-radius: 999px;
  background: var(--accent);
}

/* Mobil – navigácia pod logom */
@media (max-width: 700px) {
  nav {
    order: 3;
    width: 100%;
    margin-left: 0;
  }

  .app-header > :last-child {
    margin-left: auto;
  }
}
</style>
