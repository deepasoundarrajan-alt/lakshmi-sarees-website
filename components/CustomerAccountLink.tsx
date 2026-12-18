
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";

export default function CustomerAccountLink() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const supabase = createClient();

    async function checkUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setIsLoggedIn(!!user);
    }

    checkUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session?.user);
      setIsOpen(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert("Unable to log out. Please try again.");
      return;
    }

    setIsOpen(false);
    router.replace("/login");
    router.refresh();
  }

  if (isLoggedIn === null) {
    return (
      <span className="p-2 text-sm font-semibold text-[#4b0713]">
        Account
      </span>
    );
  }

  if (!isLoggedIn) {
    return (
      <Link
        href="/login"
        className="flex items-center gap-2 rounded-md p-2 text-[#4b0713] transition hover:bg-[#fff8ef] hover:text-[#a36a2b]"
      >
        <span className="text-sm font-semibold">Login</span>
      </Link>
    );
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="My Account menu"
        className="flex items-center gap-2 rounded-md p-2 text-[#4b0713] transition hover:bg-[#fff8ef] hover:text-[#a36a2b]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
        </svg>

        <span className="hidden text-sm font-semibold sm:inline">
          My Account
        </span>

        <span className="text-xs">▼</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-48 overflow-hidden rounded-lg border border-[#eadfce] bg-white py-2 shadow-xl">
          <Link
            href="/account"
            onClick={() => setIsOpen(false)}
            className="block px-4 py-3 text-sm font-medium text-[#4b0713] transition hover:bg-[#fff8ef]"
          >
            My Account
          </Link>

          <Link
            href="/account/orders"
            onClick={() => setIsOpen(false)}
            className="block px-4 py-3 text-sm font-medium text-[#4b0713] transition hover:bg-[#fff8ef]"
          >
            My Orders
          </Link>

          <div className="my-1 border-t border-[#eee5d9]" />

          <button
            type="button"
            onClick={handleLogout}
            className="block w-full px-4 py-3 text-left text-sm font-semibold text-[#810c1b] transition hover:bg-[#fff8ef]"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
