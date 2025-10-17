"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FaHome,
  FaBox,
  FaPlus,
  FaShoppingCart,
  FaUsers,
  FaCog,
  FaGift,
  FaUserFriends,
} from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import { FaTicket } from "react-icons/fa6";
import { usePathname } from "next/navigation";
import { RiAdminFill } from "react-icons/ri";

const navLinks = [
  { label: "Dashboard", href: "/admin", icon: <FaHome className="w-5 h-5" /> },
  { label: "Add Product", href: "/admin/products/add", icon: <FaPlus className="w-5 h-5" /> },
  { label: "Products", href: "/admin/products", icon: <FaBox className="w-5 h-5" /> },
  { label: "Coupons", href: "/admin/coupons", icon: <FaTicket className="w-5 h-5" /> },
  { label: "Orders", href: "/admin/orders", icon: <FaShoppingCart className="w-5 h-5" /> },
  { label: "Users", href: "/admin/users", icon: <FaUsers className="w-5 h-5" /> },
  { label: "Contact", href: "/admin/contact", icon: <FaUserFriends className="w-5 h-5" /> },
  { label: "Settings", href: "/admin/settings", icon: <FaCog className="w-5 h-5" /> },
];

export default function Sidebar({ isOpen, toggleSidebar, setActiveRoute }) {
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <>
      <aside
        style={{ boxShadow: "2px 0 25px rgba(0, 0, 0, 0.1)" }}
        className={`fixed min-h-screen overflow-y-auto hide-scrollbar inset-y-0 left-0 z-50 sm:z-40 lg:z-20 w-64 bg-white transform transition-transform duration-300 lg:static lg:transform-none ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-300 dark:border dark:border-gray-300 px-4 h-16">
          <h2 className="text-xl font-bold text-gray-900 flex gap-1 items-center">
            <RiAdminFill /> Admin Dashboard
          </h2>
          <button className="lg:hidden" onClick={toggleSidebar}>
            <RxCross2 className="text-lg text-gray-600" />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {navLinks.map((link) => {
            const isExactMatch = pathname === link.href;
            const isDeepMatch =
              pathname.startsWith(link.href + "/") &&
              !navLinks.some(
                (other) =>
                  other.href !== link.href && pathname === other.href
              );

            const isActive = isExactMatch || isDeepMatch;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActiveRoute(link.href); // Set active route
                  if (isMobile) toggleSidebar();
                }}
                className={`flex items-center p-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-green-100 text-green-700 font-semibold shadow-lg border border-gray-300"
                    : "text-gray-700 hover:bg-green-50 hover:text-green-600 hover:shadow-lg"
                }`}
              >
                {link.icon}
                <span className="ml-3">{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
}