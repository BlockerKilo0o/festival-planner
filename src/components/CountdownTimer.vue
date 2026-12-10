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
  max-width: 520px;
  margin-top: 2rem;
  border: 2px solid var(--text);
  background: var(--surface);
}

.part {
  flex: 1;
  padding: 0.75rem 0.5rem;
  text-align: center;
}

.part + .part {
  border-left: 2px solid var(--text);
}

strong {
  display: block;
  font-family: var(--font-display);
  font-size: clamp(2rem, 6vw, 3rem);
  font-weight: 400;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

span {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.live {
  margin-top: 1.5rem;
  font-family: var(--font-display);
  font-size: 2rem;
  text-transform: uppercase;
}
</style>
