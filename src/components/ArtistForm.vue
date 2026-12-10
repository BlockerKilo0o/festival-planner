<script setup>
import { reactive, ref, computed } from 'vue'
import FormField from './FormField.vue'
import { toMinutes } from '@/utils/time'

const props = defineProps({
  initial: { type: Object, default: null },
  days: { type: Array, required: true },
  stages: { type: Array, required: true },
  submitLabel: { type: String, default: 'Uložiť' },
})

const emit = defineEmits(['submit', 'cancel'])

// Údaje formulára
const form = reactive({
  name: props.initial?.name ?? '',
  genre: props.initial?.genre ?? '',
  country: props.initial?.country ?? '',
  day: props.initial?.day ?? props.days[0]?.id ?? '',
  stage: props.initial?.stage ?? props.stages[0]?.id ?? '',
  start: props.initial?.start ?? '20:00',
  end: props.initial?.end ?? '21:00',
  description: props.initial?.description ?? '',
})

const dayOptions = computed(() => props.days.map((d) => ({ value: d.id, text: d.label })))
const stageOptions = computed(() => props.stages.map((s) => ({ value: s.id, text: s.name })))

const errors = ref({})

// Kontrola údajov
function validate() {
  const result = {}
  if (!form.name.trim()) result.name = 'Zadaj meno interpreta.'
  if (!form.genre.trim()) result.genre = 'Zadaj žáner.'
  if (!form.start) result.start = 'Zadaj začiatok.'
  if (!form.end) result.end = 'Zadaj koniec.'
  else if (form.start && toMinutes(form.end) <= toMinutes(form.start)) {
    result.end = 'Koniec musí byť po začiatku.'
  }
  errors.value = result
  return Object.keys(result).length === 0
}

function submit() {
  if (!validate()) return
  emit('submit', {
    name: form.name.trim(),
    genre: form.genre.trim(),
    country: form.country.trim().toUpperCase(),
    day: form.day,
    stage: form.stage,
    start: form.start,
    end: form.end,
    description: form.description.trim(),
  })
}
</script>

<template>
  <!-- Formulár interpreta -->
  <form class="artist-form" novalidate @submit.prevent="submit">
    <FormField v-model="form.name" class="wide" label="Meno" required :error="errors.name" />
    <FormField
      v-model="form.genre"
      label="Žáner"
      placeholder="napr. Rock"
      required
      :error="errors.genre"
    />
    <FormField v-model="form.country" label="Krajina" placeholder="napr. SK" />
    <FormField v-model="form.day" label="Deň" :options="dayOptions" required />
    <FormField v-model="form.stage" label="Stage" :options="stageOptions" required />
    <FormField v-model="form.start" label="Začiatok" type="time" required :error="errors.start" />
    <FormField v-model="form.end" label="Koniec" type="time" required :error="errors.end" />
    <p class="hint wide">Časy po polnoci (napr. 01:00) patria ešte k zvolenému dňu.</p>
    <FormField v-model="form.description" class="wide" label="Popis" multiline />

    <div class="actions wide">
      <button type="submit" class="button primary">{{ submitLabel }}</button>
      <button type="button" class="button" @click="emit('cancel')">Zrušiť</button>
    </div>
  </form>
</template>

<style scoped>
.artist-form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.wide {
  grid-column: 1 / -1;
}

.hint {
  margin-top: -0.4rem;
  font-size: 0.82rem;
  color: var(--muted);
}

.actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.25rem;
}

@media (max-width: 560px) {
  .artist-form {
    grid-template-columns: 1fr;
  }
}
</style>
