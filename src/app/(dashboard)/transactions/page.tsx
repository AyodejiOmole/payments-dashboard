"use client"

import { Stack } from "@chakra-ui/react"
import { PageHeader } from "@/components/shared/page-header"
import { TransactionsTable } from "@/features/transactions/transactions-table"
import { TransferDialog } from "@/features/transactions/transfer-dialog"

export default function TransactionsPage() {
  return (
    <Stack gap="6">
      <PageHeader
        title="Transactions"
        description="Search, filter, inspect, and manage payment transfers."
        actions={<TransferDialog />}
      />
      <TransactionsTable />
    </Stack>
  )
}
