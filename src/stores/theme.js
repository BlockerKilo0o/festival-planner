import { ref, watch } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'festival-planner-theme'

// Načítanie uloženej témy
function load() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export const useThemeStore = defineStore('theme', () => {
  // State
  const theme = ref(load())

  // Akcie
  function toggle() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  // Nastavenie témy na stránke a uloženie
  watch(
    theme,
    (value) => {
      document.documentElement.dataset.theme = value
      try {
        localStorage.setItem(STORAGE_KEY, value)
      } catch {
        // localStorage nie je dostupný
      }
    },
    { immediate: true },
  )

  return { theme, toggle }
})
