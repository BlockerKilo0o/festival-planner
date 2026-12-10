import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LineupView from '../views/LineupView.vue'
import ArtistDetailView from '../views/ArtistDetailView.vue'
import MyScheduleView from '../views/MyScheduleView.vue'
import MapView from '../views/MapView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  // Po prechode na novú stránku skok hore
  scrollBehavior() {
    return { top: 0 }
  },

  // Routy
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/lineup', name: 'lineup', component: LineupView },
    { path: '/artist/:id', name: 'artist', component: ArtistDetailView, props: true },
    { path: '/my-schedule', name: 'my-schedule', component: MyScheduleView },
    { path: '/map', name: 'map', component: MapView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
  ],
})

export default router
