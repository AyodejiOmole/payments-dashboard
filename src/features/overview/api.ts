import { api } from "@/lib/api-client"
import type { OverviewRange, OverviewResponse } from "./types"

export const getOverview = (range: OverviewRange) => {
  const qs = new URLSearchParams({ range })
  return api<OverviewResponse>(`/dashboard/overview?${qs.toString()}`)
}
