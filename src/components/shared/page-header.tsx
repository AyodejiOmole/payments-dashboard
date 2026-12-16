"use client"

import { Flex, Heading, Stack, Text } from "@chakra-ui/react"

interface PageHeaderProps {
  title: string
  description?: string
  actions?: React.ReactNode
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <Flex
      direction={{ base: "column", sm: "row" }}
      align={{ base: "flex-start", sm: "center" }}
      justify="space-between"
      gap="4"
      mb="6"
    >
      <Stack gap="1">
        <Heading size="xl" letterSpacing="tight">
          {title}
        </Heading>
        {description && (
          <Text fontSize="sm" color="fg.muted">
            {description}
          </Text>
        )}
      </Stack>
      {actions && (
        <Flex align="center" gap="2" flexWrap="wrap">
          {actions}
        </Flex>
      )}
    </Flex>
  )
}
