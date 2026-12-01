"use client";

import { createContext, use, useMemo, useState, type ReactNode } from "react";

type MenuState = { open: boolean; setOpen: (open: boolean) => void };

const MenuContext = createContext<MenuState | null>(null);

function MenuProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const value = useMemo(() => ({ open, setOpen }), [open]);
  return <MenuContext value={value}>{children}</MenuContext>;
}

function useMenu(): MenuState {
  const context = use(MenuContext);
  if (!context) throw new Error("useMenu wymaga MenuProvider");
  return context;
}

export { MenuProvider, useMenu };
