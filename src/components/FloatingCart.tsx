"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function FloatingCart() {
  const { openCart, itemCount, hydrated } = useCart();

  const cartCount = hydrated ? itemCount : 0;

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={`Open shopping cart, ${cartCount} items`}
      title="View Cart"
      className="group fixed right-5 bottom-5 z-50 flex size-13 cursor-pointer items-center justify-center rounded-full border border-white/60 bg-linear-to-br from-primary-dark to-primary text-white shadow-[0_5px_20px_rgba(13,195,234,0.2)] transition-[bottom,transform,translate,scale] duration-300 hover:-translate-y-1 active:scale-95 sm:right-7 sm:bottom-7 max-lg:[body:has([data-sticky-cart=visible])_&]:bottom-[calc(96px+env(safe-area-inset-bottom))]"
    >
      <ShoppingBag
        size={23}
        strokeWidth={1.7}
        aria-hidden="true"
        className="transition-transform duration-300 motion-safe:group-hover:-rotate-12"
      />

      {cartCount > 0 && (
        <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-primary-dark px-1 font-sans text-[10px] font-bold text-white">
          {cartCount > 99 ? "99+" : cartCount}
        </span>
      )}
    </button>
  );
}
