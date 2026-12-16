import { api } from "@/lib/api-client"
import type { LoginInput } from "./schemas"
import type { AuthUser, LoginResponse } from "./types"

export const login = (body: LoginInput) => {
  return api<LoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(body),
  })
}

export const getMe = () => {
  return api<AuthUser>("/auth/me")
}
