"use client"

import { useEffect, useState } from "react"
import { Stack } from "@chakra-ui/react"
import type { PaginationState, SortingState } from "@tanstack/react-table"
import { DataTable } from "@/components/shared/data-table"
import { transactionColumns } from "./columns"
import { useTransactions } from "./hooks"
import { TransactionDetailDrawer } from "./transaction-detail-drawer"
import {
  TransactionFiltersBar,
  type TransactionFilterValues,
} from "./transaction-filters"
import type { Transaction } from "./types"

const INITIAL_FILTERS: TransactionFilterValues = {
  search: "",
  status: "",
  type: "",
  from: "",
  to: "",
}

export function TransactionsTable() {
  const [filters, setFilters] = useState<TransactionFilterValues>(INITIAL_FILTERS)
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  })
  const [sorting, setSorting] = useState<SortingState>([
    { id: "createdAt", desc: true },
  ])
  const [selected, setSelected] = useState<Transaction | null>(null)

  // Debounce search input to avoid firing a request on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(filters.search), 300)
    return () => clearTimeout(timer)
  }, [filters.search])

  const activeSort = sorting[0]
  const { data, isLoading, isFetching, error, refetch } = useTransactions({
    page: pagination.pageIndex + 1,
    pageSize: pagination.pageSize,
    search: debouncedSearch,
    status: filters.status,
    type: filters.type,
    from: filters.from,
    to: filters.to,
    sortBy: activeSort?.id,
    sortDir: activeSort ? (activeSort.desc ? "desc" : "asc") : undefined,
  })

  const handleFiltersChange = (next: TransactionFilterValues) => {
    setFilters(next)
    setPagination((prev) => ({ ...prev, pageIndex: 0 }))
  }

  const handleReset = () => {
    setFilters(INITIAL_FILTERS)
    setDebouncedSearch("")
    setPagination((prev) => ({ ...prev, pageIndex: 0 }))
  }

  return (
    <Stack gap="4">
      <TransactionFiltersBar
        value={filters}
        onChange={handleFiltersChange}
        onReset={handleReset}
      />

      <DataTable
        columns={transactionColumns}
        data={data?.data}
        rowCount={data?.total ?? 0}
        pagination={pagination}
        onPaginationChange={setPagination}
        sorting={sorting}
        onSortingChange={(updater) => {
          setSorting(updater)
          setPagination((prev) => ({ ...prev, pageIndex: 0 }))
        }}
        isLoading={isLoading}
        isFetching={isFetching}
        error={error}
        onRetry={() => refetch()}
        onRowClick={(tx) => setSelected(tx)}
        emptyTitle="No transactions found"
        emptyDescription="No transfers match your current filters."
      />

      <TransactionDetailDrawer
        transaction={selected}
        onClose={() => setSelected(null)}
      />
    </Stack>
  )
}
