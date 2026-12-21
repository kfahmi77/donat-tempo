"use client";

import * as React from "react";
import { ThemeProvider } from "next-themes";
import { CartProvider } from "@/context/cart-context";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <CartProvider>
        {children}
        <Toaster position="bottom-left" duration={3000} />
      </CartProvider>
    </ThemeProvider>
  );
}
