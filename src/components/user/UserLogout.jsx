"use client";

import { useRouter } from "next/navigation";
import { useStore } from "../../store/store"; // Tumhara Zustand store

export default function UserLogout() {
  const router = useRouter();
  const { role, logoutUser } = useStore(); // Zustand se logoutUser action use kiya

  const handleLogout = async () => {
    try {
      // Backend se logout call
      await logoutUser(); // Zustand action call

      // Redirect to home page
      router.replace("/");
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors duration-200"
    >
      Logout
    </button>
  );
}