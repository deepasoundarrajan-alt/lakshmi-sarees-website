
"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";

export function CartIcon() {
  const { cartCount } = useCart();

  return (
    <Link
      href="/cart"
      aria-label={`Shopping cart with ${cartCount} items`}
      className="relative inline-flex items-center justify-center rounded-full p-2 text-[#4b0713] transition hover:bg-[#f5eadc]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="25"
        height="25"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 8h14l1 12H4L5 8Z" />
        <path d="M9 8a3 3 0 0 1 6 0" />
      </svg>

      {cartCount > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#810c1b] px-1 text-[11px] font-bold text-white">
          {cartCount}
        </span>
      )}
    </Link>
  );
}
