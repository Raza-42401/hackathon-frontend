"use client";

import { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import Link from "next/link";
import Image from "next/image";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/navigation";

export default function Signup() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState(null);

  const validatePassword = (pwd) => {
    if (pwd.length < 8) return "Password must be at least 8 characters long";
    if (!/[A-Z]/.test(pwd)) return "Password must contain at least one uppercase letter";
    if (!/[a-z]/.test(pwd)) return "Password must contain at least one lowercase letter";
    if (!/[0-9]/.test(pwd)) return "Password must contain at least one number";
    if (!/[^A-Za-z0-9]/.test(pwd)) return "Password must contain at least one special character";
    return null;
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const pwdError = validatePassword(password);
    if (pwdError) {
      toast.error(pwdError);
      return;
    }

    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/register`, {
        name: fullName,
        email,
        password,
      });

      if (response.data.success) {
        toast.success(response.data.message);
        setTimeout(() => {
          router.push("/login");
        }, 1500);

        setFullName("");
        setEmail("");
        setPassword("");
        setPasswordError(null);
      }
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong. Try again later.");
      }
    }
  };

  // ✅ Google signup handler (redirects to backend Google OAuth)
  const handleGoogleSignup = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/google`;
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
            <h1 className="text-2xl font-bold text-gray-800">Create Account</h1>
            <p className="text-gray-500 mt-1 text-sm">Sign up to get started</p>
          </div>

          <form className="space-y-4" onSubmit={handleSignup}>
            {/* ✅ Google Signup Button */}
            <button
              type="button"
              onClick={handleGoogleSignup}
              className="w-full hover:bg-gray-200 bg-white text-black py-2.5 rounded-lg flex items-center justify-center gap-2 border border-gray-300 shadow-sm"
            >
              <FaGoogle className="text-lg" /> Continue with Google
            </button>

            <div className="flex items-center gap-3 my-6">
              <hr className="flex-grow border-gray-300" />
              <span className="text-gray-400 text-xs font-medium">OR</span>
              <hr className="flex-grow border-gray-300" />
            </div>

            {/* Name Input */}
            <div>
              <label htmlFor="signupName" className="block text-xs font-medium text-gray-600 mb-1 uppercase tracking-wider">
                Full Name
              </label>
              <input
                id="signupName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Doe"
                className="w-full text-sm bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-black placeholder-gray-400"
                required
              />
            </div>

            {/* Email Input */}
            <div>
              <label htmlFor="signupEmail" className="block text-xs font-medium text-gray-600 mb-1 uppercase tracking-wider">
                Email Address
              </label>
              <input
                id="signupEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value.trimStart())}
                onBlur={(e) => setEmail(e.target.value.trim())}
                placeholder="spreadfitstore@gmail.com"
                className="w-full text-sm bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-black placeholder-gray-400"
                required
              />
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="signupPassword" className="block text-xs font-medium text-gray-600 mb-1 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <input
                  id="signupPassword"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    const value = e.target.value.trimStart();
                    setPassword(value);
                    setPasswordError(validatePassword(value));
                  }}
                  onBlur={(e) => {
                    const value = e.target.value.trim();
                    setPassword(value);
                    setPasswordError(validatePassword(value));
                  }}
                  placeholder="••••••••"
                  className="w-full text-sm pr-12 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black placeholder-gray-400"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <AiOutlineEye className="text-lg" /> : <AiOutlineEyeInvisible className="text-lg" />}
                </button>
              </div>
              <div className="min-h-[20px]">
                {password && (
                  <p className={`text-xs mt-1 ${passwordError ? "text-red-500" : "text-gray-500"}`}>
                    {passwordError || "Password is valid"}
                  </p>
                )}
              </div>
            </div>

            {/* Signup Button */}
            <button
              type="submit"
              className="w-full hover:bg-gray-800 bg-black text-white py-2.5 rounded-lg shadow-sm"
            >
              Sign Up
            </button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-xs text-gray-600">
              Already have an account?{" "}
              <Link href="/" className="text-black font-medium hover:underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
