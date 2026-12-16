"use client"

import { useState } from "react"
import {
  Avatar,
  Box,
  Button,
  CloseButton,
  DataList,
  Drawer,
  HStack,
  Portal,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react"
import { StatusBadge } from "@/components/shared/status-badge"
import { toaster } from "@/components/ui/toaster"
import { formatDate, formatDateTime, formatMoney, formatNumber } from "@/lib/format"
import { useUpdateUserStatus } from "./hooks"
import type { User } from "./types"

interface UserDetailDrawerProps {
  user: User | null
  onClose: () => void
}

export function UserDetailDrawer({ user, onClose }: UserDetailDrawerProps) {
  const [confirmAction, setConfirmAction] = useState(false)
  const { mutate: updateStatus, isPending } = useUpdateUserStatus()

  const handleClose = () => {
    setConfirmAction(false)
    onClose()
  }

  const isSuspended = user?.status === "suspended"
  const nextStatus = isSuspended ? "active" : "suspended"

  const handleToggleStatus = () => {
    if (!user) return
    updateStatus(
      { id: user.id, status: nextStatus },
      {
        onSuccess: () => {
          toaster.create({
            title: isSuspended ? "User reactivated" : "User suspended",
            description: `${user.name}'s account is now ${nextStatus}.`,
            type: "success",
          })
          handleClose()
        },
        onError: (err) => {
          toaster.create({
            title: "Action failed",
            description: err.message,
            type: "error",
          })
        },
      },
    )
  }

  return (
    <Drawer.Root
      open={Boolean(user)}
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
              <Drawer.Title>User Account</Drawer.Title>
              <Drawer.CloseTrigger asChild>
                <CloseButton size="sm" />
              </Drawer.CloseTrigger>
            </Drawer.Header>

            <Drawer.Body py="5">
              {user && (
                <Stack gap="5">
                  <HStack gap="3.5">
                    <Avatar.Root size="md" colorPalette="brand">
                      <Avatar.Fallback name={user.name} />
                    </Avatar.Root>
                    <Stack gap="0.5" minW="0">
                      <Text fontWeight="semibold" truncate>
                        {user.name}
                      </Text>
                      <Text fontSize="xs" color="fg.muted" truncate>
                        {user.email}
                      </Text>
                    </Stack>
                  </HStack>

                  <Box
                    p="4"
                    rounded="lg"
                    bg="bg.subtle"
                    borderWidth="1px"
                    borderColor="border.subtle"
                  >
                    <Text fontSize="xs" color="fg.muted" mb="1">
                      Wallet Balance
                    </Text>
                    <Text fontSize="2xl" fontWeight="bold" fontFamily="mono">
                      {formatMoney(user.walletBalance, user.currency)}
                    </Text>
                  </Box>

                  <DataList.Root orientation="horizontal" divideY="1px">
                    {user.handle && (
                      <DataList.Item py="2.5">
                        <DataList.ItemLabel>Handle</DataList.ItemLabel>
                        <DataList.ItemValue fontFamily="mono">
                          {user.handle}
                        </DataList.ItemValue>
                      </DataList.Item>
                    )}
                    <DataList.Item py="2.5">
                      <DataList.ItemLabel>Role</DataList.ItemLabel>
                      <DataList.ItemValue textTransform="capitalize">
                        {user.role}
                      </DataList.ItemValue>
                    </DataList.Item>
                    <DataList.Item py="2.5">
                      <DataList.ItemLabel>Account Status</DataList.ItemLabel>
                      <DataList.ItemValue>
                        <StatusBadge status={user.status} />
                      </DataList.ItemValue>
                    </DataList.Item>
                    <DataList.Item py="2.5">
                      <DataList.ItemLabel>KYC Status</DataList.ItemLabel>
                      <DataList.ItemValue>
                        <StatusBadge status={user.kycStatus} />
                      </DataList.ItemValue>
                    </DataList.Item>
                    {user.transactionCount !== undefined && (
                      <DataList.Item py="2.5">
                        <DataList.ItemLabel>Transactions</DataList.ItemLabel>
                        <DataList.ItemValue>
                          {formatNumber(user.transactionCount)}
                        </DataList.ItemValue>
                      </DataList.Item>
                    )}
                    <DataList.Item py="2.5">
                      <DataList.ItemLabel>Joined</DataList.ItemLabel>
                      <DataList.ItemValue>
                        {formatDate(user.createdAt)}
                      </DataList.ItemValue>
                    </DataList.Item>
                    {user.lastActiveAt && (
                      <DataList.Item py="2.5">
                        <DataList.ItemLabel>Last Active</DataList.ItemLabel>
                        <DataList.ItemValue>
                          {formatDateTime(user.lastActiveAt)}
                        </DataList.ItemValue>
                      </DataList.Item>
                    )}
                  </DataList.Root>

                  <Separator />

                  {confirmAction ? (
                    <Box
                      p="3.5"
                      rounded="lg"
                      bg={isSuspended ? "green.subtle" : "red.subtle"}
                      borderWidth="1px"
                      borderColor={isSuspended ? "green.muted" : "red.muted"}
                    >
                      <Text
                        fontSize="xs"
                        fontWeight="semibold"
                        color={isSuspended ? "green.fg" : "red.fg"}
                        mb="2"
                      >
                        {isSuspended
                          ? `Reactivate ${user.name}?`
                          : `Suspend ${user.name}?`}
                      </Text>
                      <Text fontSize="xs" color="fg.muted" mb="3">
                        {isSuspended
                          ? "The user will be able to send and receive payments again."
                          : "Outgoing transfers and wallet withdrawals will be blocked immediately."}
                      </Text>
                      <HStack gap="2">
                        <Button
                          size="xs"
                          colorPalette={isSuspended ? "green" : "red"}
                          loading={isPending}
                          onClick={handleToggleStatus}
                        >
                          Confirm
                        </Button>
                        <Button
                          size="xs"
                          variant="ghost"
                          disabled={isPending}
                          onClick={() => setConfirmAction(false)}
                        >
                          Cancel
                        </Button>
                      </HStack>
                    </Box>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      colorPalette={isSuspended ? "green" : "red"}
                      onClick={() => setConfirmAction(true)}
                    >
                      {isSuspended ? "Reactivate Account" : "Suspend Account"}
                    </Button>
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
