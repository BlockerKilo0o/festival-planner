<script setup>
defineProps({
  clashes: { type: Array, required: true },
})
</script>

<template>
  <!-- Upozornenie na kolízie -->
  <div v-if="clashes.length" class="clash-warning" role="alert">
    <strong>⚠ Prekrývajú sa ti koncerty</strong>
    <ul>
      <li v-for="clash in clashes" :key="`${clash.first.id}-${clash.second.id}`">
        {{ clash.first.name }} ({{ clash.first.start }} – {{ clash.first.end }}) a
        {{ clash.second.name }} ({{ clash.second.start }} – {{ clash.second.end }})
      </li>
    </ul>
  </div>
</template>

<style scoped>
.clash-warning {
  margin-bottom: 1.5rem;
  padding: 1rem 1.25rem;
  border: 1px solid #ffb347;
  border-radius: var(--radius);
  background: rgba(255, 179, 71, 0.1);
}

strong {
  color: #ffb347;
}

ul {
  margin-top: 0.5rem;
  padding-left: 1.25rem;
  color: var(--muted);
}
</style>
