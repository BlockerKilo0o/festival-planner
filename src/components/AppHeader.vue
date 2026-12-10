<script setup>
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useScheduleStore } from '@/stores/schedule'
import { useThemeStore } from '@/stores/theme'
import ThemeToggle from './ThemeToggle.vue'

const schedule = useScheduleStore()
const themeStore = useThemeStore()
const route = useRoute()

// Odkazy v menu
const links = [
  { to: '/', label: 'Domov' },
  { to: '/lineup', label: 'Lineup' },
  { to: '/timetable', label: 'Rozvrh' },
  { to: '/my-schedule', label: 'Môj program' },
  { to: '/map', label: 'Mapa' },
]

// Mobilné menu
const menuOpen = ref(false)

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  },
)
</script>

<template>
  <!-- Hlavička -->
  <header class="app-header">
    <RouterLink to="/" class="logo">
      <span class="dot"></span>
      Horizont Open Air
    </RouterLink>

    <!-- Navigácia -->
    <nav :class="{ open: menuOpen }">
      <RouterLink v-for="link in links" :key="link.to" :to="link.to">
        {{ link.label }}
        <span v-if="link.to === '/my-schedule' && schedule.count" class="badge">
          {{ schedule.count }}
        </span>
      </RouterLink>
    </nav>

    <div class="tools">
      <ThemeToggle :theme="themeStore.theme" @toggle="themeStore.toggle()" />

      <button
        type="button"
        class="menu-button"
        :aria-expanded="menuOpen"
        aria-label="Menu"
        @click="menuOpen = !menuOpen"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path v-if="menuOpen" d="M6 6l12 12M18 6 6 18" />
          <path v-else d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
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
  transition: background 0.15s, color 0.15s;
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

.tools {
  display: flex;
  gap: 0.5rem;
}

.menu-button {
  display: none;
  align-items: center;
  justify-content: center;
  width: 2.4rem;
  height: 2.4rem;
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  cursor: pointer;
}

.menu-button svg {
  width: 1.2rem;
  height: 1.2rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
}

/* Mobil */
@media (max-width: 800px) {
  .tools {
    margin-left: auto;
  }

  .menu-button {
    display: inline-flex;
  }

  nav {
    order: 3;
    display: none;
    flex-direction: column;
    width: 100%;
    margin-left: 0;
    padding-top: 0.5rem;
  }

  nav.open {
    display: flex;
  }

  nav a {
    padding: 0.75rem 0.9rem;
  }
}
</style>
