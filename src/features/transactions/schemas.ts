import { z } from "zod"

export const transferSchema = z.object({
  recipient: z.string().min(1, "Recipient is required"),
  amount: z.coerce.number({ message: "Enter a valid amount" }).positive("Amount must be greater than 0"),
  note: z.string().max(100, "Max 100 characters").optional(),
})

export type TransferInput = z.infer<typeof transferSchema>