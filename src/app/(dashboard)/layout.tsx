"use client"

import { Box, Flex } from "@chakra-ui/react"
import { useEffect } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { Topbar } from "@/components/layout/topbar"
import { useSidebarStore } from "@/store/sidebar-store"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => { useSidebarStore.persist.rehydrate() }, [])

  return (
    <Flex minH="100vh" bg="bg.subtle">
      <Sidebar />
      <Flex direction="column" flex="1" minW="0">
        <Topbar />
        <Box as="main" p={{ base: "4", md: "6" }}>{children}</Box>
      </Flex>
    </Flex>
  )
}