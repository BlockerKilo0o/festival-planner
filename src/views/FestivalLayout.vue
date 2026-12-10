<script setup>
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { useFestivalStore } from '@/stores/festival'
import { useScheduleStore } from '@/stores/schedule'

const festival = useFestivalStore()
const schedule = useScheduleStore()
const route = useRoute()
</script>

<template>
  <div>
    <!-- Lišta festivalu -->
    <div class="festival-bar">
      <RouterLink :to="{ name: 'festival' }" class="name">{{ festival.name }}</RouterLink>

      <nav class="tabs">
        <RouterLink :to="{ name: 'festival' }" exact-active-class="active">Prehľad</RouterLink>
        <RouterLink :to="{ name: 'lineup' }" active-class="active">Lineup</RouterLink>
        <RouterLink :to="{ name: 'timetable' }" active-class="active">Rozvrh</RouterLink>
        <RouterLink :to="{ name: 'my-schedule' }" active-class="active">
          Môj program
          <span v-if="schedule.count" class="badge">{{ schedule.count }}</span>
        </RouterLink>
        <RouterLink v-if="festival.map" :to="{ name: 'map' }" active-class="active">Mapa</RouterLink>
        <RouterLink :to="{ name: 'festival-edit' }" active-class="active">Upraviť</RouterLink>
      </nav>
    </div>

    <!-- Obsah festivalu -->
    <RouterView :key="route.params.festivalId" />
  </div>
</template>

<style scoped>
.festival-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1.5rem;
  margin-top: 1.25rem;
  padding: 0.6rem 0.6rem 0.6rem 1.1rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
}

.name {
  font-weight: 800;
  letter-spacing: -0.01em;
}

.tabs {
  display: flex;
  gap: 0.25rem;
  overflow-x: auto;
}

.tabs a {
  display: flex;
  align-items: center;
  padding: 0.45rem 0.8rem;
  font-size: 0.9rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--muted);
  border-radius: var(--radius-sm);
}

.tabs a:hover {
  color: var(--text);
  background: var(--surface-2);
}

.tabs a.active {
  color: var(--accent);
  background: var(--accent-soft);
}

.badge {
  min-width: 1.25rem;
  margin-left: 0.4rem;
  padding: 0 0.35rem;
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1.25rem;
  text-align: center;
  color: var(--accent-contrast);
  border-radius: 999px;
  background: var(--accent);
}

@media (max-width: 700px) {
  .festival-bar {
    padding: 0.75rem;
  }

  .tabs {
    flex-wrap: wrap;
    width: 100%;
    overflow-x: visible;
  }
}
</style>
