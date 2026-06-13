import api from '@/lib/axios'
import type { AuthResponse, ApiErrorResponse } from '@/types/api'

export const authService = {
  login: async (payload: { email: string; password: string }) => {
    const { data } = await api.post<AuthResponse>('/auth/login', payload)
    localStorage.setItem('token', data.token)
    return data
  },
  register: async (payload: { email: string; password: string; name: string }) => {
    const { data } = await api.post<AuthResponse>('/auth/register', payload)
    localStorage.setItem('token', data.token)
    return data
  },
  logout: async () => {
    await api.post('/auth/logout')
    localStorage.removeItem('token')
  },
}
