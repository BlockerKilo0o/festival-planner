<script setup>
defineProps({
  clashes: { type: Array, required: true },
})
</script>

<template>
  <!-- Upozornenie na kolízie -->
  <div v-if="clashes.length" class="clash-warning" role="alert">
    <strong>Pozor, prekrývajú sa ti koncerty</strong>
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
  border: 2px solid var(--text);
  background: #ffd84d;
}

strong {
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

ul {
  margin-top: 0.4rem;
  padding-left: 1.25rem;
}
</style>
