
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AdminLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("jamilnimbook2@gmail.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function checkSession() {
      const { data } = await supabase.auth.getSession();

      if (
        data.session?.user?.email?.toLowerCase() ===
        "jamilnimbook2@gmail.com"
      ) {
        router.replace("/admin");
      } else {
        setChecking(false);
      }
    }

    checkSession();
  }, [router]);

  async function handleLogin(event) {
    event.preventDefault();

    setLoading(true);
    setError("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    if (
      data.user?.email?.toLowerCase() !==
      "jamilnimbook2@gmail.com"
    ) {
      await supabase.auth.signOut();
      setError("You are not authorized to access this dashboard.");
      setLoading(false);
      return;
    }

    router.replace("/admin");
  }

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        <p className="text-[#008CFF]">Checking authentication...</p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-6 py-12 text-white">

      <div className="w-full max-w-md rounded-2xl border border-[#008CFF]/30 bg-[#171717] p-8 shadow-[0_0_40px_rgba(0,140,255,0.08)]">

        {/* LOGO */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-wide">
            JAMIL<span className="text-[#008CFF]">.</span>
          </h1>

          <p className="mt-3 text-sm uppercase tracking-[0.25em] text-[#008CFF]">
            Admin Portal
          </p>

          <h2 className="mt-6 text-2xl font-bold">
            Welcome Back
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Sign in to manage your data portfolio.
          </p>
        </div>

        {/* LOGIN FORM */}
        <form onSubmit={handleLogin} className="space-y-6">

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="username"
              className="w-full rounded-lg border border-white/10 bg-black px-4 py-3 text-white outline-none transition focus:border-[#008CFF] focus:ring-1 focus:ring-[#008CFF]"
              placeholder="Your admin email"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              autoComplete="current-password"
              className="w-full rounded-lg border border-white/10 bg-black px-4 py-3 text-white outline-none transition focus:border-[#008CFF] focus:ring-1 focus:ring-[#008CFF]"
              placeholder="Enter your password"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#008CFF] py-3 font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

        </form>

        <p className="mt-8 text-center text-xs text-gray-500">
          Protected administrator access
        </p>

      </div>
    </main>
  );
}
