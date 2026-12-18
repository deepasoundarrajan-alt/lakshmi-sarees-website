
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function OrderConfirmation() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order");

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fffaf4] px-5 py-16">
      <section className="w-full max-w-2xl rounded-2xl border border-[#eadbc9] bg-white px-6 py-12 text-center shadow-sm md:px-12">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f7ead9] text-4xl text-[#810c1b]">
          ✓
        </div>

        <p className="mt-7 text-sm tracking-[0.25em] text-[#a36a2b]">
          LAKSHMI SAREES
        </p>

        <h1 className="mt-4 font-serif text-3xl font-semibold text-[#4b0713] md:text-4xl">
          Thank You for Your Order!
        </h1>

        <p className="mt-4 leading-7 text-[#716565]">
          Your demo order has been successfully placed. We appreciate you
          choosing Lakshmi Sarees.
        </p>

        {orderNumber ? (
          <div className="mt-8 rounded-lg border border-[#eadbc9] bg-[#fffaf4] p-5">
            <p className="text-sm text-[#716565]">Your Order Number</p>
            <p className="mt-2 break-all text-xl font-bold text-[#810c1b]">
              {orderNumber}
            </p>
          </div>
        ) : (
          <p className="mt-6 text-sm text-[#716565]">
            No order number was provided.
          </p>
        )}

        <div className="mt-8 rounded-lg bg-[#fff5e5] p-5 text-left text-sm leading-6 text-[#70451d]">
          <strong>Portfolio Demonstration:</strong>
          <p className="mt-2">
            This is a demo order. No payment has been collected, and no
            actual shipment has been arranged.
          </p>
        </div>

        <Link
          href="/"
          className="mt-9 inline-block rounded-md bg-[#810c1b] px-8 py-3 font-semibold text-white transition hover:bg-[#5d0712]"
        >
          Back to Homepage
        </Link>

        <p className="mt-6 text-xs text-[#716565]">
          Every Saree Tells a Story.
        </p>
      </section>
    </main>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#fffaf4]">
          Loading order confirmation...
        </main>
      }
    >
      <OrderConfirmation />
    </Suspense>
  );
}
