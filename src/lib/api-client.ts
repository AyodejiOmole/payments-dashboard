const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? process.env.NEXT_PUBLIC_API_URL ?? ""

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public details?: unknown,
  ) {
    super(message)
    this.name = "ApiError"
  }
}

export function getToken() {
  if (typeof document === "undefined") return null
  return document.cookie.match(/(?:^|; )token=([^;]+)/)?.[1] ?? null
}

export function setToken(token: string, maxAgeSeconds = 60 * 60 * 24) {
  if (typeof document === "undefined") return
  document.cookie = `token=${encodeURIComponent(token)}; Max-Age=${maxAgeSeconds}; Path=/; SameSite=Lax`
}

export function clearToken() {
  if (typeof document === "undefined") return
  document.cookie = "token=; Max-Age=0; Path=/; SameSite=Lax"
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken()
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  if (res.status === 401 && !path.includes("/auth/login")) {
    clearToken()
    if (typeof window !== "undefined" && !window.location.pathname.startsWith("/login")) {
      // Full page navigation clears in-memory state after a 401 outside React components
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.href = "/login"
    }
  }

  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new ApiError(res.status, body?.message ?? `Request failed (${res.status})`, body)
  }

  return res.status === 204 ? (undefined as T) : res.json()
}
