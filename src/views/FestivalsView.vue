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
    <div v-if="festival.festivals.length" class="grid">
      <FestivalCard v-for="item in festival.festivals" :key="item.id" :festival="item" />
    </div>

    <!-- Prázdny zoznam -->
    <div v-else class="empty">
      <p>Zatiaľ tu nie je žiadny festival.</p>
      <button type="button" class="button" @click="festival.restoreDemo()">
        Pridať ukážkový festival
      </button>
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

.empty {
  padding: 2.5rem 1.5rem;
  text-align: center;
  color: var(--muted);
  border: 1px dashed var(--border);
  border-radius: var(--radius);
}

.empty .button {
  margin-top: 1rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}
</style>
