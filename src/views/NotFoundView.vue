<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <main class="not-found">
    <p class="code">404</p>
    <h1>Táto stránka neexistuje</h1>
    <p class="text">Možno si sa stratil cestou medzi stage-ami.</p>
    <RouterLink to="/" class="button">Späť domov</RouterLink>
  </main>
</template>

<style scoped>
.not-found {
  padding: 3rem 0;
}

.code {
  font-family: var(--font-display);
  font-size: clamp(6rem, 25vw, 14rem);
  line-height: 0.85;
  color: var(--accent);
}

.text {
  font-size: 1.1rem;
}

.button {
  display: inline-block;
  padding: 0.6rem 1.1rem;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--surface);
  border: 2px solid var(--text);
  background: var(--text);
  cursor: pointer;
  margin-top: 1.5rem;
}

.button:hover {
  border-color: var(--accent);
  background: var(--accent);
}
</style>
