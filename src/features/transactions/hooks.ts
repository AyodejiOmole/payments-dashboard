import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import { overviewKeys } from "@/features/overview/hooks"
import {
  createTransfer,
  getTransactionById,
  getTransactions,
  reverseTransaction,
  type CreateTransferPayload,
} from "./api"
import type { TransactionFilters } from "./types"

export const transactionKeys = {
  all: ["transactions"] as const,
  list: (params: TransactionFilters) =>
    [...transactionKeys.all, "list", params] as const,
  detail: (id: string) => [...transactionKeys.all, "detail", id] as const,
}

export const useTransactions = (params: TransactionFilters) => {
  return useQuery({
    queryKey: transactionKeys.list(params),
    queryFn: () => getTransactions(params),
    placeholderData: keepPreviousData,
  })
}

export const useGetTransactionById = (id: string) => {
  return useQuery({
    queryKey: transactionKeys.detail(id),
    queryFn: () => getTransactionById(id),
    enabled: Boolean(id),
  })
}

export const useCreateTransfer = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: CreateTransferPayload) => createTransfer(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: transactionKeys.all })
      queryClient.invalidateQueries({ queryKey: overviewKeys.all })
    },
  })
}

export const useReverseTransaction = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => reverseTransaction(id),
    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({ queryKey: transactionKeys.all })
      queryClient.invalidateQueries({ queryKey: transactionKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: overviewKeys.all })
    },
  })
}
