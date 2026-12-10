<script setup>
defineProps({
  theme: { type: String, required: true },
})

const emit = defineEmits(['toggle'])
</script>

<template>
  <!-- Prepínač svetlý / tmavý režim -->
  <button
    type="button"
    class="theme-toggle"
    :aria-label="theme === 'dark' ? 'Zapnúť svetlý režim' : 'Zapnúť tmavý režim'"
    :title="theme === 'dark' ? 'Svetlý režim' : 'Tmavý režim'"
    @click="emit('toggle')"
  >
    <svg v-if="theme === 'dark'" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" />
      <path
        d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8"
      />
    </svg>
    <svg v-else viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    </svg>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.4rem;
  height: 2.4rem;
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  cursor: pointer;
}

.theme-toggle:hover {
  background: var(--surface-2);
}

svg {
  width: 1.15rem;
  height: 1.15rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
