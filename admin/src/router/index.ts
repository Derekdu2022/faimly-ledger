import { createRouter, createWebHistory } from 'vue-router'
import AdminLayout from '../components/AdminLayout.vue'

const router = createRouter({
  history: createWebHistory('/admin/'),
  routes: [
    {
      path: '/',
      component: AdminLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          redirect: '/users',
        },
        {
          path: 'users',
          name: 'Users',
          component: () => import('../views/UsersView.vue'),
        },
        {
          path: 'family-members',
          name: 'FamilyMembers',
          component: () => import('../views/FamilyMembersView.vue'),
        },
        {
          path: 'categories',
          name: 'Categories',
          component: () => import('../views/CategoriesView.vue'),
        },
        {
          path: 'audit-logs',
          name: 'AuditLogs',
          component: () => import('../views/AuditLogsView.vue'),
        },
        {
          path: 'config',
          name: 'Config',
          component: () => import('../views/ConfigView.vue'),
        },
      ],
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('../views/LoginView.vue'),
      meta: { public: true },
    },
  ],
})

router.beforeEach((to) => {
  const token = localStorage.getItem('admin_accessToken')
  const role = localStorage.getItem('admin_role')

  // Allow access to public routes (like login)
  if (to.meta.public) {
    // If already logged in and trying to access login, redirect to home
    if (to.name === 'Login' && token && role === 'ADMIN') {
      return { path: '/' }
    }
    return
  }

  // Check if route requires authentication
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)

  if (requiresAuth) {
    // No token, redirect to login
    if (!token) {
      return { name: 'Login' }
    }

    // Has token but wrong role, clear and redirect to login
    if (role !== 'ADMIN') {
      localStorage.removeItem('admin_accessToken')
      localStorage.removeItem('admin_refreshToken')
      localStorage.removeItem('admin_role')
      return { name: 'Login' }
    }
  }
})

export default router
