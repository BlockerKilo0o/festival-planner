<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  target: { type: String, required: true },
})

const now = ref(Date.now())
let timer = null

onMounted(() => {
  timer = setInterval(() => {
    now.value = Date.now()
  }, 1000)
})

onUnmounted(() => clearInterval(timer))

// Zostávajúci čas
const remaining = computed(() => Math.max(0, new Date(props.target).getTime() - now.value))

const parts = computed(() => {
  const total = Math.floor(remaining.value / 1000)
  return [
    { label: 'dní', value: Math.floor(total / 86400) },
    { label: 'hodín', value: Math.floor((total % 86400) / 3600) },
    { label: 'minút', value: Math.floor((total % 3600) / 60) },
    { label: 'sekúnd', value: total % 60 },
  ]
})
</script>

<template>
  <!-- Odpočet -->
  <div v-if="remaining > 0" class="countdown">
    <div v-for="part in parts" :key="part.label" class="part">
      <strong>{{ String(part.value).padStart(2, '0') }}</strong>
      <span>{{ part.label }}</span>
    </div>
  </div>
  <p v-else class="live">Festival práve prebieha!</p>
</template>

<style scoped>
.countdown {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.part {
  flex: 1;
  max-width: 90px;
  padding: 0.75rem 0.5rem;
  text-align: center;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--bg);
}

strong {
  display: block;
  font-size: 1.75rem;
  font-variant-numeric: tabular-nums;
}

span {
  font-size: 0.75rem;
  color: var(--muted);
}

.live {
  margin-top: 1rem;
  font-weight: 600;
  color: var(--accent);
}
</style>
