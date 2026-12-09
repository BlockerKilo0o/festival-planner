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
  flex: 1 1 150px;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.85rem;
  color: var(--muted);
}

select {
  width: 100%;
  padding: 0.5rem 0.75rem;
  font: inherit;
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface-2);
}
</style>
