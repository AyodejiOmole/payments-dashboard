import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import { getUsers, getUsersSummary, updateUserStatus } from "./api"
import type { UserFilters } from "./types"

export const userKeys = {
  all: ["users"] as const,
  list: (params: UserFilters) => [...userKeys.all, "list", params] as const,
  summary: () => [...userKeys.all, "summary"] as const,
}

export const useUsers = (params: UserFilters) =>
  useQuery({
    queryKey: userKeys.list(params),
    queryFn: () => getUsers(params),
    placeholderData: keepPreviousData,
  })

export const useUsersSummary = () =>
  useQuery({
    queryKey: userKeys.summary(),
    queryFn: getUsersSummary,
  })

export const useUpdateUserStatus = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: "active" | "suspended" }) =>
      updateUserStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.all })
    },
  })
}
