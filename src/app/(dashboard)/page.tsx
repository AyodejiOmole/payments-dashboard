"use client"

import { useState } from "react"
import { Button, Grid, HStack, SimpleGrid, Stack } from "@chakra-ui/react"
import {
  LuActivity,
  LuArrowLeftRight,
  LuCircleCheck,
  LuUsers,
  LuWallet,
} from "react-icons/lu"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { useOverview } from "@/features/overview/hooks"
import { RecentTransactionsCard } from "@/features/overview/recent-transactions-card"
import { StatusBreakdownChart } from "@/features/overview/status-breakdown-chart"
import type { OverviewRange } from "@/features/overview/types"
import { VolumeChart } from "@/features/overview/volume-chart"
import { TransferDialog } from "@/features/transactions/transfer-dialog"
import { formatCompactMoney, formatNumber, formatPercent } from "@/lib/format"

const RANGES: { value: OverviewRange; label: string }[] = [
  { value: "7d", label: "7D" },
  { value: "30d", label: "30D" },
  { value: "90d", label: "90D" },
]

export default function OverviewPage() {
  const [range, setRange] = useState<OverviewRange>("30d")
  const { data, isLoading, error, refetch } = useOverview(range)
  const metrics = data?.metrics
  const currency = metrics?.currency ?? "NGN"

  return (
    <Stack gap="6">
      <PageHeader
        title="Overview"
        description="Monitor payment volume, transfer health, and recent activity."
        actions={
          <>
            <HStack
              gap="1"
              p="1"
              bg="bg.panel"
              borderWidth="1px"
              borderColor="border"
              rounded="lg"
            >
              {RANGES.map((item) => (
                <Button
                  key={item.value}
                  size="xs"
                  variant={range === item.value ? "solid" : "ghost"}
                  colorPalette={range === item.value ? "brand" : "gray"}
                  onClick={() => setRange(item.value)}
                >
                  {item.label}
                </Button>
              ))}
            </HStack>
            <TransferDialog />
          </>
        }
      />

      {/* KPI Stat Cards */}
      <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} gap="4">
        <StatCard
          label="Total Volume"
          value={metrics ? formatCompactMoney(metrics.totalVolume, currency) : "—"}
          icon={LuWallet}
          change={metrics?.volumeChange}
          helperText={`vs prior ${range}`}
          loading={isLoading}
        />
        <StatCard
          label="Transactions"
          value={metrics ? formatNumber(metrics.transactionCount) : "—"}
          icon={LuArrowLeftRight}
          change={metrics?.transactionCountChange}
          helperText={`vs prior ${range}`}
          loading={isLoading}
        />
        <StatCard
          label="Active Users"
          value={metrics ? formatNumber(metrics.activeUsers) : "—"}
          icon={LuUsers}
          change={metrics?.activeUsersChange}
          helperText="transacted this period"
          loading={isLoading}
        />
        <StatCard
          label="Success Rate"
          value={metrics ? formatPercent(metrics.successRate) : "—"}
          icon={metrics && metrics.successRate < 0.95 ? LuActivity : LuCircleCheck}
          change={metrics?.successRateChange}
          helperText="settled cleanly"
          loading={isLoading}
        />
      </SimpleGrid>

      {/* Charts */}
      <Grid templateColumns={{ base: "1fr", lg: "2fr 1fr" }} gap="4">
        <VolumeChart
          data={data?.volumeSeries}
          currency={currency}
          loading={isLoading}
          error={error}
          onRetry={() => refetch()}
        />
        <StatusBreakdownChart
          data={data?.statusBreakdown}
          loading={isLoading}
          error={error}
          onRetry={() => refetch()}
        />
      </Grid>

      {/* Recent Transactions */}
      <RecentTransactionsCard />
    </Stack>
  )
}
