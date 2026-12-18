
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/CartProvider";
import { createClient } from "@/lib/supabase/browser";
export default function CheckoutPage() {
  const { items, clearCart } = useCart();
  const router = useRouter();
const [checkingAuth, setCheckingAuth] = useState(true);


useEffect(() => {
  async function checkCustomerLogin() {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      router.replace("/login?next=/checkout");
      return;
    }

    setForm((previousForm) => ({
      ...previousForm,
      customer_name: user.user_metadata?.full_name || "",
      customer_email: user.email || "",
    }));

    setCheckingAuth(false);
  }

  checkCustomerLogin();
}, [router]);
  const [form, setForm] = useState({
    customer_name: "",
    customer_email: "",
    customer_phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
if (checkingAuth) {
  return (
    <main className="min-h-screen bg-[#fffaf4] flex items-center justify-center">
      <p className="text-[#810c1b] font-semibold">
        Checking your account...
      </p>
    </main>
  );
}
    if (items.length === 0) {
      setError("Your cart is empty. Please add a saree before checkout.");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.customer_phone.trim())) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^[0-9]{6}$/.test(form.pincode.trim())) {
      setError("Please enter a valid 6-digit PIN code.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          items: items.map((item) => ({
            id: item.id,
            quantity: item.quantity,
            image: item.image,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to place your order.");
      }

      clearCart();

      router.push(
        `/order-success?order=${encodeURIComponent(data.orderNumber)}`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-[#fffaf4] px-5 py-20">
        <div className="mx-auto max-w-xl rounded-xl border border-[#eadbc9] bg-white p-10 text-center">
          <p className="text-5xl">🛍️</p>
          <h1 className="mt-5 font-serif text-3xl font-semibold text-[#4b0713]">
            Your cart is empty
          </h1>
          <p className="mt-3 text-[#716565]">
            Add your favourite sarees to continue with checkout.
          </p>
          <Link
            href="/cotton-sarees"
            className="mt-7 inline-block rounded-md bg-[#810c1b] px-7 py-3 font-semibold text-white hover:bg-[#5d0712]"
          >
            Explore Collections
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fffaf4]">
      <section className="bg-[#fff8ef] px-5 py-12 text-center md:py-16">
        <div className="wrap">
          <p className="text-sm tracking-[0.25em] text-[#a36a2b]">
            LAKSHMI SAREES
          </p>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#4b0713] md:text-5xl">
            Checkout
          </h1>
          <p className="mt-3 text-[#716565]">
            Just a few details before your sarees are on their way.
          </p>
        </div>
      </section>

      <section className="wrap py-12">
        <div className="mb-8 rounded-lg border border-[#d8bd8d] bg-[#fff5e5] p-4 text-sm text-[#70451d]">
          <strong>Portfolio Demo:</strong> This is a demonstration checkout.
          No payment will be collected.
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_380px]">
            <div className="space-y-7">
              <section className="rounded-xl border border-[#eadbc9] bg-white p-6">
                <h2 className="font-serif text-2xl font-semibold text-[#4b0713]">
                  1. Customer Details
                </h2>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="customer_name" className="mb-2 block text-sm font-semibold text-[#4b0713]">
                      Full Name *
                    </label>
                    <input
                      id="customer_name"
                      name="customer_name"
                      value={form.customer_name}
                      onChange={handleChange}
                      required
                      maxLength={100}
                      autoComplete="name"
                      placeholder="Enter your full name"
                      className="w-full rounded-md border border-[#ddcbb8] bg-white p-3 outline-none focus:border-[#810c1b]"
                    />
                  </div>

                  <div>
                    <label htmlFor="customer_email" className="mb-2 block text-sm font-semibold text-[#4b0713]">
                      Email Address
                    </label>
                    <input
                      id="customer_email"
                      type="email"
                      name="customer_email"
                      value={form.customer_email}
                      onChange={handleChange}
                      maxLength={254}
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="w-full rounded-md border border-[#ddcbb8] bg-white p-3 outline-none focus:border-[#810c1b]"
                    />
                  </div>

                  <div>
                    <label htmlFor="customer_phone" className="mb-2 block text-sm font-semibold text-[#4b0713]">
                      Mobile Number *
                    </label>
                    <input
                      id="customer_phone"
                      type="tel"
                      name="customer_phone"
                      value={form.customer_phone}
                      onChange={handleChange}
                      required
                      maxLength={10}
                      inputMode="numeric"
                      autoComplete="tel"
                      placeholder="10-digit mobile number"
                      className="w-full rounded-md border border-[#ddcbb8] bg-white p-3 outline-none focus:border-[#810c1b]"
                    />
                  </div>
                </div>
              </section>

              <section className="rounded-xl border border-[#eadbc9] bg-white p-6">
                <h2 className="font-serif text-2xl font-semibold text-[#4b0713]">
                  2. Delivery Address
                </h2>

                <div className="mt-6 space-y-5">
                  <div>
                    <label htmlFor="address" className="mb-2 block text-sm font-semibold text-[#4b0713]">
                      House / Street Address *
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      required
                      maxLength={500}
                      rows={3}
                      autoComplete="street-address"
                      placeholder="Enter your complete delivery address"
                      className="w-full rounded-md border border-[#ddcbb8] bg-white p-3 outline-none focus:border-[#810c1b]"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="city" className="mb-2 block text-sm font-semibold text-[#4b0713]">
                        City *
                      </label>
                      <input
                        id="city"
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                        required
                        maxLength={100}
                        autoComplete="address-level2"
                        placeholder="City"
                        className="w-full rounded-md border border-[#ddcbb8] bg-white p-3 outline-none focus:border-[#810c1b]"
                      />
                    </div>

                    <div>
                      <label htmlFor="state" className="mb-2 block text-sm font-semibold text-[#4b0713]">
                        State *
                      </label>
                      <input
                        id="state"
                        name="state"
                        value={form.state}
                        onChange={handleChange}
                        required
                        maxLength={100}
                        autoComplete="address-level1"
                        placeholder="State"
                        className="w-full rounded-md border border-[#ddcbb8] bg-white p-3 outline-none focus:border-[#810c1b]"
                      />
                    </div>

                    <div>
                      <label htmlFor="pincode" className="mb-2 block text-sm font-semibold text-[#4b0713]">
                        PIN Code *
                      </label>
                      <input
                        id="pincode"
                        name="pincode"
                        value={form.pincode}
                        onChange={handleChange}
                        required
                        maxLength={6}
                        inputMode="numeric"
                        autoComplete="postal-code"
                        placeholder="6-digit PIN code"
                        className="w-full rounded-md border border-[#ddcbb8] bg-white p-3 outline-none focus:border-[#810c1b]"
                      />
                    </div>
                  </div>
                </div>
              </section>

              <div className="rounded-xl border border-[#eadbc9] bg-white p-6">
                <h2 className="font-serif text-xl font-semibold text-[#4b0713]">
                  Payment
                </h2>
                <p className="mt-3 text-sm text-[#716565]">
                  Demo order only — no online payment or money transfer is
                  required.
                </p>
                <p className="mt-3 font-semibold text-[#810c1b]">
                  Payment Method: Demo – No Payment
                </p>
              </div>
            </div>

            <aside className="rounded-xl border border-[#eadbc9] bg-white p-6 lg:sticky lg:top-6">
              <h2 className="font-serif text-2xl font-semibold text-[#4b0713]">
                Your Order
              </h2>

              <div className="mt-6 space-y-5">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md bg-[#f5eadc]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-[#4b0713]">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#716565]">
                        Quantity: {item.quantity}
                      </p>
                      <p className="mt-2 font-semibold text-[#810c1b]">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3 border-t border-[#eadbc9] pt-5">
                <div className="flex justify-between text-sm text-[#716565]">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-sm text-[#716565]">
                  <span>Shipping</span>
                  <span>To be confirmed</span>
                </div>
                <div className="flex justify-between border-t border-[#eadbc9] pt-4 text-lg font-semibold text-[#4b0713]">
                  <span>Order Total</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
              </div>

              {error && (
                <p role="alert" className="mt-5 rounded-md bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-7 w-full rounded-md bg-[#810c1b] px-5 py-4 font-semibold text-white transition hover:bg-[#5d0712] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Placing Your Order..." : "Place Demo Order →"}
              </button>

              <p className="mt-4 text-center text-xs text-[#716565]">
                No payment will be collected.
              </p>

              <Link
                href="/cart"
                className="mt-5 block text-center text-sm font-semibold text-[#810c1b] underline"
              >
                ← Return to Cart
              </Link>
            </aside>
          </div>
        </form>
      </section>
    </main>
  );
}
