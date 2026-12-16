"use client"

import { Badge, Flex, HStack, IconButton, Spacer, Text } from "@chakra-ui/react"
import { usePathname } from "next/navigation"
import { LuMenu } from "react-icons/lu"
import { ColorModeButton } from "@/components/ui/color-mode"
import { useSidebarStore } from "@/store/sidebar-store"

const ROUTE_TITLES: Record<string, string> = {
  "/": "Overview",
  "/transactions": "Transactions",
  "/users": "Users",
}

export function Topbar() {
  const setMobileOpen = useSidebarStore((s) => s.setMobileOpen)
  const pathname = usePathname()
  const title =
    ROUTE_TITLES[pathname] ??
    Object.entries(ROUTE_TITLES).find(
      ([route]) => route !== "/" && pathname.startsWith(route),
    )?.[1] ??
    "Dashboard"

  return (
    <Flex
      as="header"
      h="14"
      align="center"
      gap="3"
      px={{ base: "4", md: "6" }}
      borderBottomWidth="1px"
      borderColor="border"
      bg="bg.panel"
      position="sticky"
      top="0"
      zIndex="sticky"
    >
      <IconButton
        aria-label="Open menu"
        variant="ghost"
        size="sm"
        display={{ base: "inline-flex", md: "none" }}
        onClick={() => setMobileOpen(true)}
      >
        <LuMenu />
      </IconButton>

      <Text fontSize="sm" fontWeight="semibold" color="fg">
        {title}
      </Text>

      <Spacer />

      <HStack gap="2">
        <Badge colorPalette="brand" variant="subtle" size="sm">
          Admin
        </Badge>
        <ColorModeButton />
      </HStack>
    </Flex>
  )
}
