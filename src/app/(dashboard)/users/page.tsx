"use client"

import { SimpleGrid, Stack } from "@chakra-ui/react"
import {
  LuShieldAlert,
  LuUserCheck,
  LuUserX,
  LuUsers,
} from "react-icons/lu"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { useUsersSummary } from "@/features/users/hooks"
import { UsersTable } from "@/features/users/users-table"
import { formatNumber } from "@/lib/format"

export default function UsersPage() {
  const { data: summary, isLoading } = useUsersSummary()

  return (
    <Stack gap="6">
      <PageHeader
        title="Users"
        description="Inspect accounts, KYC verification states, and wallet balances."
      />

      <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} gap="4">
        <StatCard
          label="Total Users"
          value={summary ? formatNumber(summary.totalUsers) : "—"}
          icon={LuUsers}
          loading={isLoading}
        />
        <StatCard
          label="Active Accounts"
          value={summary ? formatNumber(summary.activeUsers) : "—"}
          icon={LuUserCheck}
          loading={isLoading}
        />
        <StatCard
          label="Pending KYC"
          value={summary ? formatNumber(summary.pendingKyc) : "—"}
          icon={LuShieldAlert}
          loading={isLoading}
        />
        <StatCard
          label="Suspended"
          value={summary ? formatNumber(summary.suspendedUsers) : "—"}
          icon={LuUserX}
          loading={isLoading}
        />
      </SimpleGrid>

      <UsersTable />
    </Stack>
  )
}
