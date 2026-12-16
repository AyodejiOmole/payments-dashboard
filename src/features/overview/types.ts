export type OverviewRange = "7d" | "30d" | "90d"

export interface OverviewMetrics {
  totalVolume: number // minor units
  volumeChange: number // % delta vs prior period
  transactionCount: number
  transactionCountChange: number
  activeUsers: number
  activeUsersChange: number
  successRate: number // 0..1
  successRateChange: number
  currency: string
}

export interface VolumePoint {
  date: string
  volume: number // minor units
  count: number
}

export interface StatusBreakdownItem {
  status: "completed" | "pending" | "failed" | "reversed"
  label: string
  count: number
  volume: number // minor units
}

export interface OverviewResponse {
  metrics: OverviewMetrics
  volumeSeries: VolumePoint[]
  statusBreakdown: StatusBreakdownItem[]
}
