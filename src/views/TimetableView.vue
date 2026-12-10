<script setup>
import { ref, computed } from 'vue'
import { useFestivalStore } from '@/stores/festival'
import { useScheduleStore } from '@/stores/schedule'
import StageColumn from '@/components/StageColumn.vue'

const festival = useFestivalStore()
const schedule = useScheduleStore()

// Nastavenie mriežky (16:00 – 02:00, 1 px = 1 minúta)
const START_HOUR = 16
const END_HOUR = 26
const PX_PER_MINUTE = 1

const startMinutes = START_HOUR * 60
const height = (END_HOUR - START_HOUR) * 60 * PX_PER_MINUTE
const hours = Array.from({ length: END_HOUR - START_HOUR }, (_, i) => (START_HOUR + i) % 24)

const selectedDay = ref(festival.days[0].id)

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

    <!-- Mriežka rozvrhu -->
    <div class="timetable">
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
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}

.tabs button {
  padding: 0.5rem 1.25rem;
  font-family: var(--font-display);
  font-size: 1.35rem;
  text-transform: uppercase;
  color: var(--text);
  border: 2px solid var(--text);
  background: var(--surface);
  cursor: pointer;
}

.tabs button + button {
  border-left: 0;
}

.tabs button:hover {
  background: var(--surface-2);
}

.tabs button.active {
  color: var(--surface);
  background: var(--text);
}

.timetable {
  display: flex;
  overflow-x: auto;
  padding-bottom: 1rem;
}

.hours {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: 3.5rem;
  padding-top: 2.75rem;
}

.hours span {
  font-size: 0.75rem;
  font-weight: 700;
  transform: translateY(-0.5em);
}
</style>
