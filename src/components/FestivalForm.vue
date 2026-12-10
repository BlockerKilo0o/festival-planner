<script setup>
import { reactive, ref } from 'vue'
import FormField from './FormField.vue'

const props = defineProps({
  initial: { type: Object, default: null },
  submitLabel: { type: String, default: 'Uložiť' },
})

const emit = defineEmits(['submit', 'cancel'])

// Údaje formulára
const form = reactive({
  name: props.initial?.name ?? '',
  location: props.initial?.location ?? '',
  description: props.initial?.description ?? '',
  startDate: props.initial?.days[0]?.date ?? '',
  dayCount: props.initial?.days.length ?? 3,
})

const errors = ref({})

// Kontrola údajov
function validate() {
  const result = {}
  if (!form.name.trim()) result.name = 'Zadaj názov festivalu.'
  if (!form.startDate) result.startDate = 'Zadaj dátum prvého dňa.'
  if (!Number.isInteger(form.dayCount) || form.dayCount < 1 || form.dayCount > 7) {
    result.dayCount = 'Festival môže mať 1 až 7 dní.'
  }
  errors.value = result
  return Object.keys(result).length === 0
}

function submit() {
  if (!validate()) return
  emit('submit', {
    name: form.name.trim(),
    location: form.location.trim(),
    description: form.description.trim(),
    startDate: form.startDate,
    dayCount: form.dayCount,
  })
}
</script>

<template>
  <!-- Formulár festivalu -->
  <form class="festival-form" novalidate @submit.prevent="submit">
    <FormField
      v-model="form.name"
      class="wide"
      label="Názov"
      placeholder="napr. Letný festival"
      required
      :error="errors.name"
    />
    <FormField v-model="form.location" class="wide" label="Miesto" placeholder="napr. Bratislava" />
    <FormField v-model="form.startDate" label="Prvý deň" type="date" required :error="errors.startDate" />
    <FormField
      v-model.number="form.dayCount"
      label="Počet dní"
      type="number"
      required
      :error="errors.dayCount"
    />
    <FormField v-model="form.description" class="wide" label="Popis" multiline />

    <div class="actions wide">
      <button type="submit" class="button primary">{{ submitLabel }}</button>
      <button type="button" class="button" @click="emit('cancel')">Zrušiť</button>
    </div>
  </form>
</template>

<style scoped>
.festival-form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.wide {
  grid-column: 1 / -1;
}

.actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.25rem;
}

@media (max-width: 560px) {
  .festival-form {
    grid-template-columns: 1fr;
  }
}
</style>
