import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'

export interface User {
  id: number
  name: string
  email: string
  role?: 'ADMIN' | 'USER'
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(localStorage.getItem('token'))

  const isAuthenticated = computed(() => !!token.value)
  const isAdmin = computed(() => user.value?.role === 'ADMIN')

  if (token.value) {
    api.defaults.headers.common.Authorization = `Bearer ${token.value}`
  }

  const storedUser = localStorage.getItem('user')
  if (storedUser) {
    user.value = JSON.parse(storedUser)
  }

  function login(newUser: User, newToken: string) {
    user.value = newUser
    token.value = newToken

    localStorage.setItem('token', newToken)
    localStorage.setItem('user', JSON.stringify(newUser))

    api.defaults.headers.common.Authorization = `Bearer ${newToken}`
  }

  function logout() {
    user.value = null
    token.value = null

    localStorage.removeItem('token')
    localStorage.removeItem('user')

    delete api.defaults.headers.common.Authorization
  }

  return {
    user,
    token,
    isAuthenticated,
    isAdmin,
    login,
    logout,
  }
})
