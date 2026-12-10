<script setup>
import { RouterLink } from 'vue-router'
import { useThemeStore } from '@/stores/theme'
import ThemeToggle from './ThemeToggle.vue'

const themeStore = useThemeStore()
</script>

<template>
  <!-- Hlavička -->
  <header class="app-header">
    <RouterLink to="/" class="logo">
      <span class="dot"></span>
      Festival Planner
    </RouterLink>

    <!-- Navigácia -->
    <nav>
      <RouterLink to="/">Festivaly</RouterLink>
    </nav>

    <ThemeToggle :theme="themeStore.theme" @toggle="themeStore.toggle()" />
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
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
  gap: 0.25rem;
  margin-left: auto;
}

nav a {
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
</style>
