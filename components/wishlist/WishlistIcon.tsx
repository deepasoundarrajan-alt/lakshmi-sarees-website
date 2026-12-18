
"use client";

import Link from "next/link";
import { useWishlist } from "@/components/wishlist/WishlistProvider";

export function WishlistIcon() {
  const { items } = useWishlist();

  return (
    <Link
      href="/wishlist"
      aria-label={`Wishlist with ${items.length} saved items`}
      className="relative inline-flex items-center justify-center rounded-full p-2 text-[#4b0713] transition hover:bg-[#f5eadc]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
      </svg>

      {items.length > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#810c1b] px-1 text-[11px] font-bold text-white">
          {items.length}
        </span>
      )}
    </Link>
  );
}
