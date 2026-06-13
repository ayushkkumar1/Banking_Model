import api from '@/lib/axios'
import type { Account, BalanceResponse } from '@/types/api'

export const accountService = {
  createAccount: async () => {
    const { data } = await api.post<{ account: Account }>('/accounts', {})
    return data.account
  },
  listAccounts: async () => {
    const { data } = await api.get<{ accounts: Account[] }>('/accounts')
    return data.accounts
  },
  getBalance: async (accountId: string) => {
    const { data } = await api.get<BalanceResponse>(`/accounts/balance/${accountId}`)
    return data
  },
}
