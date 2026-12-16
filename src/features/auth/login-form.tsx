"use client"

import { Button, Field, Input, Stack } from "@chakra-ui/react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { toaster } from "@/components/ui/toaster"
import { useLogin } from "./hooks"
import { loginSchema, type LoginInput } from "./schemas"

export function LoginForm() {
  const router = useRouter()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  })
  const { mutate, isPending } = useLogin()

  const onSubmit = (values: LoginInput) =>
    mutate(values, {
      onSuccess: () => {
        toaster.create({ title: "Signed in", type: "success" })
        router.replace("/")
      },
      onError: (err) => {
        toaster.create({
          title: "Sign in failed",
          description: err.message,
          type: "error",
        })
      },
    })

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Stack gap="4">
        <Field.Root invalid={!!errors.email}>
          <Field.Label>Email</Field.Label>
          <Input
            type="email"
            placeholder="admin@paydash.app"
            autoComplete="email"
            {...register("email")}
          />
          <Field.ErrorText>{errors.email?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.password}>
          <Field.Label>Password</Field.Label>
          <Input
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            {...register("password")}
          />
          <Field.ErrorText>{errors.password?.message}</Field.ErrorText>
        </Field.Root>

        <Button
          type="submit"
          loading={isPending}
          colorPalette="brand"
          w="full"
          mt="1"
        >
          Sign In
        </Button>
      </Stack>
    </form>
  )
}
