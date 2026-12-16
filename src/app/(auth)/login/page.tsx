"use client"

import { Box, Flex, Heading, Icon, Stack, Text } from "@chakra-ui/react"
import { LuWallet } from "react-icons/lu"
import { LoginForm } from "@/features/auth/login-form"

export default function LoginPage() {
  return (
    <Box
      w="full"
      maxW="sm"
      p="6"
      bg="bg.panel"
      borderWidth="1px"
      borderColor="border"
      rounded="xl"
      shadow="sm"
    >
      <Stack gap="6">
        <Stack gap="2" align="center" textAlign="center">
          <Flex
            boxSize="10"
            rounded="lg"
            bg="brand.solid"
            color="brand.contrast"
            align="center"
            justify="center"
          >
            <Icon as={LuWallet} boxSize="5" />
          </Flex>
          <Heading size="lg">Sign in to PayDash</Heading>
          <Text fontSize="sm" color="fg.muted">
            Enter your credentials to access the payments dashboard.
          </Text>
        </Stack>

        <LoginForm />
      </Stack>
    </Box>
  )
}
