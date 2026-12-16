"use client"

import { Chart, useChart } from "@chakra-ui/charts"
import { Box, Flex, Heading, Skeleton, Stack, Text } from "@chakra-ui/react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { formatCompactMoney, formatMoney } from "@/lib/format"
import type { VolumePoint } from "./types"

interface VolumeChartProps {
  data?: VolumePoint[]
  currency?: string
  loading?: boolean
  error?: Error | null
  onRetry?: () => void
}

export function VolumeChart({
  data = [],
  currency = "NGN",
  loading,
  error,
  onRetry,
}: VolumeChartProps) {
  const chart = useChart({
    data,
    series: [{ name: "volume", label: "Payment Volume", color: "brand.solid" }],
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
      <Flex align="center" justify="space-between" mb="4">
        <Stack gap="0.5">
          <Heading size="sm">Payment Volume</Heading>
          <Text fontSize="xs" color="fg.muted">
            Gross settled transfer volume over the selected period
          </Text>
        </Stack>
      </Flex>

      {loading ? (
        <Skeleton h="280px" rounded="lg" />
      ) : error ? (
        <ErrorState
          title="Couldn't load volume chart"
          message={error.message}
          onRetry={onRetry}
        />
      ) : data.length === 0 ? (
        <EmptyState
          title="No volume data yet"
          description="Volume trends will appear once transactions are processed."
        />
      ) : (
        <Chart.Root maxH="280px" chart={chart}>
          <AreaChart data={chart.data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <Chart.Gradient
                id="volume-gradient"
                stops={[
                  { offset: "0%", color: "brand.solid", opacity: 0.35 },
                  { offset: "100%", color: "brand.solid", opacity: 0.02 },
                ]}
              />
            </defs>
            <CartesianGrid
              stroke={chart.color("border.muted")}
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey={chart.key("date")}
              axisLine={false}
              tickLine={false}
              tickMargin={8}
              stroke={chart.color("fg.muted")}
              fontSize={12}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tickMargin={8}
              width={64}
              stroke={chart.color("fg.muted")}
              fontSize={12}
              tickFormatter={(value: number) => formatCompactMoney(value, currency)}
            />
            <Tooltip
              cursor={{ stroke: chart.color("border.emphasized"), strokeDasharray: "3 3" }}
              animationDuration={120}
              content={
                <Chart.Tooltip
                  formatter={(value) => [
                    formatMoney(Number(value), currency),
                    "Volume",
                  ]}
                />
              }
            />
            {chart.series.map((item) => (
              <Area
                key={item.name}
                type="monotone"
                dataKey={chart.key(item.name)}
                stroke={chart.color(item.color)}
                strokeWidth={2}
                fill="url(#volume-gradient)"
                activeDot={{ r: 5, strokeWidth: 0 }}
              />
            ))}
          </AreaChart>
        </Chart.Root>
      )}
    </Box>
  )
}
