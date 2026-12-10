<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <!-- Pätička -->
  <footer class="app-footer">
    <p>© {{ year }} Festival Planner</p>
  </footer>
</template>

<style scoped>
.app-footer {
  margin-top: 4rem;
  padding-top: 1.25rem;
  font-size: 0.875rem;
  color: var(--muted);
  border-top: 1px solid var(--border);
}
</style>
