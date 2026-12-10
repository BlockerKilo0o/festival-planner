<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useFestivalStore } from '@/stores/festival'
import { useScheduleStore } from '@/stores/schedule'
import FestivalForm from '@/components/FestivalForm.vue'
import StageEditor from '@/components/StageEditor.vue'
import seed from '@/data/festivals.json'

const festival = useFestivalStore()
const schedule = useScheduleStore()
const router = useRouter()

const id = festival.currentId
const isDemo = id === seed[0].id
const saved = ref(false)
const formKey = ref(0)

// Základné údaje
function save(data) {
  festival.updateFestival(id, data)
  saved.value = true
}

// Stage
function removeStage(stageId) {
  const count = festival.artists.filter((a) => a.stage === stageId).length
  const message = count
    ? `Zmazať stage aj s ${count} interpretmi?`
    : 'Naozaj zmazať túto stage?'
  if (window.confirm(message)) festival.removeStage(id, stageId)
}

// Zmazanie festivalu
function removeFestival() {
  if (!window.confirm(`Naozaj zmazať festival ${festival.name}? Túto akciu nejde vrátiť.`)) return
  schedule.clearFestival(id)
  festival.removeFestival(id)
  router.push('/')
}

function restoreDemo() {
  if (!window.confirm('Vrátiť ukážkový festival do pôvodného stavu?')) return
  festival.restoreDemo()
  formKey.value++
}
</script>

<template>
  <main>
    <h1>Upraviť festival</h1>

    <!-- Základné údaje -->
    <section class="card">
      <h2>Základné údaje</h2>
      <FestivalForm
        :key="formKey"
        :initial="festival.current"
        @submit="save"
        @cancel="router.push({ name: 'festival' })"
      />
      <p v-if="saved" class="saved">Zmeny sú uložené.</p>
    </section>

    <!-- Stage -->
    <section class="card">
      <h2>Stage</h2>
      <StageEditor
        :stages="festival.stages"
        @add="(name) => festival.addStage(id, name)"
        @rename="(stageId, name) => festival.renameStage(id, stageId, name)"
        @remove="removeStage"
      />
    </section>

    <!-- Zmazanie -->
    <section class="card">
      <h2>Ďalšie akcie</h2>
      <div class="actions">
        <button v-if="isDemo" type="button" class="button" @click="restoreDemo">
          Obnoviť ukážkové údaje
        </button>
        <button type="button" class="button danger" @click="removeFestival">Zmazať festival</button>
      </div>
    </section>
  </main>
</template>

<style scoped>
h1 {
  margin: 1.5rem 0 1.25rem;
}

.card {
  max-width: 720px;
  margin-bottom: 1.25rem;
  padding: 1.5rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
}

h2 {
  margin-bottom: 1rem;
  font-size: 1.15rem;
}

.saved {
  margin-top: 0.75rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: #16a34a;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
</style>
