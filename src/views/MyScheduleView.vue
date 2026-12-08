<script setup>
import { useScheduleStore } from '@/stores/schedule'

const schedule = useScheduleStore()
</script>

<template>
  <main>
    <h1>Môj program</h1>
    <pre>{{ schedule.favoriteIds }}</pre>
  </main>
</template>
