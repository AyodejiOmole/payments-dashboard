"use client"

import {
  Box,
  Flex,
  HStack,
  Icon,
  IconButton,
  NativeSelect,
  Skeleton,
  Table,
  Text,
} from "@chakra-ui/react"
import {
  rowPaginationFeature,
  rowSortingFeature,
  tableFeatures,
  useTable,
  type ColumnDef,
  type OnChangeFn,
  type PaginationState,
  type RowData,
  type SortingState,
} from "@tanstack/react-table"
import {
  LuArrowDown,
  LuArrowUp,
  LuArrowUpDown,
  LuChevronLeft,
  LuChevronRight,
} from "react-icons/lu"
import { EmptyState } from "./empty-state"
import { ErrorState } from "./error-state"

/**
 * Shared TanStack Table v9 feature set.
 * Column definitions in feature folders type their helper against `typeof dataTableFeatures`.
 */
export const dataTableFeatures = tableFeatures({
  rowPaginationFeature,
  rowSortingFeature,
})

export type DataTableFeatures = typeof dataTableFeatures

const EMPTY_ROWS: never[] = []
const PAGE_SIZES = [10, 20, 50]

export interface DataTableProps<TData extends RowData> {
  columns: ColumnDef<DataTableFeatures, TData, unknown>[]
  data: TData[] | undefined
  rowCount?: number
  pagination: PaginationState
  onPaginationChange: OnChangeFn<PaginationState>
  sorting?: SortingState
  onSortingChange?: OnChangeFn<SortingState>
  isLoading?: boolean
  isFetching?: boolean
  error?: Error | null
  onRetry?: () => void
  onRowClick?: (row: TData) => void
  emptyTitle?: string
  emptyDescription?: string
}

export function DataTable<TData extends RowData>({
  columns,
  data,
  rowCount = 0,
  pagination,
  onPaginationChange,
  sorting = [],
  onSortingChange,
  isLoading,
  isFetching,
  error,
  onRetry,
  onRowClick,
  emptyTitle = "No records found",
  emptyDescription = "Try adjusting your search or filter criteria.",
}: DataTableProps<TData>) {
  const table = useTable({
    features: dataTableFeatures,
    columns,
    data: data ?? (EMPTY_ROWS as TData[]),
    rowCount,
    manualPagination: true,
    manualSorting: true,
    state: {
      pagination,
      sorting,
    },
    onPaginationChange,
    onSortingChange,
  })

  const pageCount = Math.max(table.getPageCount(), 1)
  const rows = table.getRowModel().rows
  const colCount = columns.length

  if (error) {
    return (
      <Box
        bg="bg.panel"
        borderWidth="1px"
        borderColor="border"
        rounded="xl"
        overflow="hidden"
      >
        <ErrorState message={error.message} onRetry={onRetry} />
      </Box>
    )
  }

  return (
    <Box
      bg="bg.panel"
      borderWidth="1px"
      borderColor="border"
      rounded="xl"
      overflow="hidden"
      shadow="xs"
    >
      <Table.ScrollArea>
        <Table.Root
          size="sm"
          interactive={Boolean(onRowClick)}
          opacity={isFetching && !isLoading ? 0.65 : 1}
          transition="opacity 0.15s"
        >
          <Table.Header>
            {table.getHeaderGroups().map((headerGroup) => (
              <Table.Row key={headerGroup.id} bg="bg.subtle">
                {headerGroup.headers.map((header) => {
                  const canSort = header.column.getCanSort() && Boolean(onSortingChange)
                  const sorted = header.column.getIsSorted()

                  return (
                    <Table.ColumnHeader
                      key={header.id}
                      color="fg.muted"
                      fontSize="xs"
                      textTransform="uppercase"
                      letterSpacing="wider"
                      fontWeight="semibold"
                      py="3"
                      cursor={canSort ? "pointer" : "default"}
                      userSelect="none"
                      onClick={canSort ? header.column.getToggleSortingHandler() : undefined}
                    >
                      {header.isPlaceholder ? null : (
                        <HStack gap="1.5" display="inline-flex">
                          <table.FlexRender header={header} />
                          {canSort && (
                            <Icon
                              as={
                                sorted === "asc"
                                  ? LuArrowUp
                                  : sorted === "desc"
                                    ? LuArrowDown
                                    : LuArrowUpDown
                              }
                              boxSize="3.5"
                              color={sorted ? "brand.fg" : "fg.subtle"}
                            />
                          )}
                        </HStack>
                      )}
                    </Table.ColumnHeader>
                  )
                })}
              </Table.Row>
            ))}
          </Table.Header>

          <Table.Body>
            {isLoading ? (
              Array.from({ length: Math.min(pagination.pageSize, 6) }).map((_, rowIdx) => (
                <Table.Row key={`skeleton-${rowIdx}`}>
                  {Array.from({ length: colCount }).map((__, colIdx) => (
                    <Table.Cell key={`skeleton-${rowIdx}-${colIdx}`} py="3.5">
                      <Skeleton h="4" w={colIdx === 0 ? "28" : "20"} />
                    </Table.Cell>
                  ))}
                </Table.Row>
              ))
            ) : rows.length === 0 ? (
              <Table.Row>
                <Table.Cell colSpan={colCount} p="0">
                  <EmptyState title={emptyTitle} description={emptyDescription} />
                </Table.Cell>
              </Table.Row>
            ) : (
              rows.map((row) => (
                <Table.Row
                  key={row.id}
                  cursor={onRowClick ? "pointer" : "default"}
                  onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                >
                  {row.getAllCells().map((cell) => (
                    <Table.Cell key={cell.id} py="3.5">
                      <table.FlexRender cell={cell} />
                    </Table.Cell>
                  ))}
                </Table.Row>
              ))
            )}
          </Table.Body>
        </Table.Root>
      </Table.ScrollArea>

      {/* Pagination Footer */}
      <Flex
        px="4"
        py="3"
        borderTopWidth="1px"
        borderColor="border.subtle"
        align="center"
        justify="space-between"
        gap="3"
        flexWrap="wrap"
      >
        <Text fontSize="xs" color="fg.muted">
          {rowCount > 0
            ? `Showing ${pagination.pageIndex * pagination.pageSize + 1}–${Math.min(
                (pagination.pageIndex + 1) * pagination.pageSize,
                rowCount,
              )} of ${rowCount}`
            : "0 results"}
        </Text>

        <HStack gap="3">
          <HStack gap="2">
            <Text fontSize="xs" color="fg.muted" display={{ base: "none", sm: "block" }}>
              Rows
            </Text>
            <NativeSelect.Root size="xs" w="70px">
              <NativeSelect.Field
                aria-label="Rows per page"
                value={String(pagination.pageSize)}
                onChange={(e) => {
                  table.setPageSize(Number(e.target.value))
                  table.setPageIndex(0)
                }}
              >
                {PAGE_SIZES.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </HStack>

          <Text fontSize="xs" color="fg.muted">
            Page {pagination.pageIndex + 1} of {pageCount}
          </Text>

          <HStack gap="1">
            <IconButton
              aria-label="Previous page"
              size="xs"
              variant="outline"
              disabled={!table.getCanPreviousPage()}
              onClick={() => table.previousPage()}
            >
              <LuChevronLeft />
            </IconButton>
            <IconButton
              aria-label="Next page"
              size="xs"
              variant="outline"
              disabled={!table.getCanNextPage()}
              onClick={() => table.nextPage()}
            >
              <LuChevronRight />
            </IconButton>
          </HStack>
        </HStack>
      </Flex>
    </Box>
  )
}
