"use client"

import { Button, Flex, Icon, Stack, Text } from "@chakra-ui/react"
import { LuCircleAlert, LuRefreshCw } from "react-icons/lu"

interface ErrorStateProps {
  title?: string
  message?: string
  onRetry?: () => void
}

export function ErrorState({
  title = "Couldn't load data",
  message = "Check your connection or backend server and try again.",
  onRetry,
}: ErrorStateProps) {
  return (
    <Flex
      direction="column"
      align="center"
      justify="center"
      textAlign="center"
      py="10"
      px="4"
      gap="3"
    >
      <Flex
        boxSize="11"
        rounded="full"
        bg="red.subtle"
        color="red.fg"
        align="center"
        justify="center"
      >
        <Icon as={LuCircleAlert} boxSize="5" />
      </Flex>
      <Stack gap="1" maxW="md">
        <Text fontWeight="semibold" fontSize="sm">
          {title}
        </Text>
        <Text fontSize="xs" color="fg.muted">
          {message}
        </Text>
      </Stack>
      {onRetry && (
        <Button size="xs" variant="outline" onClick={onRetry} mt="1">
          <LuRefreshCw />
          Retry
        </Button>
      )}
    </Flex>
  )
}
