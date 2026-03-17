import { defineStore } from 'pinia'
import { ref } from 'vue'
import { authApi } from '../api/auth'

export const useAuthStore = defineStore('auth', () => {
  const accessToken = ref<string | null>(localStorage.getItem('accessToken'))
  const refreshToken = ref<string | null>(localStorage.getItem('refreshToken'))
  const isLoggedIn = ref(!!accessToken.value)

  async function login(username: string, password: string) {
    const { data } = await authApi.login({ username, password })
    accessToken.value = data.accessToken
    refreshToken.value = data.refreshToken
    isLoggedIn.value = true
    localStorage.setItem('accessToken', data.accessToken)
    localStorage.setItem('refreshToken', data.refreshToken)
  }

  async function logout() {
    try {
      await authApi.logout()
    } finally {
      accessToken.value = null
      refreshToken.value = null
      isLoggedIn.value = false
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
    }
  }

  return { accessToken, refreshToken, isLoggedIn, login, logout }
})
