export interface User {
  _id: string
  email: string
  name: string
}

export interface AuthResponse {
  user: User
  token: string
}

export interface Account {
  _id: string
  user: string
  status: 'ACTIVE' | 'FROZEN' | 'CLOSED'
  currency: string
  createdAt: string
  updatedAt: string
}

export interface BalanceResponse {
  accountId: string
  balance: number
}

export interface Transaction {
  _id: string
  fromAccount: string
  toAccount: string
  amount: number
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REVERSED'
  idempotencyKey: string
  createdAt: string
  updatedAt: string
}

export interface CreateTransactionPayload {
  fromAccount: string
  toAccount: string
  amount: number
  idempotencyKey: string
}

export interface CreateInitialFundsPayload {
  toAccount: string
  amount: number
  idempotencyKey: string
}

export interface ApiErrorResponse {
  message: string
  status?: string
}
