"use client"

import type { ElementType } from "react"
import { Badge, Box, Flex, Icon, Skeleton, Stat } from "@chakra-ui/react"
import { LuTrendingDown, LuTrendingUp } from "react-icons/lu"

export interface StatCardProps {
  label: string
  value: string | number
  icon: ElementType
  /** Percentage change vs previous period, e.g. 12.4 or -3.2 */
  change?: number
  helperText?: string
  loading?: boolean
}

export function StatCard({
  label,
  value,
  icon,
  change,
  helperText,
  loading,
}: StatCardProps) {
  const isPositive = change !== undefined && change >= 0

  return (
    <Box
      p="5"
      bg="bg.panel"
      borderWidth="1px"
      borderColor="border"
      rounded="xl"
      shadow="xs"
    >
      <Stat.Root>
        <Flex align="center" justify="space-between" mb="3">
          <Stat.Label fontSize="sm" color="fg.muted" fontWeight="medium">
            {label}
          </Stat.Label>
          <Flex
            boxSize="9"
            rounded="lg"
            bg="brand.subtle"
            color="brand.fg"
            align="center"
            justify="center"
            flexShrink={0}
          >
            <Icon as={icon} boxSize="4.5" />
          </Flex>
        </Flex>

        {loading ? (
          <>
            <Skeleton h="8" w="32" mt="1" />
            <Skeleton h="4" w="24" mt="2" />
          </>
        ) : (
          <>
            <Stat.ValueText fontSize="2xl" fontWeight="bold" letterSpacing="tight">
              {value}
            </Stat.ValueText>
            {(change !== undefined || helperText) && (
              <Flex align="center" gap="2" mt="2" flexWrap="wrap">
                {change !== undefined && (
                  <Badge
                    colorPalette={isPositive ? "green" : "red"}
                    variant="subtle"
                    size="sm"
                    gap="1"
                  >
                    <Icon as={isPositive ? LuTrendingUp : LuTrendingDown} boxSize="3" />
                    {isPositive ? "+" : ""}
                    {change.toFixed(1)}%
                  </Badge>
                )}
                {helperText && (
                  <Stat.HelpText fontSize="xs" color="fg.muted" m="0">
                    {helperText}
                  </Stat.HelpText>
                )}
              </Flex>
            )}
          </>
        )}
      </Stat.Root>
    </Box>
  )
}
