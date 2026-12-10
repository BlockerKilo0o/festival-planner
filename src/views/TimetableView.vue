<script setup>
import { ref, computed } from 'vue'
import { useFestivalStore } from '@/stores/festival'
import { useScheduleStore } from '@/stores/schedule'
import StageColumn from '@/components/StageColumn.vue'
import { toMinutes } from '@/utils/time'

const festival = useFestivalStore()
const schedule = useScheduleStore()

const PX_PER_MINUTE = 1

// Rozsah hodín podľa koncertov (ak nie sú, 16:00 – 02:00)
const startHour = computed(() => {
  const starts = festival.artists.map((a) => toMinutes(a.start))
  return starts.length ? Math.floor(Math.min(...starts) / 60) : 16
})

const endHour = computed(() => {
  const ends = festival.artists.map((a) => toMinutes(a.end))
  return ends.length ? Math.ceil(Math.max(...ends) / 60) : 26
})

const startMinutes = computed(() => startHour.value * 60)
const height = computed(() => (endHour.value - startHour.value) * 60 * PX_PER_MINUTE)
const hours = computed(() =>
  Array.from({ length: endHour.value - startHour.value }, (_, i) => (startHour.value + i) % 24),
)

const selectedDay = ref(festival.days[0]?.id ?? '')

const dayArtists = computed(() => festival.artists.filter((a) => a.day === selectedDay.value))

function stageArtists(stageId) {
  return dayArtists.value.filter((a) => a.stage === stageId)
}
</script>

<template>
  <main>
    <h1>Rozvrh</h1>

    <!-- Výber dňa -->
    <div class="tabs">
      <button
        v-for="day in festival.days"
        :key="day.id"
        type="button"
        :class="{ active: day.id === selectedDay }"
        @click="selectedDay = day.id"
      >
        {{ day.label }}
      </button>
    </div>

    <p v-if="!festival.stages.length" class="empty">Festival zatiaľ nemá žiadne stage.</p>

    <!-- Mriežka rozvrhu -->
    <div v-else class="timetable">
      <div class="hours">
        <span v-for="hour in hours" :key="hour" :style="{ height: `${60 * PX_PER_MINUTE}px` }">
          {{ String(hour).padStart(2, '0') }}:00
        </span>
      </div>
      <StageColumn
        v-for="stage in festival.stages"
        :key="stage.id"
        :stage="stage"
        :artists="stageArtists(stage.id)"
        :start-minutes="startMinutes"
        :px-per-minute="PX_PER_MINUTE"
        :height="height"
        :favorite-ids="schedule.favoriteIds"
      />
    </div>
  </main>
</template>

<style scoped>
.tabs {
  display: inline-flex;
  gap: 0.25rem;
  margin-bottom: 1.25rem;
  padding: 0.3rem;
  border-radius: calc(var(--radius-sm) + 3px);
  background: var(--surface-2);
}

.tabs button {
  padding: 0.5rem 1.1rem;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--muted);
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  cursor: pointer;
}

.tabs button:hover {
  color: var(--text);
}

.tabs button.active {
  color: var(--text);
  background: var(--surface);
  box-shadow: var(--shadow);
}

.timetable {
  display: flex;
  overflow-x: auto;
  padding: 0.5rem 0.75rem 1rem 0.5rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
}

.hours {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: 3.25rem;
  padding-top: 2.75rem;
}

.hours span {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--muted);
  transform: translateY(-0.5em);
}

.empty {
  color: var(--muted);
}
</style>
