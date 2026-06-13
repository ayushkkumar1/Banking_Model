import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { authService } from '@/services/auth.service'
import type { User } from '@/types/api'

const getStoredUser = (): User | null => {
  const raw = localStorage.getItem('user')
  return raw ? JSON.parse(raw) : null
}

export const useAuth = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const userQuery = useQuery({
    queryKey: ['auth-user'],
    queryFn: async () => {
      const token = localStorage.getItem('token')
      if (!token) return null
      return getStoredUser()
    },
    staleTime: 1000 * 60,
  })

  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      localStorage.setItem('user', JSON.stringify(data.user))
      queryClient.setQueryData(['auth-user'], data.user)
      toast.success('Welcome back to Northstar Bank')
      navigate('/dashboard')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Login failed')
    },
  })

  const registerMutation = useMutation({
    mutationFn: authService.register,
    onSuccess: (data) => {
      localStorage.setItem('user', JSON.stringify(data.user))
      queryClient.setQueryData(['auth-user'], data.user)
      toast.success('Account created successfully')
      navigate('/dashboard')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Registration failed')
    },
  })

  const logoutMutation = useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      localStorage.removeItem('user')
      queryClient.clear()
      navigate('/login')
    },
  })

  return {
    user: userQuery.data,
    isAuthenticated: Boolean(userQuery.data || localStorage.getItem('token')),
    login: loginMutation.mutateAsync,
    register: registerMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,
    isLoading: userQuery.isLoading,
  }
}
