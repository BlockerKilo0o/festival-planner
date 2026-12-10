<script setup>
import { useFestivalStore } from '@/stores/festival'
import FestivalCard from '@/components/FestivalCard.vue'

const festival = useFestivalStore()
</script>

<template>
  <main>
    <h1>Festivaly</h1>
    <p class="lead">Vyber festival a zostav si vlastný program koncertov.</p>

    <!-- Zoznam festivalov -->
    <div class="grid">
      <FestivalCard v-for="item in festival.festivals" :key="item.id" :festival="item" />
    </div>

  </main>
</template>

<style scoped>
h1 {
  margin-bottom: 0.4rem;
}

.lead {
  margin-bottom: 1.75rem;
  color: var(--muted);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}
</style>
