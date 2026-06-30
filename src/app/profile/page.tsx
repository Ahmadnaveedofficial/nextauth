"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

const ProfilePage = () => {
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const getUserDetails = async () => {
    try {
      const response = await axios.get("/api/users/me");
      setUser(response.data.data);
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await axios.get("/api/users/logout");

      toast.success("Logged out successfully");

      router.push("/login");
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Logout failed");
    }
  };

  useEffect(() => {
    getUserDetails();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950">
        <div className="text-white text-2xl font-bold animate-pulse">
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 px-4 py-10">
      {/* Glow Effects */}
      <div className="absolute top-0 left-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl"></div>

      {/* Logout */}
      <div className="relative flex justify-end mb-8">
        <button
          onClick={logout}
          className="rounded-xl bg-gradient-to-r from-red-500 to-orange-500 px-6 py-2 font-semibold text-white transition hover:scale-105"
        >
          Logout
        </button>
      </div>

      {/* Card */}
      <div className="relative mx-auto max-w-lg rounded-3xl border border-white/10 bg-white/10 backdrop-blur-xl p-8 shadow-[0_0_50px_rgba(99,102,241,.3)]">
        {/* Avatar */}
        <div className="flex justify-center">
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-4xl font-bold text-white">
            {user?.username?.charAt(0).toUpperCase()}
          </div>
        </div>

        <h1 className="mt-6 text-center text-4xl font-bold text-white">
          Welcome
        </h1>

        <p className="mt-2 text-center text-slate-300">
          Your profile information
        </p>

        <div className="mt-8 space-y-5">
          <div className="rounded-xl bg-slate-900/60 p-4">
            <p className="text-sm text-slate-400">Username</p>
            <p className="text-xl font-semibold text-white">{user?.username}</p>
          </div>

          <div className="rounded-xl bg-slate-900/60 p-4">
            <p className="text-sm text-slate-400">Email</p>
            <p className="text-xl font-semibold text-white">{user?.email}</p>
          </div>

          <div className="rounded-xl bg-slate-900/60 p-4">
            <p className="text-sm text-slate-400">User ID</p>
            <p className="text-white break-all">{user?._id}</p>
          </div>

          <div className="rounded-xl bg-slate-900/60 p-4">
            <p className="text-sm text-slate-400">Verified</p>
            <p className="text-lg font-semibold text-green-400">
              {user?.isVerified ? "Yes ✅" : "No ❌"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
