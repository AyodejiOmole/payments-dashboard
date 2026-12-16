"use client"

import { Badge } from "@chakra-ui/react"

const STATUS_STYLES: Record<string, { colorPalette: string; label: string }> = {
  completed: { colorPalette: "green", label: "Completed" },
  active: { colorPalette: "green", label: "Active" },
  verified: { colorPalette: "green", label: "Verified" },
  pending: { colorPalette: "yellow", label: "Pending" },
  pending_kyc: { colorPalette: "yellow", label: "Pending KYC" },
  failed: { colorPalette: "red", label: "Failed" },
  suspended: { colorPalette: "red", label: "Suspended" },
  rejected: { colorPalette: "red", label: "Rejected" },
  reversed: { colorPalette: "purple", label: "Reversed" },
  unverified: { colorPalette: "gray", label: "Unverified" },
}

export function StatusBadge({ status }: { status: string }) {
  const key = status.toLowerCase()
  const config = STATUS_STYLES[key] ?? {
    colorPalette: "gray",
    label: status.replaceAll("_", " "),
  }

  return (
    <Badge
      colorPalette={config.colorPalette}
      variant="subtle"
      size="sm"
      textTransform="capitalize"
    >
      {config.label}
    </Badge>
  )
}
