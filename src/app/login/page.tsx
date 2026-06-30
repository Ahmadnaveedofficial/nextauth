"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

const LoginPage = () => {
  const router = useRouter();

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [buttonDisable, setButtonDisable] = useState(true);
  const [loading, setLoading] = useState(false);

  const onLogin = async () => {
    try {
      setLoading(true);

      const response = await axios.post("/api/users/login", user);

      console.log(response.data);
      toast.success("Login Successful!");

      router.push("/profile");
    } catch (error: any) {
      console.log(error);
      toast.error(error.response?.data?.error || "Invalid Credentials");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.email && user.password) {
      setButtonDisable(false);
    } else {
      setButtonDisable(true);
    }
  }, [user]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 px-4">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl"></div>

      <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-white/10 backdrop-blur-xl p-8 shadow-[0_0_50px_rgba(99,102,241,.3)]">

        <h1 className="mb-8 text-center text-4xl font-extrabold text-white">
          {loading ? "Logging In..." : "Welcome Back"}
        </h1>

        {/* Email */}
        <div className="mb-5">
          <label className="mb-2 block font-medium text-slate-200">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={user.email}
            onChange={(e) =>
              setUser({
                ...user,
                email: e.target.value,
              })
            }
            className="w-full rounded-xl border border-white/20 bg-slate-900/60 px-4 py-3 text-white placeholder:text-slate-400 outline-none transition duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="mb-2 block font-medium text-slate-200">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            value={user.password}
            onChange={(e) =>
              setUser({
                ...user,
                password: e.target.value,
              })
            }
            className="w-full rounded-xl border border-white/20 bg-slate-900/60 px-4 py-3 text-white placeholder:text-slate-400 outline-none transition duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        {/* Login Button */}
        <button
          onClick={onLogin}
          disabled={buttonDisable || loading}
          className="w-full rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 py-3 text-lg font-bold text-white transition duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,.6)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Logging In..." : "Login"}
        </button>

        <div className="my-6 flex items-center">
          <div className="h-px flex-1 bg-slate-600"></div>
          <span className="mx-4 text-slate-400">OR</span>
          <div className="h-px flex-1 bg-slate-600"></div>
        </div>

        <p className="text-center text-slate-300">
          Don't have an account?
          <span
            onClick={() => router.push("/signup")}
            className="ml-2 cursor-pointer bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text font-bold text-transparent hover:opacity-80"
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;