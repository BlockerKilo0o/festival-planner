import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  // Po prechode na novú stránku skok hore
  scrollBehavior() {
    return { top: 0 }
  },

  // Routy
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/lineup', name: 'lineup', component: () => import('../views/LineupView.vue') },
    {
      path: '/artist/:id',
      name: 'artist',
      component: () => import('../views/ArtistDetailView.vue'),
      props: true,
    },
    { path: '/timetable', name: 'timetable', component: () => import('../views/TimetableView.vue') },
    { path: '/my-schedule', name: 'my-schedule', component: () => import('../views/MyScheduleView.vue') },
    { path: '/map', name: 'map', component: () => import('../views/MapView.vue') },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
    },
  ],
})

export default router
