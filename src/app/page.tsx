"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 px-6">

      {/* Background Glow */}
      <div className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl"></div>

      <div className="relative max-w-5xl text-center">

        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-4xl font-bold text-white shadow-[0_0_40px_rgba(59,130,246,.5)]">
            N
          </div>
        </div>

        {/* Heading */}
        <h1 className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-6xl font-extrabold text-transparent">
          Next.js Authentication
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          A complete authentication system built with
          <span className="font-semibold text-cyan-400"> Next.js </span>,
          <span className="font-semibold text-blue-400"> MongoDB </span>,
          <span className="font-semibold text-purple-400"> JWT </span>,
          Email Verification, Protected Routes and Secure Cookies.
        </p>

        {/* Buttons */}
        <div className="mt-12 flex flex-wrap justify-center gap-5">

  <button
    onClick={() => router.push("/signup")}
    className="rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-8 py-3 text-lg font-bold text-white transition duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(59,130,246,.5)]"
  >
    Sign Up
  </button>

  <button
    onClick={() => router.push("/login")}
    className="rounded-xl border border-cyan-400 px-8 py-3 text-lg font-bold text-cyan-300 transition duration-300 hover:bg-cyan-500 hover:text-white"
  >
    Login
  </button>

</div>

        {/* Features */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
            <div className="text-5xl">🔒</div>
            <h2 className="mt-4 text-xl font-bold text-white">
              Secure Login
            </h2>
            <p className="mt-2 text-slate-300">
              JWT authentication with HTTP-only cookies for maximum security.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
            <div className="text-5xl">📧</div>
            <h2 className="mt-4 text-xl font-bold text-white">
              Email Verification
            </h2>
            <p className="mt-2 text-slate-300">
              Verify every account before allowing access to the application.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
            <div className="text-5xl">⚡</div>
            <h2 className="mt-4 text-xl font-bold text-white">
              Fast & Modern
            </h2>
            <p className="mt-2 text-slate-300">
              Built using Next.js App Router, Tailwind CSS and MongoDB.
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}