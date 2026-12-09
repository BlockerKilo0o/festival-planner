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
  padding: 4rem 1rem;
  text-align: center;
}

.code {
  font-size: clamp(4rem, 20vw, 7rem);
  font-weight: 800;
  line-height: 1;
  color: var(--accent);
}

.text {
  color: var(--muted);
}

.button {
  display: inline-block;
  margin-top: 1.5rem;
  padding: 0.5rem 1.2rem;
  color: var(--bg);
  border-radius: 999px;
  background: var(--accent);
}
</style>
