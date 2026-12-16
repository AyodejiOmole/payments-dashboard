import type { Metadata } from "next"
import "./globals.css"
import { AppProviders } from "@/providers/app-providers"

export const metadata: Metadata = {
  title: "PayDash — Social Payments Dashboard",
  description: "Admin and operations dashboard for social payments, transfers, and user accounts.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}
