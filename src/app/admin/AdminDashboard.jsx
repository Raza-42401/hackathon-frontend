"use client";

import { useState, lazy, Suspense, useEffect } from "react";
import { useStore } from "../../store/store"; // Tumhara Zustand store
import { usePathname } from "next/navigation";
import MainContent from "../../components/admin/AdminMainContent";

// Lazy load admin subpages
const AddProductForm = lazy(() => import("../../components/admin/AdminAddProductForm"));
const DashboardOverview = lazy(() => import("../../components/admin/AdminDashboardOverview"));
const OrdersTable = lazy(() => import("../../components/admin/AdminOrdersTable"));
const ProductTable = lazy(() => import("../../components/admin/AdminProductTable"));
const Settings = lazy(() => import("../../components/admin/AdminSettings"));
const UsersTable = lazy(() => import("../../components/admin/AdminUsersTable"));

export default function AdminDashboard({ initialRole }) {
  const { role, isLoading, setUserInfo, setRole } = useStore(); // Updated destructuring
  const pathname = usePathname();

  const [activeRoute, setActiveRoute] = useState(pathname || "/admin");

  // Sync initial role from server on mount
  useEffect(() => {
    if (initialRole && !role && !isLoading) {
      setUserInfo({ role: initialRole }); // Use setUserInfo with role
      setRole(initialRole); // Explicitly set role
    }
    // Sync activeRoute with pathname
    if (pathname && pathname !== activeRoute) {
      setActiveRoute(pathname);
    }
  }, [initialRole, role, isLoading, setUserInfo, setRole, pathname, activeRoute]);

  const renderContent = () => {
    switch (activeRoute) {
      case "/admin":
        return (
          <Suspense
            fallback={
              <div className="px-4 py-4 animate-pulse">
                {/* Header Section */}
                <div className="flex justify-between items-center mb-6">
                  <div className="h-8 sm:h-10 w-48 bg-gray-200 rounded-lg"></div>
                  <div className="h-10 w-24 bg-gray-200 rounded-full"></div>
                </div>

                {/* User and Time Boxes */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="flex gap-4 items-center border border-gray-200 bg-gray-100 sm:w-[480px] p-4 rounded-xl">
                    <div className="w-40 h-40 rounded-full bg-gray-200"></div>
                    <div className="flex flex-col justify-start gap-3">
                      <div className="h-8 sm:h-10 w-32 bg-gray-200 rounded-lg"></div>
                      <div className="h-6 w-64 bg-gray-200 rounded-lg"></div>
                    </div>
                  </div>
                  <div className="flex gap-4 items-center border border-gray-200 bg-gray-100 sm:w-[480px] p-4 rounded-xl">
                    <div className="w-40 h-40 rounded-full bg-gray-200 flex items-center justify-center">
                      <div className="w-24 h-24 bg-gray-300 rounded-full"></div>
                    </div>
                    <div className="flex flex-col justify-start gap-1">
                      <div className="h-8 sm:h-10 w-40 bg-gray-200 rounded-lg"></div>
                      <div className="h-6 w-48 bg-gray-200 rounded-lg"></div>
                    </div>
                  </div>
                </div>

                {/* Stats Grid Skeleton */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {Array(4)
                    .fill(0)
                    .map((_, index) => (
                      <div
                        key={index}
                        className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                          <div className="flex-1">
                            <div className="h-5 w-24 bg-gray-200 rounded-lg mb-2"></div>
                            <div className="h-8 w-32 bg-gray-200 rounded-lg"></div>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>

                {/* Chart Section Skeleton */}
                <div className="py-6">
                  <div className="h-64 sm:h-80 bg-gray-200 rounded-xl"></div>
                </div>
              </div>
            }
          >
            <DashboardOverview userRole="admin" />
          </Suspense>
        );
      case "/admin/products":
        return (
          <Suspense fallback={<div>Loading...</div>}>
            <ProductTable />
          </Suspense>
        );
      case "/admin/products/add":
        return (
          <Suspense fallback={<div>Loading...</div>}>
            <AddProductForm />
          </Suspense>
        );
      case "/admin/orders":
        return (
          <Suspense fallback={<div>Loading...</div>}>
            <OrdersTable />
          </Suspense>
        );
      case "/admin/users":
        return (
          <Suspense fallback={<div>Loading...</div>}>
            <UsersTable />
          </Suspense>
        );
      case "/admin/settings":
        return (
          <Suspense fallback={<div>Loading...</div>}>
            <Settings />
          </Suspense>
        );
      default:
        return <div>Page Not Found</div>;
    }
  };

  if (isLoading) return <div className="flex justify-center items-center h-screen">Loading...</div>;
  if (role !== "admin") return null; // Fallback, server already handles redirect

  return (
    <div className="flex min-h-screen container mx-auto">
      <div className="flex-1 flex flex-col">
        <MainContent>{renderContent()}</MainContent>
      </div>
    </div>
  );
}