"use client"

import { useState } from "react"
import { Button, CloseButton, Dialog, Portal } from "@chakra-ui/react"
import { LuSend } from "react-icons/lu"
import { TransferForm } from "./transfer-form"

export function TransferDialog() {
  const [open, setOpen] = useState(false)

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(e) => setOpen(e.open)}
      placement="center"
    >
      <Dialog.Trigger asChild>
        <Button size="sm" colorPalette="brand">
          <LuSend />
          New Transfer
        </Button>
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content bg="bg.panel">
            <Dialog.Header>
              <Dialog.Title>New Transfer</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body pb="6">
              <TransferForm onSuccess={() => setOpen(false)} />
            </Dialog.Body>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}
