"use client"

import {
  Box,
  Button,
  Flex,
  Input,
  InputGroup,
  NativeSelect,
} from "@chakra-ui/react"
import { LuRotateCcw, LuSearch } from "react-icons/lu"
import type { TransactionStatus, TransactionType } from "./types"

export interface TransactionFilterValues {
  search: string
  status: TransactionStatus | ""
  type: TransactionType | ""
  from: string
  to: string
}

interface TransactionFiltersBarProps {
  value: TransactionFilterValues
  onChange: (next: TransactionFilterValues) => void
  onReset: () => void
}

export function TransactionFiltersBar({
  value,
  onChange,
  onReset,
}: TransactionFiltersBarProps) {
  const hasFilters = Boolean(
    value.search || value.status || value.type || value.from || value.to,
  )

  return (
    <Box
      p="4"
      bg="bg.panel"
      borderWidth="1px"
      borderColor="border"
      rounded="xl"
      shadow="xs"
    >
      <Flex gap="3" flexWrap="wrap" align="center">
        <Box flex={{ base: "1 1 100%", md: "1 1 240px" }}>
          <InputGroup startElement={<LuSearch />}>
            <Input
              size="sm"
              placeholder="Search reference, sender, or recipient..."
              value={value.search}
              onChange={(e) => onChange({ ...value, search: e.target.value })}
            />
          </InputGroup>
        </Box>

        <NativeSelect.Root size="sm" w={{ base: "full", sm: "150px" }}>
          <NativeSelect.Field
            aria-label="Filter by status"
            value={value.status}
            onChange={(e) =>
              onChange({
                ...value,
                status: e.target.value as TransactionStatus | "",
              })
            }
          >
            <option value="">All statuses</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="reversed">Reversed</option>
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>

        <NativeSelect.Root size="sm" w={{ base: "full", sm: "150px" }}>
          <NativeSelect.Field
            aria-label="Filter by type"
            value={value.type}
            onChange={(e) =>
              onChange({
                ...value,
                type: e.target.value as TransactionType | "",
              })
            }
          >
            <option value="">All types</option>
            <option value="p2p">P2P Transfer</option>
            <option value="deposit">Deposit</option>
            <option value="withdrawal">Withdrawal</option>
            <option value="request">Payment Request</option>
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>

        <Input
          type="date"
          size="sm"
          aria-label="From date"
          w={{ base: "full", sm: "145px" }}
          value={value.from}
          onChange={(e) => onChange({ ...value, from: e.target.value })}
        />

        <Input
          type="date"
          size="sm"
          aria-label="To date"
          w={{ base: "full", sm: "145px" }}
          value={value.to}
          onChange={(e) => onChange({ ...value, to: e.target.value })}
        />

        {hasFilters && (
          <Button size="sm" variant="ghost" onClick={onReset}>
            <LuRotateCcw />
            Reset
          </Button>
        )}
      </Flex>
    </Box>
  )
}
