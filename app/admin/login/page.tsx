
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";

export default function AdminLogin() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError("Invalid email or password. Please try again.");
      return;
    }

    router.replace("/admin");
    router.refresh();
  }

  return (
    <main className="section min-h-screen bg-surface">
      <div className="wrap max-w-md">
        <div className="rounded-lg border border-border bg-background p-6 md:p-8">
          <h1 className="text-center">Lakshmi Sarees Admin</h1>

          <p className="mt-3 text-center">
            Sign in to manage customer enquiries.
          </p>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="font-bold">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 block h-12 w-full rounded-[5px] border border-border bg-background px-3"
                autoComplete="username"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="font-bold">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-2 block h-12 w-full rounded-[5px] border border-border bg-background px-3"
                autoComplete="current-password"
                required
              />
            </div>

            {error && (
              <p role="alert" className="text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Admin Login"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
