import { defineStore } from 'pinia'
import { ref } from 'vue'
import { authApi } from '../api/auth'

export const useAuthStore = defineStore('auth', () => {
  const accessToken = ref<string | null>(localStorage.getItem('admin_accessToken'))
  const refreshToken = ref<string | null>(localStorage.getItem('admin_refreshToken'))
  const role = ref<string | null>(localStorage.getItem('admin_role'))
  const isLoggedIn = ref(!!accessToken.value)

  async function login(username: string, password: string) {
    const { data } = await authApi.adminLogin({ username, password })
    
    // 设置状态
    accessToken.value = data.accessToken
    refreshToken.value = data.refreshToken
    role.value = data.role
    isLoggedIn.value = true
    
    // 保存到localStorage
    localStorage.setItem('admin_accessToken', data.accessToken)
    localStorage.setItem('admin_refreshToken', data.refreshToken)
    localStorage.setItem('admin_role', data.role)
    
    return data
  }

  async function logout() {
    try {
      await authApi.logout()
    } finally {
      accessToken.value = null
      refreshToken.value = null
      role.value = null
      isLoggedIn.value = false
      localStorage.removeItem('admin_accessToken')
      localStorage.removeItem('admin_refreshToken')
      localStorage.removeItem('admin_role')
    }
  }

  return { accessToken, refreshToken, role, isLoggedIn, login, logout }
})
