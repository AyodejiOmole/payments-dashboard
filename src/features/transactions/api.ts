import { api } from "@/lib/api-client"
import type { PaginatedData, Transaction, TransactionFilters } from "./types"

export interface CreateTransferPayload {
  recipient: string
  amount: number // minor units
  note?: string
}

export const getTransactions = (params: TransactionFilters) => {
  const qs = new URLSearchParams({
    page: String(params.page),
    pageSize: String(params.pageSize),
  })
  if (params.search?.trim()) qs.set("search", params.search.trim())
  if (params.status) qs.set("status", params.status)
  if (params.type) qs.set("type", params.type)
  if (params.from) qs.set("from", params.from)
  if (params.to) qs.set("to", params.to)
  if (params.sortBy) qs.set("sortBy", params.sortBy)
  if (params.sortDir) qs.set("sortDir", params.sortDir)

  return api<PaginatedData<Transaction>>(`/transactions?${qs.toString()}`)
}

export const createTransfer = (body: CreateTransferPayload) => {
  const idempotencyKey =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`

  return api<Transaction>("/transactions/transfer", {
    method: "POST",
    headers: { "Idempotency-Key": idempotencyKey },
    body: JSON.stringify(body),
  })
}

export const getTransactionById = (id: string) => {
  return api<Transaction>(`/transactions/${id}`)
}

export const reverseTransaction = (id: string) => {
  return api<Transaction>(`/transactions/${id}/reverse`, {
    method: "POST",
  })
}
