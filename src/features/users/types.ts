export type UserStatus = "active" | "suspended" | "pending_kyc"
export type KycStatus = "verified" | "pending" | "unverified" | "rejected"
export type UserRole = "user" | "merchant" | "admin"

export interface User {
  id: string
  name: string
  email: string
  handle?: string
  role: UserRole
  status: UserStatus
  kycStatus: KycStatus
  walletBalance: number // minor units
  currency: string
  transactionCount?: number
  createdAt: string
  lastActiveAt?: string
}

export interface UsersSummary {
  totalUsers: number
  activeUsers: number
  pendingKyc: number
  suspendedUsers: number
}

export interface UserFilters {
  page: number
  pageSize: number
  search?: string
  status?: UserStatus | ""
  kycStatus?: KycStatus | ""
  role?: UserRole | ""
  sortBy?: string
  sortDir?: "asc" | "desc"
}
