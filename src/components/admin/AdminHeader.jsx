"use client";

import { Menu, User } from "lucide-react";
import Link from "next/link";

export default function Header({ toggleSidebar }) {
  return (
    <header className="items-center justify-between">
      <button className="lg:hidden" onClick={toggleSidebar}>
        <Menu className="w-6 h-6 text-gray-600" />
      </button>
      <div className="flex items-center sm:justify-between space-x-4">
        <div className="flex items-center space-x-2">
          <User className="w-5 h-5 text-gray-600" />
          <span className="text-gray-700">Admin</span>
        </div>
        <Link href="/">
          <button className="text-white border bg-black py-2 px-4 rounded-xl hover:text-black hover:bg-white">
            Logout
          </button>
        </Link>
      </div>
    </header>
  );
}