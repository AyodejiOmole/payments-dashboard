"use client"

import {
  Box,
  Drawer,
  Flex,
  Icon,
  IconButton,
  Portal,
  Stack,
  Text,
} from "@chakra-ui/react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LuArrowLeftRight,
  LuChevronsLeft,
  LuLayoutDashboard,
  LuLogOut,
  LuUsers,
  LuWallet,
} from "react-icons/lu"
import { Tooltip } from "@/components/ui/tooltip"
import { clearToken } from "@/lib/api-client"
import { useSidebarStore } from "@/store/sidebar-store"
import { useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"

const NAV = [
  { label: "Overview", href: "/", icon: LuLayoutDashboard },
  { label: "Transactions", href: "/transactions", icon: LuArrowLeftRight },
  { label: "Users", href: "/users", icon: LuUsers },
]

function NavItems({
  collapsed,
  onNavigate,
}: {
  collapsed?: boolean
  onNavigate?: () => void
}) {
  const pathname = usePathname()

  return (
    <Stack gap="1" p="3">
      {NAV.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)

        const content = (
          <Link key={item.href} href={item.href} onClick={onNavigate}>
            <Flex
              align="center"
              gap="3"
              px="3"
              py="2.5"
              rounded="md"
              bg={active ? "brand.subtle" : "transparent"}
              color={active ? "brand.fg" : "fg.muted"}
              fontWeight={active ? "semibold" : "medium"}
              _hover={{ bg: active ? "brand.subtle" : "bg.muted", color: active ? "brand.fg" : "fg" }}
              justify={collapsed ? "center" : "flex-start"}
              transition="background 0.15s, color 0.15s"
            >
              <Icon as={item.icon} boxSize="5" flexShrink={0} />
              {!collapsed && (
                <Text fontSize="sm" truncate>
                  {item.label}
                </Text>
              )}
            </Flex>
          </Link>
        )

        return collapsed ? (
          <Tooltip key={item.href} content={item.label} positioning={{ placement: "right" }}>
            {content}
          </Tooltip>
        ) : (
          content
        )
      })}
    </Stack>
  )
}

export function Sidebar() {
  const isSidebarOpen = useSidebarStore((s) => s.isSidebarOpen)
  const toggle = useSidebarStore((s) => s.toggleSidebar)
  const mobileOpen = useSidebarStore((s) => s.mobileOpen)
  const setMobileOpen = useSidebarStore((s) => s.setMobileOpen)
  const collapsed = !isSidebarOpen

  const queryClient = useQueryClient()
  const router = useRouter()

  const handleSignOut = () => {
    clearToken()
    queryClient.clear()
    setMobileOpen(false)
    router.push("/login")
  }

  return (
    <>
      {/* Desktop: hidden below md */}
      <Flex
        as="aside"
        direction="column"
        display={{ base: "none", md: "flex" }}
        w={collapsed ? "72px" : "240px"}
        transition="width 0.2s ease"
        borderRightWidth="1px"
        borderColor="border"
        bg="bg.panel"
        position="sticky"
        top="0"
        h="100vh"
        flexShrink={0}
      >
        <Flex
          h="14"
          align="center"
          justify={collapsed ? "center" : "space-between"}
          px="4"
          borderBottomWidth="1px"
          borderColor="border.subtle"
        >
          {!collapsed && (
            <Flex align="center" gap="2.5">
              <Flex
                boxSize="7"
                rounded="md"
                bg="brand.solid"
                color="brand.contrast"
                align="center"
                justify="center"
              >
                <Icon as={LuWallet} boxSize="4" />
              </Flex>
              <Text fontWeight="bold" letterSpacing="tight">
                PayDash
              </Text>
            </Flex>
          )}
          <IconButton
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            variant="ghost"
            size="sm"
            onClick={toggle}
          >
            <LuChevronsLeft
              style={{
                transform: collapsed ? "rotate(180deg)" : undefined,
                transition: "transform 0.2s",
              }}
            />
          </IconButton>
        </Flex>

        <Box flex="1" overflowY="auto">
          <NavItems collapsed={collapsed} />
        </Box>

        <Box p="3" borderTopWidth="1px" borderColor="border.subtle">
          <Tooltip
            content="Sign out"
            disabled={!collapsed}
            positioning={{ placement: "right" }}
          >
            <Flex
              as="button"
              w="full"
              align="center"
              gap="3"
              px="3"
              py="2"
              rounded="md"
              color="fg.muted"
              _hover={{ bg: "bg.muted", color: "fg" }}
              justify={collapsed ? "center" : "flex-start"}
              cursor="pointer"
              onClick={handleSignOut}
            >
              <Icon as={LuLogOut} boxSize="4" flexShrink={0} />
              {!collapsed && (
                <Text fontSize="sm" fontWeight="medium">
                  Sign out
                </Text>
              )}
            </Flex>
          </Tooltip>
        </Box>
      </Flex>

      {/* Mobile: drawer */}
      <Drawer.Root
        open={mobileOpen}
        onOpenChange={(e) => setMobileOpen(e.open)}
        placement="start"
        size="xs"
      >
        <Portal>
          <Drawer.Backdrop />
          <Drawer.Positioner>
            <Drawer.Content bg="bg.panel">
              <Drawer.Header borderBottomWidth="1px" borderColor="border.subtle">
                <Drawer.Title>
                  <Flex align="center" gap="2.5">
                    <Flex
                      boxSize="7"
                      rounded="md"
                      bg="brand.solid"
                      color="brand.contrast"
                      align="center"
                      justify="center"
                    >
                      <Icon as={LuWallet} boxSize="4" />
                    </Flex>
                    <Text fontWeight="bold">PayDash</Text>
                  </Flex>
                </Drawer.Title>
              </Drawer.Header>
              <Drawer.Body p="0">
                <NavItems onNavigate={() => setMobileOpen(false)} />
              </Drawer.Body>
              <Drawer.Footer borderTopWidth="1px" borderColor="border.subtle">
                <Flex
                  as="button"
                  w="full"
                  align="center"
                  gap="3"
                  px="3"
                  py="2"
                  rounded="md"
                  color="fg.muted"
                  _hover={{ bg: "bg.muted", color: "fg" }}
                  cursor="pointer"
                  onClick={handleSignOut}
                >
                  <Icon as={LuLogOut} boxSize="4" />
                  <Text fontSize="sm" fontWeight="medium">
                    Sign out
                  </Text>
                </Flex>
              </Drawer.Footer>
            </Drawer.Content>
          </Drawer.Positioner>
        </Portal>
      </Drawer.Root>
    </>
  )
}
