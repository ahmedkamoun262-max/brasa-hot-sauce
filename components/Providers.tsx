"use client";

import type { ReactNode } from "react";
import { CartProvider } from "@/lib/cart";
import CartDrawer from "./CartDrawer";
import Cursor from "./Cursor";
import ScrollProgress from "./ScrollProgress";
import SmoothScroll from "./SmoothScroll";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <SmoothScroll />
      <ScrollProgress />
      <Cursor />
      {children}
      <CartDrawer />
    </CartProvider>
  );
}
