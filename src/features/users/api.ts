import type { PaginatedData } from "@/features/transactions/types"
import { api } from "@/lib/api-client"
import type { User, UserFilters, UsersSummary } from "./types"

export const getUsers = (params: UserFilters) => {
  const qs = new URLSearchParams({
    page: String(params.page),
    pageSize: String(params.pageSize),
  })
  if (params.search?.trim()) qs.set("search", params.search.trim())
  if (params.status) qs.set("status", params.status)
  if (params.kycStatus) qs.set("kycStatus", params.kycStatus)
  if (params.role) qs.set("role", params.role)
  if (params.sortBy) qs.set("sortBy", params.sortBy)
  if (params.sortDir) qs.set("sortDir", params.sortDir)

  return api<PaginatedData<User>>(`/users?${qs.toString()}`)
}

export const getUsersSummary = () => {
  return api<UsersSummary>("/users/summary")
}

export const updateUserStatus = (id: string, status: "active" | "suspended") => {
  return api<User>(`/users/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  })
}
