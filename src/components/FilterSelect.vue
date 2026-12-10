<script setup>
defineProps({
  label: { type: String, required: true },
  options: { type: Array, required: true },
  modelValue: { type: String, default: '' },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <!-- Výber filtra -->
  <label class="filter-select">
    <span>{{ label }}</span>
    <select :value="modelValue" @change="emit('update:modelValue', $event.target.value)">
      <option value="">Všetko</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.text }}
      </option>
    </select>
  </label>
</template>

<style scoped>
.filter-select {
  flex: 1 1 160px;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

select {
  width: 100%;
  padding: 0.6rem 0.7rem;
  font: inherit;
  font-size: 0.95rem;
  font-weight: 500;
  text-transform: none;
  letter-spacing: 0;
  color: var(--text);
  border: 2px solid var(--text);
  border-radius: 0;
  background: var(--surface);
  cursor: pointer;
}
</style>
