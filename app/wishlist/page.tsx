
"use client";

import Image from "next/image";
import Link from "next/link";
import { useWishlist } from "@/components/wishlist/WishlistProvider";

export default function WishlistPage() {
  const { items, removeFromWishlist, clearWishlist } = useWishlist();

  return (
    <main className="min-h-screen bg-[#fffaf3] px-5 py-16 text-[#4b0713]">
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-sm uppercase tracking-[0.3em] text-[#a47b43]">
          Lakshmi Sarees
        </p>

        <h1 className="mt-4 text-center text-4xl font-semibold">
          My Wishlist
        </h1>

        <p className="mt-3 text-center text-[#765d50]">
          Your favourite sarees, saved in one place.
        </p>

        {items.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#eadcc8] bg-white px-6 py-14 text-center">
            <div className="text-5xl">♡</div>
            <h2 className="mt-5 text-2xl font-semibold">
              Your wishlist is waiting!
            </h2>
            <p className="mt-3 text-sm text-[#765d50]">
              Save the sarees you love and find them here whenever you return.
            </p>
            <Link
              href="/cotton-sarees"
              className="mt-7 inline-block rounded-md bg-[#810c1b] px-7 py-3 text-sm font-semibold text-white hover:bg-[#5d0712]"
            >
              Explore Sarees
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm">
                {items.length} {items.length === 1 ? "favourite" : "favourites"}
              </p>

              <button
                type="button"
                onClick={clearWishlist}
                className="text-sm font-semibold text-[#810c1b] underline"
              >
                Clear Wishlist
              </button>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-xl border border-[#eadcc8] bg-white shadow-sm"
                >
                  <div className="relative aspect-[3/4] bg-[#f5eadc]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>

                  <div className="p-5">
                    <h2 className="text-lg font-semibold">{item.name}</h2>
                    <p className="mt-2 font-semibold text-[#a47b43]">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeFromWishlist(item.id)}
                      className="mt-5 w-full rounded-md border border-[#810c1b] px-4 py-3 text-sm font-semibold text-[#810c1b] transition hover:bg-[#810c1b] hover:text-white"
                    >
                      Remove from Wishlist
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
