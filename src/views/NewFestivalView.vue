<script setup>
import { useRouter } from 'vue-router'
import { useFestivalStore } from '@/stores/festival'
import FestivalForm from '@/components/FestivalForm.vue'

const festival = useFestivalStore()
const router = useRouter()

function create(data) {
  const id = festival.addFestival(data)
  router.push({ name: 'festival-edit', params: { festivalId: id } })
}
</script>

<template>
  <main>
    <h1>Nový festival</h1>
    <p class="lead">Vyplň základné údaje. Stage a interpretov pridáš v ďalšom kroku.</p>

    <section class="card">
      <FestivalForm submit-label="Vytvoriť festival" @submit="create" @cancel="router.push('/')" />
    </section>
  </main>
</template>

<style scoped>
.lead {
  margin: 0.4rem 0 1.5rem;
  color: var(--muted);
}

.card {
  max-width: 640px;
  padding: 1.5rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
}
</style>
