"use client"

import { useEffect, useState } from "react"
import { Stack } from "@chakra-ui/react"
import type { PaginationState, SortingState } from "@tanstack/react-table"
import { DataTable } from "@/components/shared/data-table"
import { userColumns } from "./columns"
import { useUsers } from "./hooks"
import { UserDetailDrawer } from "./user-detail-drawer"
import { UserFiltersBar, type UserFilterValues } from "./user-filters"
import type { User } from "./types"

const INITIAL_FILTERS: UserFilterValues = {
  search: "",
  status: "",
  kycStatus: "",
  role: "",
}

export function UsersTable() {
  const [filters, setFilters] = useState<UserFilterValues>(INITIAL_FILTERS)
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  })
  const [sorting, setSorting] = useState<SortingState>([
    { id: "createdAt", desc: true },
  ])
  const [selected, setSelected] = useState<User | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(filters.search), 300)
    return () => clearTimeout(timer)
  }, [filters.search])

  const activeSort = sorting[0]
  const { data, isLoading, isFetching, error, refetch } = useUsers({
    page: pagination.pageIndex + 1,
    pageSize: pagination.pageSize,
    search: debouncedSearch,
    status: filters.status,
    kycStatus: filters.kycStatus,
    role: filters.role,
    sortBy: activeSort?.id,
    sortDir: activeSort ? (activeSort.desc ? "desc" : "asc") : undefined,
  })

  const handleFiltersChange = (next: UserFilterValues) => {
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
      <UserFiltersBar
        value={filters}
        onChange={handleFiltersChange}
        onReset={handleReset}
      />

      <DataTable
        columns={userColumns}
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
        onRowClick={(u) => setSelected(u)}
        emptyTitle="No users found"
        emptyDescription="No accounts match your current search or filters."
      />

      <UserDetailDrawer user={selected} onClose={() => setSelected(null)} />
    </Stack>
  )
}
