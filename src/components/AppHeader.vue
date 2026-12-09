<script setup>
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useScheduleStore } from '@/stores/schedule'

const schedule = useScheduleStore()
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
    <RouterLink to="/" class="logo">Vlna<span>Fest</span></RouterLink>

    <button
      type="button"
      class="menu-button"
      :aria-expanded="menuOpen"
      aria-label="Menu"
      @click="menuOpen = !menuOpen"
    >
      {{ menuOpen ? '✕' : '☰' }}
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
  padding: 1.25rem 0;
  border-bottom: 1px solid var(--border);
}

.logo {
  font-weight: 800;
  font-size: 1.5rem;
  letter-spacing: -0.5px;
}

.logo span {
  color: var(--accent);
}

.menu-button {
  display: none;
  padding: 0.3rem 0.7rem;
  font-size: 1.25rem;
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
  cursor: pointer;
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
}

nav a {
  padding: 0.4rem 0.8rem;
  border-radius: 999px;
  color: var(--muted);
  transition: background 0.2s, color 0.2s;
}

nav a:hover {
  color: var(--text);
  background: var(--surface-2);
}

nav a.router-link-exact-active {
  color: var(--bg);
  background: var(--accent);
}

.badge {
  margin-left: 0.3rem;
  padding: 0 0.45rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--bg);
  border-radius: 999px;
  background: var(--accent-2);
}

/* Mobil */
@media (max-width: 700px) {
  .menu-button {
    display: block;
  }

  nav {
    display: none;
    flex-direction: column;
    width: 100%;
  }

  nav.open {
    display: flex;
  }

  nav a {
    padding: 0.7rem 1rem;
    border-radius: 8px;
  }
}
</style>
