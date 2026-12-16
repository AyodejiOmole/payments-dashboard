"use client"

import { useState } from "react"
import {
  Box,
  Button,
  CloseButton,
  DataList,
  Drawer,
  Flex,
  HStack,
  Portal,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react"
import { StatusBadge } from "@/components/shared/status-badge"
import { toaster } from "@/components/ui/toaster"
import { formatDateTime, formatMoney, maskAccount } from "@/lib/format"
import { useReverseTransaction } from "./hooks"
import type { Transaction } from "./types"

interface TransactionDetailDrawerProps {
  transaction: Transaction | null
  onClose: () => void
}

export function TransactionDetailDrawer({
  transaction,
  onClose,
}: TransactionDetailDrawerProps) {
  const [confirmReverse, setConfirmReverse] = useState(false)
  const { mutate: reverse, isPending } = useReverseTransaction()

  const handleClose = () => {
    setConfirmReverse(false)
    onClose()
  }

  const handleReverse = () => {
    if (!transaction) return
    reverse(transaction.id, {
      onSuccess: () => {
        toaster.create({
          title: "Transaction reversed",
          description: `Reference ${transaction.reference ?? transaction.id} has been refunded.`,
          type: "success",
        })
        handleClose()
      },
      onError: (err) => {
        toaster.create({
          title: "Reversal failed",
          description: err.message,
          type: "error",
        })
      },
    })
  }

  return (
    <Drawer.Root
      open={Boolean(transaction)}
      onOpenChange={(e) => {
        if (!e.open) handleClose()
      }}
      placement="end"
      size="sm"
    >
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content bg="bg.panel">
            <Drawer.Header borderBottomWidth="1px" borderColor="border.subtle">
              <Drawer.Title>Transaction Details</Drawer.Title>
              <Drawer.CloseTrigger asChild>
                <CloseButton size="sm" />
              </Drawer.CloseTrigger>
            </Drawer.Header>

            <Drawer.Body py="5">
              {transaction && (
                <Stack gap="5">
                  <Box
                    p="4"
                    rounded="lg"
                    bg="bg.subtle"
                    borderWidth="1px"
                    borderColor="border.subtle"
                  >
                    <Flex align="center" justify="space-between" mb="1">
                      <Text fontSize="xs" color="fg.muted">
                        Amount
                      </Text>
                      <StatusBadge status={transaction.status} />
                    </Flex>
                    <Text fontSize="2xl" fontWeight="bold" fontFamily="mono">
                      {formatMoney(transaction.amount, transaction.currency)}
                    </Text>
                    <Text fontSize="xs" color="fg.muted" fontFamily="mono" mt="1">
                      {transaction.reference ?? transaction.id}
                    </Text>
                  </Box>

                  <DataList.Root orientation="horizontal" divideY="1px">
                    <DataList.Item py="2.5">
                      <DataList.ItemLabel>Type</DataList.ItemLabel>
                      <DataList.ItemValue textTransform="uppercase">
                        {transaction.type ?? "p2p"}
                      </DataList.ItemValue>
                    </DataList.Item>
                    {transaction.senderName && (
                      <DataList.Item py="2.5">
                        <DataList.ItemLabel>Sender</DataList.ItemLabel>
                        <DataList.ItemValue>
                          {transaction.senderName}
                          {transaction.senderHandle ? ` (${transaction.senderHandle})` : ""}
                        </DataList.ItemValue>
                      </DataList.Item>
                    )}
                    {(transaction.recipientName || transaction.recipientHandle) && (
                      <DataList.Item py="2.5">
                        <DataList.ItemLabel>Recipient</DataList.ItemLabel>
                        <DataList.ItemValue>
                          {transaction.recipientName ?? transaction.recipientHandle}
                        </DataList.ItemValue>
                      </DataList.Item>
                    )}
                    {transaction.accountNumber && (
                      <DataList.Item py="2.5">
                        <DataList.ItemLabel>Account</DataList.ItemLabel>
                        <DataList.ItemValue fontFamily="mono">
                          {maskAccount(transaction.accountNumber)}
                        </DataList.ItemValue>
                      </DataList.Item>
                    )}
                    {transaction.note && (
                      <DataList.Item py="2.5">
                        <DataList.ItemLabel>Note</DataList.ItemLabel>
                        <DataList.ItemValue>{transaction.note}</DataList.ItemValue>
                      </DataList.Item>
                    )}
                    <DataList.Item py="2.5">
                      <DataList.ItemLabel>Created</DataList.ItemLabel>
                      <DataList.ItemValue>
                        {formatDateTime(transaction.createdAt)}
                      </DataList.ItemValue>
                    </DataList.Item>
                    <DataList.Item py="2.5">
                      <DataList.ItemLabel>Updated</DataList.ItemLabel>
                      <DataList.ItemValue>
                        {formatDateTime(transaction.updatedAt)}
                      </DataList.ItemValue>
                    </DataList.Item>
                  </DataList.Root>

                  {transaction.status === "completed" && (
                    <>
                      <Separator />
                      {confirmReverse ? (
                        <Box
                          p="3.5"
                          rounded="lg"
                          bg="red.subtle"
                          borderWidth="1px"
                          borderColor="red.muted"
                        >
                          <Text fontSize="xs" fontWeight="semibold" color="red.fg" mb="2">
                            Reverse {formatMoney(transaction.amount, transaction.currency)}?
                          </Text>
                          <Text fontSize="xs" color="fg.muted" mb="3">
                            This credits the sender back and marks the transaction as reversed.
                          </Text>
                          <HStack gap="2">
                            <Button
                              size="xs"
                              colorPalette="red"
                              loading={isPending}
                              onClick={handleReverse}
                            >
                              Confirm Reversal
                            </Button>
                            <Button
                              size="xs"
                              variant="ghost"
                              disabled={isPending}
                              onClick={() => setConfirmReverse(false)}
                            >
                              Cancel
                            </Button>
                          </HStack>
                        </Box>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          colorPalette="red"
                          onClick={() => setConfirmReverse(true)}
                        >
                          Reverse / Refund Transaction
                        </Button>
                      )}
                    </>
                  )}
                </Stack>
              )}
            </Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  )
}
