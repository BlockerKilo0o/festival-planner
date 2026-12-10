<script setup>
import { useFestivalStore } from '@/stores/festival'

const festival = useFestivalStore()
</script>

<template>
  <!-- Pätička -->
  <footer class="app-footer">
    <p>© 2027 {{ festival.name }}</p>
    <p>{{ festival.dateRange }}</p>
  </footer>
</template>

<style scoped>
.app-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: 4rem;
  padding-top: 1.25rem;
  font-size: 0.875rem;
  color: var(--muted);
  border-top: 1px solid var(--border);
}
</style>
