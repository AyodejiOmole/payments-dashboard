import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getToken, setToken } from "@/lib/api-client"
import { getMe, login } from "./api"
import type { LoginInput } from "./schemas"

export const authKeys = {
  me: ["auth", "me"] as const,
}

export const useCurrentUser = () =>
  useQuery({
    queryKey: authKeys.me,
    queryFn: getMe,
    enabled: Boolean(getToken()),
  })

export const useLogin = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: LoginInput) => login(body),
    onSuccess: (res) => {
      const token = res.accessToken ?? res.token
      if (token) setToken(token)
      if (res.user) queryClient.setQueryData(authKeys.me, res.user)
    },
  })
}
