<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useFestivalStore } from '@/stores/festival'

const festival = useFestivalStore()

// Miesta na mape
const places = [
  { id: 'main', type: 'stage', label: 'Hlavná stage', x: 230, y: 40, w: 180, h: 90 },
  { id: 'forest', type: 'stage', label: 'Lesná stage', x: 40, y: 170, w: 140, h: 80 },
  { id: 'tent', type: 'stage', label: 'Stan', x: 440, y: 180, w: 120, h: 90 },
  { id: 'food', type: 'service', label: 'Jedlo a pitie', x: 250, y: 200, w: 130, h: 50, text: 'Stánky s jedlom, kávou a nealkom.' },
  { id: 'wc', type: 'service', label: 'WC', x: 400, y: 300, w: 60, h: 40, text: 'Toalety a umyvárky.' },
  { id: 'camp', type: 'service', label: 'Kemping', x: 40, y: 300, w: 180, h: 70, text: 'Stanové mestečko otvorené počas celého festivalu.' },
  { id: 'entrance', type: 'service', label: 'Vstup', x: 260, y: 330, w: 110, h: 45, text: 'Výmena vstupeniek za náramky a info stánok.' },
]

const selectedId = ref('main')
const selected = computed(() => places.find((p) => p.id === selectedId.value))

// Interpreti na vybranej stage
const stageArtists = computed(() =>
  festival.artists
    .filter((a) => a.stage === selectedId.value)
    .sort(
      (a, b) =>
        festival.days.findIndex((d) => d.id === a.day) -
          festival.days.findIndex((d) => d.id === b.day) || a.start.localeCompare(b.start),
    ),
)
</script>

<template>
  <main>
    <h1>Mapa areálu</h1>

    <div class="layout">
      <!-- Mapa -->
      <svg viewBox="0 0 600 400" class="map" role="img" aria-label="Mapa areálu festivalu">
        <rect x="0" y="0" width="600" height="400" rx="16" class="ground" />
        <path d="M315 330 L315 250 M315 200 L315 130 M180 210 L250 225 M380 225 L440 225" class="path" />
        <g
          v-for="place in places"
          :key="place.id"
          class="place"
          :class="[place.type, { active: place.id === selectedId }]"
          role="button"
          tabindex="0"
          @click="selectedId = place.id"
          @keydown.enter="selectedId = place.id"
        >
          <rect :x="place.x" :y="place.y" :width="place.w" :height="place.h" rx="10" />
          <text :x="place.x + place.w / 2" :y="place.y + place.h / 2">{{ place.label }}</text>
        </g>
      </svg>

      <!-- Detail miesta -->
      <aside class="info">
        <h2>{{ selected.label }}</h2>

        <template v-if="selected.type === 'stage'">
          <ul>
            <li v-for="artist in stageArtists" :key="artist.id">
              <RouterLink :to="{ name: 'artist', params: { id: artist.id } }">{{ artist.name }}</RouterLink>
              <span>{{ festival.getDay(artist.day)?.label }} {{ artist.start }}</span>
            </li>
          </ul>
        </template>
        <p v-else>{{ selected.text }}</p>
      </aside>
    </div>
  </main>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;
  align-items: start;
}

.map {
  width: 100%;
  height: auto;
}

.ground {
  fill: #1a2b22;
}

.path {
  stroke: #3d5a48;
  stroke-width: 10;
  stroke-linecap: round;
  fill: none;
}

.place {
  cursor: pointer;
  outline: none;
}

.place rect {
  stroke-width: 2;
  transition: fill 0.2s;
}

.place.stage rect {
  fill: var(--surface-2);
  stroke: var(--accent);
}

.place.service rect {
  fill: var(--surface);
  stroke: var(--accent-2);
}

.place:hover rect,
.place:focus-visible rect,
.place.active rect {
  fill: var(--accent);
}

.place.service.active rect,
.place.service:hover rect {
  fill: var(--accent-2);
}

.place text {
  fill: var(--text);
  font-size: 14px;
  font-weight: 600;
  text-anchor: middle;
  dominant-baseline: middle;
  pointer-events: none;
}

.place.active text,
.place:hover text {
  fill: var(--bg);
}

.info {
  padding: 1.25rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
}

h2 {
  margin-bottom: 0.75rem;
  color: var(--accent-2);
}

ul {
  padding: 0;
  list-style: none;
  max-height: 320px;
  overflow-y: auto;
}

li {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.4rem 0;
  border-bottom: 1px solid var(--border);
}

li a:hover {
  color: var(--accent);
}

li span,
.info p {
  color: var(--muted);
  font-size: 0.85rem;
}

@media (max-width: 800px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>
