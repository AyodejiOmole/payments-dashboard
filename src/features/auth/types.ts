export interface AuthUser {
  id: string
  name: string
  email: string
  role: "user" | "merchant" | "admin"
}

export interface LoginResponse {
  token?: string
  accessToken?: string
  user: AuthUser
}
