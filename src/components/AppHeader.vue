<script setup>
import { RouterLink } from 'vue-router'

// Odkazy v menu
const links = [
  { to: '/', label: 'Domov' },
  { to: '/lineup', label: 'Lineup' },
  { to: '/timetable', label: 'Rozvrh' },
  { to: '/my-schedule', label: 'Môj program' },
  { to: '/map', label: 'Mapa' },
]
</script>

<template>
  <!-- Hlavička -->
  <header class="app-header">
    <RouterLink to="/" class="logo">Vlna Fest</RouterLink>

    <!-- Navigácia -->
    <nav>
      <RouterLink v-for="link in links" :key="link.to" :to="link.to">
        {{ link.label }}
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
  padding: 1rem 0;
}

.logo {
  font-weight: bold;
  font-size: 1.25rem;
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

nav a.router-link-exact-active {
  text-decoration: underline;
}
</style>
