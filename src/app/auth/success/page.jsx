"use client";

export const dynamic = "force-dynamic";

import { useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useStore } from "../../../store/store"; // update path according to your project
import { FaGoogle } from "react-icons/fa";

function GoogleSuccessContent() {
  const params = useSearchParams();
  const router = useRouter();
  const setUserInfo = useStore((state) => state.setUserInfo);
  const setRole = useStore((state) => state.setRole);

  useEffect(() => {
    const name = params.get("name");
    const email = params.get("email");
    const image = params.get("image");

    if (name && email) {
      setUserInfo({ name, email, image });
      setRole("user"); // default role
      router.push("/"); // redirect to homepage or dashboard
    }
  }, [params, router, setUserInfo, setRole]);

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
          <div className="w-full flex justify-center">
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full w-48 overflow-hidden">
              <div className="h-full bg-green-500 animate-slide" />
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300 text-center">
            Please wait while we authenticate your account... 😎
          </p>
        </div>
      </div>
    </div>
  );
}

export default function GoogleSuccess() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <GoogleSuccessContent />
    </Suspense>
  );
}