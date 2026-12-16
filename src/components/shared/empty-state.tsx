"use client"

import type { ElementType } from "react"
import { Box, Flex, Icon, Stack, Text } from "@chakra-ui/react"
import { LuInbox } from "react-icons/lu"

interface EmptyStateProps {
  title: string
  description?: string
  icon?: ElementType
  action?: React.ReactNode
}

export function EmptyState({
  title,
  description,
  icon = LuInbox,
  action,
}: EmptyStateProps) {
  return (
    <Flex
      direction="column"
      align="center"
      justify="center"
      textAlign="center"
      py="12"
      px="4"
      gap="3"
    >
      <Flex
        boxSize="11"
        rounded="full"
        bg="bg.muted"
        color="fg.muted"
        align="center"
        justify="center"
      >
        <Icon as={icon} boxSize="5" />
      </Flex>
      <Stack gap="1" maxW="sm">
        <Text fontWeight="semibold" fontSize="sm">
          {title}
        </Text>
        {description && (
          <Text fontSize="xs" color="fg.muted">
            {description}
          </Text>
        )}
      </Stack>
      {action && <Box mt="1">{action}</Box>}
    </Flex>
  )
}
