<script setup>
import { ref } from 'vue'

defineProps({
  stages: { type: Array, required: true },
})

const emit = defineEmits(['add', 'rename', 'remove'])

// Nová stage
const newName = ref('')
const error = ref('')

function add() {
  const name = newName.value.trim()
  if (!name) {
    error.value = 'Zadaj názov stage.'
    return
  }
  emit('add', name)
  newName.value = ''
  error.value = ''
}

// Premenovanie
const editingId = ref('')
const editName = ref('')

function startEdit(stage) {
  editingId.value = stage.id
  editName.value = stage.name
}

function saveEdit() {
  const name = editName.value.trim()
  if (name) emit('rename', editingId.value, name)
  editingId.value = ''
}
</script>

<template>
  <!-- Zoznam stage -->
  <div class="stage-editor">
    <ul v-if="stages.length" class="list">
      <li v-for="stage in stages" :key="stage.id">
        <form v-if="editingId === stage.id" class="row" @submit.prevent="saveEdit">
          <input v-model="editName" aria-label="Názov stage" />
          <button type="submit" class="button small primary">Uložiť</button>
          <button type="button" class="button small" @click="editingId = ''">Zrušiť</button>
        </form>

        <div v-else class="row">
          <span class="name">{{ stage.name }}</span>
          <button type="button" class="button small" @click="startEdit(stage)">Premenovať</button>
          <button type="button" class="button small danger" @click="emit('remove', stage.id)">
            Zmazať
          </button>
        </div>
      </li>
    </ul>
    <p v-else class="empty">Festival zatiaľ nemá žiadnu stage.</p>

    <!-- Pridanie stage -->
    <form class="row add" @submit.prevent="add">
      <input v-model="newName" placeholder="Názov novej stage" aria-label="Názov novej stage" />
      <button type="submit" class="button primary">Pridať stage</button>
    </form>
    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>

<style scoped>
.list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
  padding: 0;
  list-style: none;
}

.row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.list .row {
  padding: 0.5rem 0.5rem 0.5rem 0.9rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface-2);
}

.name {
  flex: 1;
  font-weight: 700;
}

input {
  flex: 1;
  min-width: 0;
  padding: 0.55rem 0.75rem;
  font: inherit;
  font-size: 0.95rem;
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
}

input:focus {
  border-color: var(--accent);
  outline: 3px solid var(--accent-soft);
}

.empty {
  margin-bottom: 1rem;
  color: var(--muted);
}

.error {
  margin-top: 0.4rem;
  font-size: 0.82rem;
  font-weight: 600;
  color: #dc2626;
}

[data-theme='dark'] .error {
  color: #f87171;
}

@media (max-width: 480px) {
  .list .row {
    flex-wrap: wrap;
  }

  .name {
    flex-basis: 100%;
  }
}
</style>
