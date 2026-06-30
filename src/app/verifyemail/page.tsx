"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";

const VerifyEmail = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [token, setToken] = useState("");
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  const verifyEmail = async () => {
    try {
      await axios.post("/api/users/verifyemail", {
        token,
      });

      setVerified(true);
      toast.success("Email Verified Successfully!");
    } catch (error: any) {
      setError(true);
      toast.error(error.response?.data?.error || "Verification Failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const urlToken = searchParams.get("token");
    setToken(urlToken || "");
  }, [searchParams]);

  useEffect(() => {
    if (token) {
      verifyEmail();
    }
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 px-4">

      {/* Glow */}
      <div className="absolute top-0 left-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl"></div>

      <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-white/10 backdrop-blur-xl p-8 shadow-[0_0_50px_rgba(99,102,241,.3)]">

        <h1 className="text-center text-4xl font-bold text-white mb-6">
          Email Verification
        </h1>

        {loading && (
          <div className="text-center">
            <div className="mx-auto mb-5 h-16 w-16 animate-spin rounded-full border-4 border-cyan-500 border-t-transparent"></div>

            <p className="text-lg text-slate-300">
              Verifying your email...
            </p>
          </div>
        )}

        {!loading && verified && (
          <div className="text-center">

            <div className="mb-5 text-6xl">✅</div>

            <h2 className="text-2xl font-bold text-green-400">
              Email Verified
            </h2>

            <p className="mt-3 text-slate-300">
              Your email has been verified successfully.
            </p>

            <button
              onClick={() => router.push("/login")}
              className="mt-8 w-full rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 py-3 font-bold text-white transition hover:scale-105"
            >
              Go to Login
            </button>
          </div>
        )}

        {!loading && error && (
          <div className="text-center">

            <div className="mb-5 text-6xl">❌</div>

            <h2 className="text-2xl font-bold text-red-400">
              Verification Failed
            </h2>

            <p className="mt-3 text-slate-300">
              Invalid or expired verification link.
            </p>

            <button
              onClick={() => router.push("/signup")}
              className="mt-8 w-full rounded-xl bg-gradient-to-r from-red-500 to-orange-500 py-3 font-bold text-white transition hover:scale-105"
            >
              Create New Account
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default VerifyEmail;