<template>
  <main class="home">
    <!-- Úvod -->
    <section class="hero">
      <p class="date">15. – 17. júla 2027</p>
      <h1>Vlna Fest</h1>
      <p class="text">Festival začína čoskoro.</p>
    </section>
  </main>
</template>

<style scoped>
.hero {
  padding: 4rem 1.5rem;
  text-align: center;
  border-radius: var(--radius);
  background: linear-gradient(135deg, var(--surface-2), var(--surface));
}

.hero h1 {
  font-size: 3.5rem;
  margin-bottom: 0.5rem;
}

.date {
  color: var(--accent-2);
  font-weight: 600;
}

.text {
  color: var(--muted);
}
</style>
