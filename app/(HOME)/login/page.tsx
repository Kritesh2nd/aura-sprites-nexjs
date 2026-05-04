"use client";

import { useState } from "react";
import { loginUser } from "./action";
import { LoginResponseDto } from "@/types";
import { useAuth } from "@/app/(context)/AuthContext";
import { useRouter } from "next/navigation";
import { getLocalStorage, setLocalStorage } from "@/common";

type FormState = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const token = getLocalStorage<string>("token");
  const router = useRouter();
  const { loggedIn, setLoggedIn, setProfile, setAccessToken } = useAuth();

  if (token) {
    router.push("/dashboard/overview");
  }

  const [formData, setFormData] = useState<FormState>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = () => {
    const err: Partial<FormState> = {};

    if (!formData.email.trim()) {
      err.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      err.email = "Invalid email format";
    }

    if (!formData.password.trim()) {
      err.password = "Password is required";
    } else if (formData.password.length < 6) {
      err.password = "Minimum 6 characters required";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const res = await loginUser(formData);

    if (res.status == 200) {
      const userResponse: LoginResponseDto = await res.json();
      setAccessToken(userResponse.accessToken);
      setProfile(userResponse.user);
      setLoggedIn(true);
      setLocalStorage("token", userResponse.accessToken);
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: "radial-gradient(circle at top, #0a1628, #020b18 70%)",
      }}
    >
      {/* 🌌 Animated aura background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-[600px] h-[600px] bg-[#0ea5e9]/10 blur-[120px] rounded-full top-[-200px] left-[-150px] animate-pulse" />
        <div className="absolute w-[500px] h-[500px] bg-[#059669]/10 blur-[140px] rounded-full bottom-[-200px] right-[-120px] animate-pulse" />
      </div>

      {/* Login Card */}
      <div
        className="relative w-full max-w-md p-10 border border-[#1d6fa8]/30 backdrop-blur-xl shadow-2xl"
        style={{
          background:
            "linear-gradient(145deg, rgba(10,22,40,0.85), rgba(13,34,64,0.6))",
        }}
      >
        {/* Title */}
        <div className="text-center mb-10">
          <h1
            className="text-4xl gradient-text-gold mb-2"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Welcome Back
          </h1>
          <p className="text-gray-400 text-sm tracking-widest uppercase">
            Aura Spirits Access
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-6">
            <label className="text-sm text-gray-300 mb-2 block">
              Email Address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full bg-transparent border border-[#1d6fa8]/40 px-4 py-3 text-gray-200 focus:outline-none focus:border-[#0ea5e9] transition"
              placeholder="you@domain.com"
            />
            {errors.email && (
              <p className="text-red-400 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="text-sm text-gray-300 mb-2 block">Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              className="w-full bg-transparent border border-[#1d6fa8]/40 px-4 py-3 text-gray-200 focus:outline-none focus:border-[#0ea5e9] transition"
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="text-red-400 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="btn-primary w-full justify-center mt-4"
          >
            <span>Sign In</span>
          </button>
        </form>

        {/* Footer hint */}
        <p className="text-center text-xs text-gray-500 mt-8 tracking-wide">
          By continuing you agree to Aura Spirits access policy
        </p>
      </div>
    </div>
  );
}
