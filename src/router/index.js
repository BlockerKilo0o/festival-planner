import { createRouter, createWebHashHistory } from 'vue-router'
import { useFestivalStore } from '@/stores/festival'
import FestivalsView from '../views/FestivalsView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  // Po prechode na novú stránku skok hore
  scrollBehavior() {
    return { top: 0 }
  },

  // Routy
  routes: [
    { path: '/', name: 'festivals', component: FestivalsView },
    { path: '/new', name: 'festival-new', component: () => import('../views/NewFestivalView.vue') },
    {
      path: '/festival/:festivalId',
      component: () => import('../views/FestivalLayout.vue'),
      children: [
        { path: '', name: 'festival', component: () => import('../views/FestivalHomeView.vue') },
        { path: 'lineup', name: 'lineup', component: () => import('../views/LineupView.vue') },
        {
          path: 'artist/:id',
          name: 'artist',
          component: () => import('../views/ArtistDetailView.vue'),
          props: true,
        },
        {
          path: 'artists/new',
          name: 'artist-new',
          component: () => import('../views/ArtistEditView.vue'),
        },
        {
          path: 'artist/:id/edit',
          name: 'artist-edit',
          component: () => import('../views/ArtistEditView.vue'),
          props: true,
        },
        { path: 'timetable', name: 'timetable', component: () => import('../views/TimetableView.vue') },
        {
          path: 'my-schedule',
          name: 'my-schedule',
          component: () => import('../views/MyScheduleView.vue'),
        },
        { path: 'map', name: 'map', component: () => import('../views/MapView.vue') },
        {
          path: 'edit',
          name: 'festival-edit',
          component: () => import('../views/FestivalEditView.vue'),
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
    },
  ],
})

// Výber festivalu podľa adresy
router.beforeEach((to) => {
  if (!to.params.festivalId) return true

  const festival = useFestivalStore()
  if (!festival.select(to.params.festivalId)) {
    return { name: 'not-found', params: { pathMatch: to.path.slice(1).split('/') } }
  }
  return true
})

export default router
