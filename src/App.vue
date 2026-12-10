<script setup>
import { RouterView } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import { useThemeStore } from './stores/theme'

useThemeStore()
</script>

<template>
  <AppHeader />
  <RouterView />
  <AppFooter />
</template>
