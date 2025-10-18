"use client";

import { useState, lazy, Suspense, useEffect } from "react";
import { useStore } from "../../store/store";
import { usePathname } from "next/navigation";
import MainContent from "../../components/admin/AdminMainContent";

// Lazy load admin subpages (PDF ke mutabiq)
const AdminUploadReport = lazy(() => import("../../components/admin/AdminUploadReport"));
const AdminAddVitals = lazy(() => import("../../components/admin/AdminAddVitals"));
const AdminViewReport = lazy(() => import("../../components/admin/AdminViewReport"));
const AdminTimelineView = lazy(() => import("../../components/admin/AdminTimelineView"));

export default function AdminDashboard({ initialRole }) {
  const { role, isLoading, setUserInfo, setRole } = useStore();
  const pathname = usePathname();
  const [activeRoute, setActiveRoute] = useState(pathname || "/admin");

  // Sync initial role and activeRoute
  useEffect(() => {
    if (initialRole && !role && !isLoading) {
      setUserInfo({ role: initialRole });
      setRole(initialRole);
    }
    if (pathname && pathname !== activeRoute) {
      setActiveRoute(pathname);
    }
  }, [initialRole, role, isLoading, setUserInfo, setRole, pathname, activeRoute]);

  const renderContent = () => {
    switch (activeRoute) {
      case "/admin":
        return (
          <Suspense fallback={<div className="flex justify-center items-center h-screen">Loading Dashboard...</div>}>
            <AdminUploadReport /> {/* Default page dashboard me */}
          </Suspense>
        );
      case "/admin/upload-report":
        return (
          <Suspense fallback={<div>Loading Upload Report...</div>}>
            <AdminUploadReport />
          </Suspense>
        );
      case "/admin/add-vitals":
        return (
          <Suspense fallback={<div>Loading Add Vitals...</div>}>
            <AdminAddVitals />
          </Suspense>
        );
      case "/admin/view-report":
        return (
          <Suspense fallback={<div>Loading View Report...</div>}>
            <AdminViewReport />
          </Suspense>
        );
      case "/admin/timeline-view":
        return (
          <Suspense fallback={<div>Loading Timeline View...</div>}>
            <AdminTimelineView />
          </Suspense>
        );
      default:
        return <div className="flex justify-center items-center h-screen">Page Not Found</div>;
    }
  };

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  if (!role || role !== "user") {
    return <div className="flex justify-center items-center h-screen">Unauthorized or not logged in</div>;
  }

  return (
    <div className="flex min-h-screen container mx-auto">
  <div className="flex-1 flex flex-col">
    <MainContent>{renderContent()}</MainContent>
  </div>
</div>

  );
}
