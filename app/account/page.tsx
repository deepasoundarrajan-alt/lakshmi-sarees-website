
import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import CustomerLogoutButton from "@/components/CustomerLogoutButton";
import { connection } from "next/server";
import { Suspense } from "react";

function AccountLoading() {
  return (
    <main className="min-h-screen bg-[#fffaf4] flex items-center justify-center">
      <p className="text-[#716565]">Loading your account...</p>
    </main>
  );
}

async function CustomerAccountContent() {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/account");
  }

  const customerName =
    user.user_metadata?.full_name ||
    user.email?.split("@")[0] ||
    "Customer";

  return (
    <main className="min-h-screen bg-[#fffaf4]">
      <section className="bg-[#fff8ef] px-5 py-14 text-center">
        <p className="text-sm tracking-[0.25em] text-[#a36a2b]">
          LAKSHMI SAREES
        </p>

        <h1 className="mt-4 font-serif text-4xl font-semibold text-[#4b0713]">
          My Account
        </h1>

        <p className="mt-3 text-[#716565]">
          Welcome to your personal shopping space.
        </p>

        <CustomerLogoutButton />
      </section>

      <section className="wrap py-12">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-xl border border-[#eadbc9] bg-white p-7">
            <p className="text-sm font-semibold tracking-widest text-[#a36a2b]">
              WELCOME
            </p>

            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#4b0713]">
              Hello, {customerName}!
            </h2>

            <p className="mt-3 text-[#716565]">
              You're successfully logged in to your Lakshmi Sarees account.
            </p>

            <div className="mt-7 border-t border-[#eadbc9] pt-6">
              <h3 className="font-semibold text-[#4b0713]">
                Account Details
              </h3>

              <p className="mt-3 text-sm text-[#716565]">
                Email Address: {user.email}
              </p>
            </div>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <Link
              href="/account/orders"
              className="block rounded-xl border border-[#eadbc9] bg-white p-6 transition hover:border-[#810c1b] hover:shadow-md"
            >
              <h3 className="font-serif text-xl font-semibold text-[#4b0713]">
                My Orders
              </h3>

              <p className="mt-2 text-sm text-[#716565]">
                View your purchases and check their status.
              </p>

              <p className="mt-4 text-sm font-semibold text-[#a36a2b]">
                View My Orders →
              </p>
            </Link>

            <div className="rounded-xl border border-[#eadbc9] bg-white p-6">
              <h3 className="font-serif text-xl font-semibold text-[#4b0713]">
                Continue Shopping
              </h3>

              <p className="mt-2 text-sm text-[#716565]">
                Explore our beautiful saree collections.
              </p>

              <Link
                href="/cotton-sarees"
                className="mt-4 inline-block text-sm font-semibold text-[#810c1b] underline"
              >
                Explore Collections →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function CustomerAccountPage() {
  return (
    <Suspense fallback={<AccountLoading />}>
      <CustomerAccountContent />
    </Suspense>
  );
}
