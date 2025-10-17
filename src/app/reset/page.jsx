"use client";

import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Reset() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    if (!email) return toast.error("Please enter your email");

    try {
      setLoading(true);
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/forgot-password `, {
        email,
      });

      if (res.data.success) {
        toast.success(res.data.message || "Reset link sent! Check your email.");
        setEmail("");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="w-full max-w-md mx-auto">
        {/* Main Card */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-md">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-black flex items-center justify-center shadow-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Reset Your Password</h1>
            <p className="text-gray-500 mt-2 text-sm">
              Enter your email address and we&apos;ll send you a link to reset your password
            </p>
          </div>

          {/* Form */}
          <form className="space-y-4" onSubmit={handleReset}>
            <div>
              <label
                htmlFor="resetEmail"
                className="block text-xs font-medium text-gray-600 mb-1 uppercase tracking-wider"
              >
                Email Address
              </label>
              <input
                id="resetEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="spreadfitness@gmail.com"
                className="w-full text-sm text-black bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent placeholder-gray-400"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full cursor-pointer transition-all duration-200 hover:bg-gray-800 bg-black text-white py-2.5 rounded-lg font-medium shadow-sm hover:shadow-md active:scale-[0.98]"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 my-6">
              <hr className="flex-grow border-gray-300" />
              <span className="text-gray-400 text-xs font-medium">OR</span>
              <hr className="flex-grow border-gray-300" />
            </div>

            <div className="text-center">
              <Link
                href="/signup"
                className="w-full cursor-pointer transition-all duration-200 hover:bg-gray-200 bg-white text-black py-2.5 rounded-lg font-medium flex items-center justify-center gap-2 border border-gray-300 shadow-sm hover:shadow-md active:scale-[0.98]"
              >
                Create New Account
              </Link>
            </div>
          </form>
        </div>

        {/* Footer Card */}
        <Link href="/login" className="block mt-4">
          <div className="bg-white p-4 rounded-xl border border-gray-200 text-center shadow-sm hover:shadow-lg">
            <p className="text-sm text-gray-600 font-medium">Back to Login</p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Reset;
