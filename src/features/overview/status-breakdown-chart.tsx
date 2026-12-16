"use client"

import { Chart, useChart } from "@chakra-ui/charts"
import { Box, Flex, Heading, HStack, Skeleton, Stack, Text } from "@chakra-ui/react"
import { Bar, BarChart, CartesianGrid, Cell, Tooltip, XAxis, YAxis } from "recharts"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { formatNumber } from "@/lib/format"
import type { StatusBreakdownItem } from "./types"

const STATUS_COLORS: Record<StatusBreakdownItem["status"], string> = {
  completed: "green.solid",
  pending: "yellow.solid",
  failed: "red.solid",
  reversed: "purple.solid",
}

interface StatusBreakdownChartProps {
  data?: StatusBreakdownItem[]
  loading?: boolean
  error?: Error | null
  onRetry?: () => void
}

export function StatusBreakdownChart({
  data = [],
  loading,
  error,
  onRetry,
}: StatusBreakdownChartProps) {
  const chart = useChart({
    data,
    series: [{ name: "count", label: "Transactions", color: "brand.solid" }],
  })

  return (
    <Box
      p="5"
      bg="bg.panel"
      borderWidth="1px"
      borderColor="border"
      rounded="xl"
      shadow="xs"
    >
      <Stack gap="0.5" mb="4">
        <Heading size="sm">Status Breakdown</Heading>
        <Text fontSize="xs" color="fg.muted">
          Transaction distribution by settlement outcome
        </Text>
      </Stack>

      {loading ? (
        <Skeleton h="280px" rounded="lg" />
      ) : error ? (
        <ErrorState
          title="Couldn't load status breakdown"
          message={error.message}
          onRetry={onRetry}
        />
      ) : data.length === 0 ? (
        <EmptyState
          title="No status data yet"
          description="Transaction outcomes will display here once data arrives."
        />
      ) : (
        <Stack gap="4">
          <Chart.Root maxH="220px" chart={chart}>
            <BarChart data={chart.data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid
                stroke={chart.color("border.muted")}
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey={chart.key("label")}
                axisLine={false}
                tickLine={false}
                tickMargin={8}
                stroke={chart.color("fg.muted")}
                fontSize={12}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                stroke={chart.color("fg.muted")}
                fontSize={12}
                tickFormatter={(value: number) => formatNumber(value, "en-NG", true)}
              />
              <Tooltip
                cursor={{ fill: chart.color("bg.muted"), opacity: 0.4 }}
                animationDuration={120}
                content={
                  <Chart.Tooltip
                    formatter={(value) => [formatNumber(Number(value)), "Count"]}
                  />
                }
              />
              <Bar dataKey={chart.key("count")} radius={[6, 6, 0, 0]} maxBarSize={44}>
                {chart.data.map((entry) => (
                  <Cell
                    key={entry.status}
                    fill={chart.color(STATUS_COLORS[entry.status] ?? "brand.solid")}
                  />
                ))}
              </Bar>
            </BarChart>
          </Chart.Root>

          <Flex gap="4" flexWrap="wrap" pt="1">
            {data.map((item) => (
              <HStack key={item.status} gap="2">
                <Box
                  boxSize="2.5"
                  rounded="full"
                  bg={STATUS_COLORS[item.status] ?? "brand.solid"}
                />
                <Text fontSize="xs" color="fg.muted">
                  {item.label}:
                </Text>
                <Text fontSize="xs" fontWeight="semibold">
                  {formatNumber(item.count)}
                </Text>
              </HStack>
            ))}
          </Flex>
        </Stack>
      )}
    </Box>
  )
}
