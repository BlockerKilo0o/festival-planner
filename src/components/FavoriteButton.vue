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
    {{ active ? 'V programe ✓' : '+ Do programu' }}
  </button>
</template>

<style scoped>
.favorite-button {
  padding: 0.45rem 0.85rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text);
  border: 2px solid var(--text);
  background: transparent;
  cursor: pointer;
}

.favorite-button:hover {
  color: var(--surface);
  background: var(--text);
}

.favorite-button.active {
  color: var(--surface);
  border-color: var(--accent);
  background: var(--accent);
}
</style>
