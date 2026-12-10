<script setup>
import { RouterLink } from 'vue-router'
import { useFestivalStore } from '@/stores/festival'
import FestivalCard from '@/components/FestivalCard.vue'

const festival = useFestivalStore()
</script>

<template>
  <main>
    <div class="top">
      <div>
        <h1>Festivaly</h1>
        <p class="lead">Vyber festival a zostav si vlastný program koncertov.</p>
      </div>
      <RouterLink :to="{ name: 'festival-new' }" class="button primary">+ Nový festival</RouterLink>
    </div>

    <!-- Zoznam festivalov -->
    <div class="grid">
      <FestivalCard v-for="item in festival.festivals" :key="item.id" :festival="item" />
    </div>
  </main>
</template>

<style scoped>
.top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.75rem;
}

h1 {
  margin-bottom: 0.4rem;
}

.lead {
  color: var(--muted);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}
</style>
