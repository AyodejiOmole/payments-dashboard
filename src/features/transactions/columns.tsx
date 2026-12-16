"use client"

import { Badge, Stack, Text } from "@chakra-ui/react"
import { createColumnHelper, type ColumnDef } from "@tanstack/react-table"
import type { DataTableFeatures } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatDateTime, formatMoney, maskAccount } from "@/lib/format"
import type { Transaction } from "./types"

const columnHelper = createColumnHelper<DataTableFeatures, Transaction>()

export const transactionColumns = columnHelper.columns([
  columnHelper.accessor((row) => row.reference ?? row.id, {
    id: "reference",
    header: "Reference",
    enableSorting: false,
    cell: (info) => (
      <Text fontSize="xs" fontFamily="mono" fontWeight="medium" color="fg">
        {info.getValue()}
      </Text>
    ),
  }),
  columnHelper.accessor((row) => row.recipientName ?? row.recipientHandle ?? "—", {
    id: "counterparty",
    header: "Counterparty",
    enableSorting: false,
    cell: ({ row }) => {
      const tx = row.original
      return (
        <Stack gap="0.5">
          <Text fontSize="sm" fontWeight="medium">
            {tx.recipientName ?? tx.recipientHandle ?? "Unknown"}
          </Text>
          <Text fontSize="xs" color="fg.muted">
            {tx.senderName ? `From ${tx.senderName}` : ""}
            {tx.senderName && tx.accountNumber ? " • " : ""}
            {tx.accountNumber ? maskAccount(tx.accountNumber) : ""}
          </Text>
        </Stack>
      )
    },
  }),
  columnHelper.accessor("type", {
    header: "Type",
    enableSorting: false,
    cell: (info) => (
      <Badge variant="outline" size="sm" textTransform="uppercase">
        {info.getValue() ?? "p2p"}
      </Badge>
    ),
  }),
  columnHelper.accessor("status", {
    header: "Status",
    enableSorting: true,
    cell: (info) => <StatusBadge status={info.getValue()} />,
  }),
  columnHelper.accessor("amount", {
    header: "Amount",
    enableSorting: true,
    cell: ({ row }) => (
      <Text fontSize="sm" fontWeight="semibold" fontFamily="mono">
        {formatMoney(row.original.amount, row.original.currency)}
      </Text>
    ),
  }),
  columnHelper.accessor("createdAt", {
    header: "Date",
    enableSorting: true,
    cell: (info) => (
      <Text fontSize="xs" color="fg.muted" whiteSpace="nowrap">
        {formatDateTime(info.getValue())}
      </Text>
    ),
  }),
]) as ColumnDef<DataTableFeatures, Transaction, unknown>[]
