<script setup>
import { useId } from 'vue'

defineProps({
  label: { type: String, required: true },
  modelValue: { type: [String, Number], default: '' },
  type: { type: String, default: 'text' },
  options: { type: Array, default: null },
  multiline: { type: Boolean, default: false },
  required: { type: Boolean, default: false },
  placeholder: { type: String, default: '' },
  error: { type: String, default: '' },
})

const emit = defineEmits(['update:modelValue'])

const id = useId()

function update(event) {
  emit('update:modelValue', event.target.value)
}
</script>

<template>
  <!-- Pole formulára -->
  <div class="form-field" :class="{ invalid: error }">
    <label :for="id">
      {{ label }}
      <span v-if="required" class="required">*</span>
    </label>

    <select v-if="options" :id="id" :value="modelValue" @change="update">
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.text }}
      </option>
    </select>

    <textarea
      v-else-if="multiline"
      :id="id"
      :value="modelValue"
      :placeholder="placeholder"
      rows="3"
      @input="update"
    ></textarea>

    <input
      v-else
      :id="id"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      @input="update"
    />

    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>

<style scoped>
.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

label {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--muted);
}

.required {
  color: var(--accent);
}

input,
select,
textarea {
  width: 100%;
  padding: 0.6rem 0.75rem;
  font: inherit;
  font-size: 0.95rem;
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
}

textarea {
  resize: vertical;
}

input:hover,
select:hover,
textarea:hover {
  border-color: var(--muted);
}

input:focus,
select:focus,
textarea:focus {
  border-color: var(--accent);
  outline: 3px solid var(--accent-soft);
}

.invalid input,
.invalid select,
.invalid textarea {
  border-color: #dc2626;
}

.error {
  font-size: 0.82rem;
  font-weight: 600;
  color: #dc2626;
}

[data-theme='dark'] .error {
  color: #f87171;
}
</style>
