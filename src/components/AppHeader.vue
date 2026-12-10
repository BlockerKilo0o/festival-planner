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
    <RouterLink to="/" class="logo">Vlna Fest<span>’27</span></RouterLink>

    <ThemeToggle class="theme" :theme="themeStore.theme" @toggle="themeStore.toggle()" />

    <button
      type="button"
      class="menu-button"
      :aria-expanded="menuOpen"
      @click="menuOpen = !menuOpen"
    >
      {{ menuOpen ? 'Zavrieť' : 'Menu' }}
    </button>

    <!-- Navigácia -->
    <nav :class="{ open: menuOpen }">
      <RouterLink v-for="link in links" :key="link.to" :to="link.to">
        {{ link.label }}
        <span v-if="link.to === '/my-schedule' && schedule.count" class="badge">
          {{ schedule.count }}
        </span>
      </RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.1rem 0;
  border-bottom: 2px solid var(--text);
}

.logo {
  font-family: var(--font-display);
  font-size: 1.9rem;
  line-height: 1;
  text-transform: uppercase;
}

.logo span {
  margin-left: 0.2rem;
  color: var(--accent);
}

.menu-button {
  display: none;
  padding: 0.45rem 0.9rem;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text);
  border: 2px solid var(--text);
  background: transparent;
  cursor: pointer;
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
}

nav a {
  padding: 0.3rem 0;
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  border-bottom: 3px solid transparent;
}

nav a:hover {
  border-bottom-color: var(--text);
}

nav a.router-link-exact-active {
  border-bottom-color: var(--accent);
}

.badge {
  display: inline-block;
  min-width: 1.3rem;
  margin-left: 0.3rem;
  padding: 0 0.3rem;
  font-size: 0.75rem;
  text-align: center;
  color: var(--surface);
  background: var(--accent);
}

/* Mobil */
@media (max-width: 760px) {
  .menu-button {
    display: block;
  }

  nav {
    display: none;
    flex-direction: column;
    gap: 0;
    width: 100%;
    border-top: 2px solid var(--text);
  }

  nav.open {
    display: flex;
  }

  nav a {
    padding: 0.85rem 0;
    border-bottom: 1px solid var(--text);
  }

  nav a.router-link-exact-active {
    color: var(--accent);
    border-bottom-color: var(--text);
  }
}
</style>
