import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { getOverview } from "./api"
import type { OverviewRange } from "./types"

export const overviewKeys = {
  all: ["overview"] as const,
  range: (range: OverviewRange) => [...overviewKeys.all, range] as const,
}

export const useOverview = (range: OverviewRange) =>
  useQuery({
    queryKey: overviewKeys.range(range),
    queryFn: () => getOverview(range),
    placeholderData: keepPreviousData,
  })
