<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <main class="not-found">
    <p class="code">404</p>
    <h1>Táto stránka neexistuje</h1>
    <p class="text">Možno si sa stratil cestou medzi stage-ami.</p>
    <RouterLink to="/" class="button primary">Späť domov</RouterLink>
  </main>
</template>

<style scoped>
.not-found {
  padding: 4rem 1rem;
  text-align: center;
}

.code {
  font-size: clamp(5rem, 18vw, 8rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--accent);
}

.text {
  color: var(--muted);
}

.button {
  margin-top: 1.5rem;
}
</style>
