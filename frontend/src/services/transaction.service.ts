import api from '@/lib/axios'
import type { CreateInitialFundsPayload, CreateTransactionPayload, Transaction } from '@/types/api'

export const transactionService = {
  createTransaction: async (payload: CreateTransactionPayload) => {
    const { data } = await api.post<{ message: string; transaction: Transaction }>('/transactions', payload)
    return data
  },
  createInitialFunds: async (payload: CreateInitialFundsPayload) => {
    const { data } = await api.post<{ message: string; transaction: Transaction }>('/transactions/system/initial-funds', payload)
    return data
  },
}
