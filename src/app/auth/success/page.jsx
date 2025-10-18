"use client";

export const dynamic = "force-dynamic";

import { useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useStore } from "../../../store/store";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { FaGoogle } from "react-icons/fa";

// Loading fallback component
function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-[#1a1a1a] px-4 sm:px-6 lg:px-8">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 max-w-md w-full border border-gray-300 dark:border-gray-700">
        <div className="flex flex-col items-center gap-6">
          <div className="animate-pulse">
            <div className="w-16 h-16 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
              <FaGoogle className="text-2xl" />
            </div>
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white text-center">
            Logging you in with Google
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 text-center">
            Please wait while we authenticate your account... 😎
          </p>
        </div>
      </div>
    </div>
  );
}

// Main content
function GoogleSuccessContent() {
  const params = useSearchParams();
  const router = useRouter();
  const { setUserInfo, setRole } = useStore();

  useEffect(() => {
    const name = params.get("name");
    const email = params.get("email");
    const image = params.get("image");
    const token = params.get("token");

    if (name && email && token) {
      // Set as normal user
      const role = "user";
      setUserInfo({ name, email, role, image, token });
      setRole(role);

      Cookies.set("token", token, {
        expires: 7,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        path: "/",
      });

      toast.success("Login successful!");

      // Redirect all users to /admin
      setTimeout(() => {
        router.push("/admin");
      }, 1000);
    } else {
      toast.error("Authentication failed. Redirecting to login...");
      router.push("/login");
    }
  }, [params, router, setUserInfo, setRole]);

  return LoadingFallback();
}

// Export with suspense
export default function GoogleSuccess() {
  return <Suspense fallback={<LoadingFallback />}><GoogleSuccessContent /></Suspense>;
}
