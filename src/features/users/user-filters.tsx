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
import type { KycStatus, UserRole, UserStatus } from "./types"

export interface UserFilterValues {
  search: string
  status: UserStatus | ""
  kycStatus: KycStatus | ""
  role: UserRole | ""
}

interface UserFiltersBarProps {
  value: UserFilterValues
  onChange: (next: UserFilterValues) => void
  onReset: () => void
}

export function UserFiltersBar({
  value,
  onChange,
  onReset,
}: UserFiltersBarProps) {
  const hasFilters = Boolean(
    value.search || value.status || value.kycStatus || value.role,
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
        <Box flex={{ base: "1 1 100%", md: "1 1 260px" }}>
          <InputGroup startElement={<LuSearch />}>
            <Input
              size="sm"
              placeholder="Search by name, @handle, or email..."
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
              onChange({ ...value, status: e.target.value as UserStatus | "" })
            }
          >
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="pending_kyc">Pending KYC</option>
            <option value="suspended">Suspended</option>
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>

        <NativeSelect.Root size="sm" w={{ base: "full", sm: "150px" }}>
          <NativeSelect.Field
            aria-label="Filter by KYC"
            value={value.kycStatus}
            onChange={(e) =>
              onChange({
                ...value,
                kycStatus: e.target.value as KycStatus | "",
              })
            }
          >
            <option value="">All KYC</option>
            <option value="verified">Verified</option>
            <option value="pending">Pending</option>
            <option value="unverified">Unverified</option>
            <option value="rejected">Rejected</option>
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>

        <NativeSelect.Root size="sm" w={{ base: "full", sm: "140px" }}>
          <NativeSelect.Field
            aria-label="Filter by role"
            value={value.role}
            onChange={(e) =>
              onChange({ ...value, role: e.target.value as UserRole | "" })
            }
          >
            <option value="">All roles</option>
            <option value="user">User</option>
            <option value="merchant">Merchant</option>
            <option value="admin">Admin</option>
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>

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
