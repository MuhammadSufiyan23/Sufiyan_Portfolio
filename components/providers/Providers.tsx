"use client";

import { ThemeProvider } from "./ThemeProvider";
import { ToastProvider } from "@/lib/toast";
import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <ToastProvider>{children}</ToastProvider>
    </ThemeProvider>
  );
}
