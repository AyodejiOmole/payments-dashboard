import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SidebarState {
    mobileOpen: boolean;
    isSidebarOpen: boolean;
    toggleSidebar: () => void;
    setMobileOpen: (open: boolean) => void;
}

export const useSidebarStore = create<SidebarState>()(
    persist(
        (set) => ({
            isSidebarOpen: true,
            mobileOpen: false,
            toggleSidebar: () => set((s) => ({ isSidebarOpen: !s.isSidebarOpen })),
            setMobileOpen: (open) => set({ mobileOpen: open }),
        }),
        {
            name: "sidebar",
            partialize: (s) => ({ isSidebarOpen: s.isSidebarOpen }),
            skipHydration: true,
        }
    )
)