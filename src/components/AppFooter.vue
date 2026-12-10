<script setup>
import { useFestivalStore } from '@/stores/festival'

const festival = useFestivalStore()
</script>

<template>
  <!-- Pätička -->
  <footer class="app-footer">
    <p>© 2027 {{ festival.name }}</p>
    <p>15. – 17. júla 2027</p>
  </footer>
</template>

<style scoped>
.app-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: 4rem;
  padding-top: 1rem;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  border-top: 2px solid var(--text);
}
</style>
