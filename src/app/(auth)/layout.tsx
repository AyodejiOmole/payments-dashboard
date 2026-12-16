"use client"

import { Box, Flex } from "@chakra-ui/react"
import { ColorModeButton } from "@/components/ui/color-mode"

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <Flex
      minH="100vh"
      bg="bg.subtle"
      align="center"
      justify="center"
      p="4"
      position="relative"
    >
      <Box position="absolute" top="4" right="4">
        <ColorModeButton />
      </Box>
      {children}
    </Flex>
  )
}
