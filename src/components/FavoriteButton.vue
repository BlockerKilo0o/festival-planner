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
    {{ active ? '★ V programe' : '☆ Pridať' }}
  </button>
</template>

<style scoped>
.favorite-button {
  padding: 0.35rem 0.8rem;
  font: inherit;
  font-size: 0.85rem;
  color: var(--accent);
  border: 1px solid var(--accent);
  border-radius: 999px;
  background: transparent;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}

.favorite-button:hover,
.favorite-button.active {
  color: var(--bg);
  background: var(--accent);
}
</style>
