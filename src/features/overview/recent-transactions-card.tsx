"use client"

import {
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  Skeleton,
  Stack,
  Text,
} from "@chakra-ui/react"
import Link from "next/link"
import { LuArrowRight } from "react-icons/lu"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { useTransactions } from "@/features/transactions/hooks"
import { formatDateTime, formatMoney } from "@/lib/format"

export function RecentTransactionsCard() {
  const { data, isLoading, error, refetch } = useTransactions({
    page: 1,
    pageSize: 5,
  })

  const transactions = data?.data ?? []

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
          <Heading size="sm">Recent Transactions</Heading>
          <Text fontSize="xs" color="fg.muted">
            Latest social transfers and wallet activity
          </Text>
        </Stack>
        <Button asChild size="xs" variant="ghost" colorPalette="brand">
          <Link href="/transactions">
            View all
            <LuArrowRight />
          </Link>
        </Button>
      </Flex>

      {isLoading ? (
        <Stack gap="3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Flex key={i} justify="space-between" align="center" py="2">
              <Stack gap="1.5">
                <Skeleton h="4" w="40" />
                <Skeleton h="3" w="28" />
              </Stack>
              <Skeleton h="4" w="20" />
            </Flex>
          ))}
        </Stack>
      ) : error ? (
        <ErrorState
          title="Couldn't load recent transactions"
          message={error.message}
          onRetry={() => refetch()}
        />
      ) : transactions.length === 0 ? (
        <EmptyState
          title="No transactions yet"
          description="Recent transfers will appear here in real time."
        />
      ) : (
        <Stack gap="0" divideY="1px" divideColor="border.subtle">
          {transactions.map((tx) => (
            <Flex
              key={tx.id}
              py="3"
              align="center"
              justify="space-between"
              gap="4"
            >
              <Stack gap="0.5" minW="0">
                <Text fontSize="sm" fontWeight="medium" truncate>
                  {tx.recipientName ?? tx.recipientHandle ?? tx.reference ?? tx.id}
                </Text>
                <Text fontSize="xs" color="fg.muted" truncate>
                  {tx.senderName ? `From ${tx.senderName} • ` : ""}
                  {formatDateTime(tx.createdAt)}
                </Text>
              </Stack>

              <HStack gap="3" flexShrink={0}>
                <StatusBadge status={tx.status} />
                <Text fontSize="sm" fontWeight="semibold" fontFamily="mono">
                  {formatMoney(tx.amount, tx.currency)}
                </Text>
              </HStack>
            </Flex>
          ))}
        </Stack>
      )}
    </Box>
  )
}
