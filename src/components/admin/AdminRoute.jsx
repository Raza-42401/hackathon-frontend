"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "../../store/store"; // Update path if your store file is elsewhere

export default function AdminRoute({ children }) {
  const router = useRouter();
  const { userInfo, role } = useStore();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Delay to ensure state is loaded
    const timer = setTimeout(() => {
      console.log("Checking role:", role, "userInfo:", userInfo); // Debug
      // Case 1: User not logged in
      if (!userInfo) {
        router.replace("/login");
        return;
      }

      // Case 2: Logged in but not admin
      if (role !== "admin") {
        router.replace("/shop");
        return;
      }
      setIsChecking(false);
    }, 100); // 100ms delay to allow state sync

    return () => clearTimeout(timer);
  }, [userInfo, role, router]);

  // Show loading or null until check completes
  if (isChecking) return null;

  return <>{children}</>;
}