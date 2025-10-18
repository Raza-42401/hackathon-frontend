"use client";

import { usePathname } from "next/navigation";
import { Suspense, lazy, useMemo, useState } from "react";
import NavTop from "../components/user/NavTop";
import Navbar from "../components/user/Navbar";
import ScrollToTopButton from "../components/user/ScrollToTopButton";
import MobileBottomNav from "../components/user/MobileBottomNav";
import Footer from "../components/user/Footer";
import WhatsAppButton from "../components/user/WhatsAppButton";
// import AdminSidebar from "../components/admin/AdminSidebar";
import Chatbot from "../components/user/Chatbot";


export default function ClientLayout({ children }) {
  const pathname = usePathname();
  const [activeRoute, setActiveRoute] = useState(pathname);

  // Wrap authPages in useMemo to stabilize the reference
  const authPages = useMemo(() => [
    "/",
    "/login",
    "/signup",
    "/reset",
  ], []);

  // Check if pathname is a dynamic updatepassword route
  const hideLayout = useMemo(() => {
    return authPages.includes(pathname) || pathname.startsWith("/updatepassword/") && pathname !== "/updatepassword";
  }, [pathname, authPages]);

  return (
    <>
      {/* Navbars for all pages except auth */}
      {!hideLayout && (
        <>
          <NavTop />
          <Navbar />
          {/* <AdminSidebar /> */}
        </>
      )}

      <div className="flex container mx-auto">
        <div className="w-full flex flex-col">
          <main className="flex-1">{children}</main>
        </div>
      </div>

      {/* Bottom Layouts for all except auth */}
      {!hideLayout && (
        <>
          <Suspense fallback={<div className="text-center text-gray-600">Loading Scroll Button...</div>}>
            <ScrollToTopButton />
            {/* <WhatsAppButton /> */}
          </Suspense>
          <Chatbot />
          <MobileBottomNav />
          <Footer />
        </>
      )}
    </>
  );
}