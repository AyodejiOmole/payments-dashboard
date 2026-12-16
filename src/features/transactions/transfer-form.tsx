"use client"

import { Button, Field, Input, Stack, Textarea } from "@chakra-ui/react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toaster } from "@/components/ui/toaster"
import { useCreateTransfer } from "./hooks"
import { transferSchema, type TransferInput } from "./schemas"

interface TransferFormProps {
  onSuccess?: () => void
}

export function TransferForm({ onSuccess }: TransferFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(transferSchema),
  })
  const { mutate, isPending } = useCreateTransfer()

  const onSubmit = (values: TransferInput) =>
    mutate(
      { ...values, amount: Math.round(values.amount * 100) }, // convert to minor units
      {
        onSuccess: () => {
          toaster.create({
            title: "Transfer initiated",
            description: `Sent to ${values.recipient}`,
            type: "success",
          })
          reset()
          onSuccess?.()
        },
        onError: (e) =>
          toaster.create({
            title: "Transfer failed",
            description: e.message,
            type: "error",
          }),
      },
    )

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Stack gap="4">
        <Field.Root invalid={!!errors.recipient}>
          <Field.Label>Recipient (@handle, email, or account)</Field.Label>
          <Input placeholder="@ada.okonkwo" {...register("recipient")} />
          <Field.ErrorText>{errors.recipient?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.amount}>
          <Field.Label>Amount (NGN)</Field.Label>
          <Input
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            {...register("amount")}
          />
          <Field.ErrorText>{errors.amount?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.note}>
          <Field.Label>Note (optional)</Field.Label>
          <Textarea
            rows={2}
            placeholder="Dinner split, invoice #104..."
            {...register("note")}
          />
          <Field.ErrorText>{errors.note?.message}</Field.ErrorText>
        </Field.Root>

        <Button type="submit" loading={isPending} colorPalette="brand" w="full">
          Send Transfer
        </Button>
      </Stack>
    </form>
  )
}
