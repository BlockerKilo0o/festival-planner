<script setup>
import { computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useFestivalStore } from '@/stores/festival'
import ArtistForm from '@/components/ArtistForm.vue'

const props = defineProps({
  id: { type: String, default: '' },
})

const festival = useFestivalStore()
const router = useRouter()

// Úprava existujúceho alebo pridanie nového interpreta
const artist = computed(() => (props.id ? festival.getArtist(props.id) : null))
const isNew = computed(() => !props.id)

function save(data) {
  if (isNew.value) {
    const newId = festival.addArtist(festival.currentId, data)
    router.push({ name: 'artist', params: { id: newId } })
  } else {
    festival.updateArtist(festival.currentId, props.id, data)
    router.push({ name: 'artist', params: { id: props.id } })
  }
}

function cancel() {
  router.push(isNew.value ? { name: 'lineup' } : { name: 'artist', params: { id: props.id } })
}
</script>

<template>
  <main>
    <h1>{{ isNew ? 'Nový interpret' : 'Upraviť interpreta' }}</h1>

    <!-- Festival bez stage -->
    <p v-if="!festival.stages.length" class="note">
      Najprv pridaj aspoň jednu stage v
      <RouterLink :to="{ name: 'festival-edit' }">úprave festivalu</RouterLink>.
    </p>

    <p v-else-if="!isNew && !artist" class="note">Tento interpret neexistuje.</p>

    <!-- Formulár -->
    <section v-else class="card">
      <ArtistForm
        :initial="artist"
        :days="festival.days"
        :stages="festival.stages"
        :submit-label="isNew ? 'Pridať interpreta' : 'Uložiť'"
        @submit="save"
        @cancel="cancel"
      />
    </section>
  </main>
</template>

<style scoped>
.card {
  max-width: 720px;
  padding: 1.5rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
}

.note {
  color: var(--muted);
}

.note a {
  font-weight: 700;
  color: var(--accent);
}
</style>
