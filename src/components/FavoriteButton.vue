<script setup>
defineProps({
  active: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle'])
</script>

<template>
  <!-- Tlačidlo obľúbené -->
  <button
    type="button"
    class="favorite-button"
    :class="{ active }"
    :aria-pressed="active"
    @click="emit('toggle')"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path v-if="active" d="M5 12.5 10 17l9-10" />
      <path v-else d="M12 5v14M5 12h14" />
    </svg>
    {{ active ? 'V programe' : 'Pridať do programu' }}
  </button>
</template>

<style scoped>
.favorite-button {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 0.85rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  cursor: pointer;
}

.favorite-button:hover {
  background: var(--surface-2);
}

.favorite-button.active {
  color: var(--accent-contrast);
  border-color: var(--accent);
  background: var(--accent);
}

.favorite-button.active:hover {
  background: var(--accent-hover);
}

svg {
  width: 1rem;
  height: 1rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.25;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
