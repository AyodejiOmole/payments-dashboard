export type TransactionStatus = "pending" | "completed" | "failed" | "reversed"
export type TransactionType = "p2p" | "deposit" | "withdrawal" | "request"

export interface Transaction {
  id: string
  reference?: string
  amount: number // minor units (e.g. kobo / cents)
  currency: string
  status: TransactionStatus
  type?: TransactionType
  senderName?: string
  senderHandle?: string
  recipientName?: string
  recipientHandle?: string
  accountNumber?: string
  note?: string
  createdAt: string
  updatedAt: string
}

export interface TransactionFilters {
  page: number
  pageSize: number
  search?: string
  status?: TransactionStatus | ""
  type?: TransactionType | ""
  from?: string
  to?: string
  sortBy?: string
  sortDir?: "asc" | "desc"
}

export interface PaginatedData<T> {
  data: T[]
  page: number
  total: number
  pageSize: number
}
