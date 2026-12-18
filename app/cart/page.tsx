
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart } = useCart();

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <main id="main" className="min-h-screen bg-[#fffaf4]">
      <section className="bg-[#fff8ef] px-5 py-12 text-center md:py-16">
        <div className="wrap">
          <p className="text-sm tracking-[0.25em] text-[#a36a2b]">
            LAKSHMI SAREES
          </p>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#4b0713] md:text-5xl">
            Your Shopping Cart
          </h1>
          <p className="mt-3 text-[#716565]">
            Your favourite sarees, gathered in one place.
          </p>
        </div>
      </section>

      <div className="zari" aria-hidden="true" />

      <section className="wrap py-12">
        {items.length === 0 ? (
          <div className="rounded-xl border border-[#eadbc9] bg-white px-6 py-16 text-center">
            <p className="text-5xl">🛍️</p>
            <h2 className="mt-5 font-serif text-2xl font-semibold text-[#4b0713]">
              Your cart is waiting for something beautiful!
            </h2>
            <p className="mt-3 text-[#716565]">
              Explore our collections and find a saree you love.
            </p>
            <Link
              href="/cotton-sarees"
              className="mt-7 inline-block rounded-md bg-[#810c1b] px-7 py-3 font-semibold text-white transition hover:bg-[#5d0712]"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px]">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-semibold text-[#4b0713]">
                  Cart Items ({items.length})
                </h2>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-sm font-semibold text-[#810c1b] underline"
                >
                  Clear Cart
                </button>
              </div>

              {items.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col gap-4 rounded-xl border border-[#eadbc9] bg-white p-4 sm:flex-row"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#f5eadc] sm:w-32 sm:shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="128px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#4b0713]">
                        {item.name}
                      </h3>
                      <p className="mt-2 font-semibold text-[#810c1b]">
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center rounded-md border border-[#ddcbb8]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          className="px-4 py-2 disabled:opacity-40"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          −
                        </button>
                        <span className="min-w-10 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="px-4 py-2"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>

                      <p className="font-semibold text-[#4b0713]">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-sm text-[#810c1b] underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}

              <Link
                href="/cotton-sarees"
                className="inline-block pt-2 text-sm font-semibold text-[#810c1b] underline"
              >
                ← Continue Shopping
              </Link>
            </div>

            <aside className="rounded-xl border border-[#eadbc9] bg-white p-6 lg:sticky lg:top-6">
              <h2 className="font-serif text-2xl font-semibold text-[#4b0713]">
                Order Summary
              </h2>

              <div className="mt-6 flex justify-between text-sm text-[#716565]">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>

              <div className="mt-4 flex justify-between border-t border-[#eadbc9] pt-4 text-lg font-semibold text-[#4b0713]">
                <span>Total</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>

              <p className="mt-3 text-xs text-[#716565]">
                Shipping charges, if applicable, will be confirmed before
                checkout.
              </p>

              <Link
  href="/checkout"
  className="mt-7 block w-full rounded-md bg-[#810c1b] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#5d0712]"
>
  Proceed to Checkout →
</Link>

<p className="mt-3 text-center text-xs text-[#716565]">
  Portfolio demo checkout – no payment required.
</p>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
