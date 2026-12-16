"use client"

import { Avatar, Badge, HStack, Stack, Text } from "@chakra-ui/react"
import { createColumnHelper, type ColumnDef } from "@tanstack/react-table"
import type { DataTableFeatures } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatDate, formatMoney } from "@/lib/format"
import type { User } from "./types"

const columnHelper = createColumnHelper<DataTableFeatures, User>()

export const userColumns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: "User",
    enableSorting: true,
    cell: ({ row }) => {
      const user = row.original
      return (
        <HStack gap="3">
          <Avatar.Root size="xs" colorPalette="brand">
            <Avatar.Fallback name={user.name} />
          </Avatar.Root>
          <Stack gap="0">
            <Text fontSize="sm" fontWeight="medium">
              {user.name}
            </Text>
            <Text fontSize="xs" color="fg.muted">
              {user.handle ? `${user.handle} • ` : ""}
              {user.email}
            </Text>
          </Stack>
        </HStack>
      )
    },
  }),
  columnHelper.accessor("role", {
    header: "Role",
    enableSorting: false,
    cell: (info) => (
      <Badge variant="outline" size="sm" textTransform="capitalize">
        {info.getValue()}
      </Badge>
    ),
  }),
  columnHelper.accessor("kycStatus", {
    header: "KYC",
    enableSorting: false,
    cell: (info) => <StatusBadge status={info.getValue()} />,
  }),
  columnHelper.accessor("status", {
    header: "Status",
    enableSorting: true,
    cell: (info) => <StatusBadge status={info.getValue()} />,
  }),
  columnHelper.accessor("walletBalance", {
    header: "Wallet Balance",
    enableSorting: true,
    cell: ({ row }) => (
      <Text fontSize="sm" fontWeight="semibold" fontFamily="mono">
        {formatMoney(row.original.walletBalance, row.original.currency)}
      </Text>
    ),
  }),
  columnHelper.accessor("createdAt", {
    header: "Joined",
    enableSorting: true,
    cell: (info) => (
      <Text fontSize="xs" color="fg.muted" whiteSpace="nowrap">
        {formatDate(info.getValue())}
      </Text>
    ),
  }),
]) as ColumnDef<DataTableFeatures, User, unknown>[]
