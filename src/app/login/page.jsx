"use client";

import { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import Image from "next/image";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/navigation";
import { useStore } from "../../store/store";
import Link from "next/link";
import Cookies from "js-cookie";

export default function Login() {
  const router = useRouter();
  const setUserInfo = useStore((state) => state.setUserInfo);
  const setRole = useStore((state) => state.setRole);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // ✅ Login Function
  // const handleLogin = async (e) => {
  //   e.preventDefault();
  //   try {
  //     const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       credentials: "include", // ✅ allows cookies from backend
  //       body: JSON.stringify({ email, password }),
  //     });

  //     const data = await res.json();
  //     if (!res.ok) throw new Error(data.message || "Login failed");

  //     toast.success("Login successful!");

  //     // ✅ Save user info in Zustand
  //     setUserInfo(data.user);
  //     setRole(data.user.role);

  //     // ✅ Redirect based on role
  //     setTimeout(() => {
  //       if (data.user.role === "admin") {
  //         router.push("/admin");
  //       } else {
  //         router.push("/shop");
  //       }
  //     }, 1000);
  //   } catch (err) {
  //     toast.error(err.message || "Something went wrong");
  //   }
  // };

const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Login failed");

    console.log("Login Response:", data); // Debug

    toast.success("Login successful!");

    // ✅ Save user info in Zustand
    setUserInfo({ ...data.user, token: data.token });
    setRole(data.user.role);

    // ✅ Save token in cookie
    Cookies.set("token", data.token, {
      expires: 7,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      path: "/",
    });

    // ✅ Redirect logic: sirf "user" role wale /admin par jayenge
    setTimeout(() => {
      if (data.user.role === "user") {
        router.push("/admin");
      } else {
        // Agar admin ya koi aur role mila to kahin aur bhej do
        router.push("/login"); // ya tu chahe to "/" bhi kar sakta hai
      }
    }, 1000);
  } catch (err) {
    toast.error(err.message || "Something went wrong");
  }
};

  // ✅ Google Login
  const handleGoogleLogin = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/google`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 dark:text-black">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="w-full max-w-md mx-auto">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-md">
          <div className="text-center mb-6">
            <div className="w-20 h-16 mx-auto mb-4 flex items-center justify-center">
  <Image
  src="/images/spreadfit-logo-mob.jpg"
  alt="Logo"
  width={120}
  height={60}
  className="mx-auto"
/>


            </div>
            <h1 className="text-2xl font-bold text-gray-800">Welcome Back</h1>
            <p className="text-gray-500 mt-1 text-sm">Sign in to your account</p>
          </div>

          <form className="space-y-4" onSubmit={handleLogin}>
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full hover:bg-gray-200 bg-white text-black py-2.5 rounded-lg flex items-center justify-center gap-2 border border-gray-300 shadow-sm"
            >
              <FaGoogle className="text-lg" /> Continue with Google
            </button>

            <div className="flex items-center gap-3 my-6">
              <hr className="flex-grow border-gray-300" />
              <span className="text-gray-400 text-xs font-medium">OR</span>
              <hr className="flex-grow border-gray-300" />
            </div>

            <div>
              <label
                htmlFor="loginEmail"
                className="block text-xs font-medium text-gray-600 mb-1 uppercase tracking-wider"
              >
                Email Address
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value.trimStart())}
                id="loginEmail"
                type="email"
                placeholder="spreadfitstore@gmail.com"
                className="w-full text-sm text-black bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-black placeholder-gray-400"
                required
              />
            </div>

            <div>
              <label
                htmlFor="loginPassword"
                className="block text-xs font-medium text-gray-600 mb-1 uppercase tracking-wider"
              >
                Password
              </label>
              <div className="relative">
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value.trimStart())}
                  id="loginPassword"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full text-sm text-black pr-10 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black placeholder-gray-400"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? (
                    <AiOutlineEye className="text-lg" />
                  ) : (
                    <AiOutlineEyeInvisible className="text-lg" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
            <Link href="/reset" className="text-sm text-black hover:underline">
              Forgot password?
            </Link>
          </div>

            <button
              type="submit"
              className="w-full hover:bg-gray-800 bg-black text-white py-2.5 rounded-lg shadow-sm"
            >
              Login
            </button>
          </form>

          <div className=" mt-4 text-center">
          <p className="text-xs text-gray-600">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-black font-medium hover:underline">
              Sign up
            </Link>
          </p>
        </div>
        </div>
      </div>
    </div>
  );
}
