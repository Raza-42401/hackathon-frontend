"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AiOutlineHome, AiFillHome } from "react-icons/ai";
import { FaHeart, FaRegHeart, FaRegUser, FaUser } from "react-icons/fa";
import { GoSearch } from "react-icons/go";
import { RiShoppingBag3Line, RiShoppingBag3Fill } from "react-icons/ri";
import SearchSidebar from "./SearchSidebar";
import { useStore } from "../../store/store";

const sampleProducts = [
  { id: 1, name: "Whey Protein" },
  { id: 2, name: "Creatine Monohydrate" },
  { id: 3, name: "Pre-Workout" },
  { id: 4, name: "Multivitamin" },
];

const navItems = [
  { name: "Home", href: "/", icon: AiOutlineHome, activeIcon: AiFillHome },
  {
    name: "Shop",
    href: "/shop",
    icon: RiShoppingBag3Line,
    activeIcon: RiShoppingBag3Fill,
  },
  { name: "Search", href: "#", icon: GoSearch, activeIcon: GoSearch },
  {
    name: "Wishlist",
    href: "/shop/wishlist",
    icon: FaRegHeart,
    activeIcon: FaHeart,
  },
  {
    name: "Profile",
    href: "/signup",
    icon: FaRegUser,
    activeIcon: FaUser,
  },
];

const MobileBottomNav = () => {
  const pathname = usePathname();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState(sampleProducts);
  const { wishlist } = useStore(); // ✅ Only wishlist used now

  // Search handler
  const handleSearch = (value) => {
    setQuery(value);
    const results = sampleProducts.filter((item) =>
      item.name.toLowerCase().includes(value.toLowerCase())
    );
    setFiltered(results);
  };

  return (
    <>
      {/* ✅ Search Sidebar */}
      <SearchSidebar
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSearch={handleSearch}
        query={query}
        setQuery={setQuery}
      />

      {/* ✅ Bottom Navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-[100] rounded-t-3xl bg-white shadow-lg md:hidden"
        style={{
          boxShadow:
            "0 -4px 10px -1px rgba(0, 0, 0, 0.1), 0 -2px 4px -2px rgba(0, 0, 0, 0.1)",
        }}
      >
        <ul className="grid grid-cols-5 items-center h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const ActiveIcon = item.activeIcon;
            const isSearch = item.name === "Search";
            const isWishlist = item.name === "Wishlist";
            const isProfile = item.name === "Profile";
            const isActive = pathname === item.href;

            return (
              <li key={item.name} className="flex justify-center relative">
                {/* 🔍 Search Button */}
                {isSearch ? (
                  <button
                    onClick={() => setIsSearchOpen(true)}
                    className="flex flex-col items-center justify-center w-16 h-16 -mt-7 border-4 border-white rounded-full bg-black text-white transition-all duration-300"
                  >
                    <Icon size={30} />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={`flex flex-col items-center justify-center px-2 py-1 transition-all duration-300 ${
                      isActive
                        ? "text-black font-semibold"
                        : "text-gray-500 hover:text-black"
                    }`}
                  >
                    {/* ❤️ Wishlist with count */}
                    {isWishlist && wishlist.length > 0 ? (
                      <div className="relative">
                        {isActive ? (
                          <ActiveIcon size={24} className="text-black" />
                        ) : (
                          <Icon size={24} className="text-gray-500" />
                        )}
                        <span className="absolute -top-2 -right-3 border border-black bg-white text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                          {wishlist.length}
                        </span>
                      </div>
                    ) : (
                      <>
                        {isActive ? (
                          <ActiveIcon size={24} className="text-black" />
                        ) : (
                          <Icon size={24} className="text-gray-500" />
                        )}
                      </>
                    )}

                    {/* Label */}
                    <span
                      className={`text-[10px] mt-1 ${
                        isActive ? "text-black font-semibold" : "text-gray-500"
                      }`}
                    >
                      {item.name}
                    </span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
};

export default MobileBottomNav;
