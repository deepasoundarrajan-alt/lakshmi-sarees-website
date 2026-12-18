
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";

export default function CustomerLoginPage() {
  const router = useRouter();

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const supabase = createClient();

    try {
      if (isRegister) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: name.trim(),
            },
            emailRedirectTo: `${window.location.origin}/login`,
          },
        });

        if (error) throw error;

        if (data.session) {
          router.replace("/account");
          router.refresh();
        } else {
          setMessage(
            "Registration successful! Please check your email to confirm your account, then log in."
          );
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) throw error;

        const next = new URLSearchParams(window.location.search).get("next");
        const destination =
          next && next.startsWith("/") && !next.startsWith("//")
            ? next
            : "/account";

        router.replace(destination);
        router.refresh();
      }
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

  return (
    <main className="min-h-screen bg-[#fffaf4] px-5 py-16">
      <div className="mx-auto max-w-md">
        <div className="rounded-2xl border border-[#eadbc9] bg-white p-7 shadow-sm sm:p-9">
          <div className="text-center">
            <p className="text-sm font-semibold tracking-[0.25em] text-[#a36a2b]">
              LAKSHMI SAREES
            </p>

            <h1 className="mt-5 font-serif text-3xl font-semibold text-[#4b0713]">
              {isRegister ? "Create Your Account" : "Welcome Back"}
            </h1>

            <p className="mt-3 text-sm text-[#716565]">
              {isRegister
                ? "Join us and enjoy a personalised shopping experience."
                : "Log in to continue your Lakshmi Sarees shopping journey."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {isRegister && (
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4b0713]">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Enter your full name"
                  className="w-full rounded-md border border-[#ddcbb8] p-3 outline-none focus:border-[#810c1b]"
                />
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#4b0713]">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="w-full rounded-md border border-[#ddcbb8] p-3 outline-none focus:border-[#810c1b]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#4b0713]">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                minLength={6}
                autoComplete={isRegister ? "new-password" : "current-password"}
                placeholder="Enter your password"
                className="w-full rounded-md border border-[#ddcbb8] p-3 outline-none focus:border-[#810c1b]"
              />
              {isRegister && (
                <p className="mt-2 text-xs text-[#716565]">
                  Use at least 6 characters.
                </p>
              )}
            </div>

            {error && (
              <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            {message && (
              <p role="status" className="rounded-md bg-green-50 p-3 text-sm text-green-800">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-[#810c1b] px-5 py-3.5 font-semibold text-white transition hover:bg-[#5d0712] disabled:opacity-60"
            >
              {loading
                ? "Please wait..."
                : isRegister
                  ? "Create Account"
                  : "Login"}
            </button>
          </form>

          <div className="mt-7 text-center text-sm text-[#716565]">
            {isRegister
              ? "Already have an account?"
              : "New to Lakshmi Sarees?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
                setMessage("");
              }}
              className="font-semibold text-[#810c1b] underline"
            >
              {isRegister ? "Login" : "Create an account"}
            </button>
          </div>

          <div className="mt-7 border-t border-[#eadbc9] pt-5 text-center">
            <Link
              href="/"
              className="text-sm font-semibold text-[#810c1b] hover:underline"
            >
              ← Back to Lakshmi Sarees
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
