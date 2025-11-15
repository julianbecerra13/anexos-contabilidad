import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'anexos',
      component: () => import('../modules/anexos/views/AnexosView.vue'),
    },
  ],
})

export default router
