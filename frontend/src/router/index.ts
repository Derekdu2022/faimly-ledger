import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/records',
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('../views/LoginView.vue'),
      meta: { public: true },
    },
    {
      path: '/records',
      name: 'Records',
      component: () => import('../views/RecordsView.vue'),
    },
    {
      path: '/records/new',
      name: 'RecordNew',
      component: () => import('../views/RecordFormView.vue'),
    },
    {
      path: '/records/:id/edit',
      name: 'RecordEdit',
      component: () => import('../views/RecordFormView.vue'),
    },
    {
      path: '/contacts',
      name: 'Contacts',
      component: () => import('../views/ContactsView.vue'),
    },
    {
      path: '/statistics',
      name: 'Statistics',
      component: () => import('../views/StatisticsView.vue'),
    },
  ],
})

router.beforeEach((to) => {
  const token = localStorage.getItem('accessToken')
  if (!to.meta.public && !token) {
    return { name: 'Login' }
  }
})

export default router
