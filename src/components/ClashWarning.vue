<script setup>
defineProps({
  clashes: { type: Array, required: true },
})
</script>

<template>
  <!-- Upozornenie na kolízie -->
  <div v-if="clashes.length" class="clash-warning" role="alert">
    <strong>Niektoré koncerty sa ti prekrývajú</strong>
    <ul>
      <li v-for="clash in clashes" :key="`${clash.first.id}-${clash.second.id}`">
        {{ clash.first.name }} ({{ clash.first.start }}–{{ clash.first.end }}) a
        {{ clash.second.name }} ({{ clash.second.start }}–{{ clash.second.end }})
      </li>
    </ul>
  </div>
</template>

<style scoped>
.clash-warning {
  margin-bottom: 2rem;
  padding: 1rem 1.25rem;
  color: var(--warn-text);
  border: 1px solid var(--warn-border);
  border-radius: var(--radius);
  background: var(--warn-bg);
}

ul {
  margin-top: 0.35rem;
  padding-left: 1.2rem;
  font-size: 0.92rem;
}
</style>
