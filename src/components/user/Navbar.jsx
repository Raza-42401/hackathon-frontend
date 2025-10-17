"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  FaRegUser,
  FaWhatsapp,
  FaTiktok,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";
import { FiHeart, FiShoppingCart } from "react-icons/fi";
import { CgMenuLeftAlt } from "react-icons/cg";
import { GoSearch } from "react-icons/go";
import SearchSidebar from "./SearchSidebar";
import ThemeToggle from "./ThemeToggle";
import { useStore } from "../../store/store";

export default function Navbar() {
  const pathname = usePathname();
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const { wishlist = [], cart = [], userInfo } = useStore();

  useEffect(() => {
    if (mobileMenuOpen) document.body.classList.add("overflow-hidden");
    else document.body.classList.remove("overflow-hidden");
    return () => document.body.classList.remove("overflow-hidden");
  }, [mobileMenuOpen]);

  const handleSearch = (value) => {
    if (value === "voice") {
      handleVoiceSearch();
      return;
    }
    setQuery(value || "");
  };

  const handleVoiceSearch = () => {
    const SpeechRecognition =
      typeof window !== "undefined" &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SpeechRecognition) {
      alert("Voice recognition is not supported in this browser.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.interimResults = false;

      recognition.onresult = (event) => {
        const voiceQuery = event.results[0][0].transcript;
        setQuery(voiceQuery);
        handleSearch(voiceQuery);
      };

      recognition.onerror = (e) => {
        console.error("Speech recognition error", e);
      };

      recognition.start();
    } catch (err) {
      console.error(err);
      alert("Voice search failed to start.");
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Our Stores", path: "/our-stores" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <nav className="bg-black sticky top-0 z-30">
        <div className="bg-white rounded-t-3xl shadow-md">
          <div className="container mx-auto px-4 sm:px-6 py-3 pt-4 lg:px-8 sm:py-5 flex items-center justify-between gap-4 relative">
            {/* Mobile Hamburger */}
            <div className="lg:hidden flex items-center">
              <button
                className="-ml-3 text-3xl text-gray-700"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
              >
                <CgMenuLeftAlt />
              </button>
            </div>

            {/* Logo Mobile */}
            <Link href="/" className="lg:hidden">
              <Image
                unoptimized
                width={60}
                height={40}
                priority
                className="-mt-3 sm:-mt-0 h-[40px] w-[60px]"
                src="/Images/spreadfit-logo-mob.jpg"
                alt="SpreadFitStore Logo"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-2">
              <Link href="/">
                <Image
                  unoptimized
                  width={86}
                  height={56}
                  priority
                  className="-my-3 h-[56px] w-[86px] mr-2"
                  src="/images/spreadfitstore-logo.webp"
                  alt="SpreadFitStore Logo"
                />
              </Link>

              {navLinks.map((link) => (
                <Link
                  href={link.path}
                  key={link.name}
                  className={`px-3 py-1 rounded-3xl transition-all ${
                    pathname === link.path
                      ? "bg-black text-white"
                      : "text-black"
                  } hover:bg-black hover:text-white`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Icons */}
            <div className="flex text-black items-center gap-4">
              <GoSearch
                className="hidden sm:flex text-2xl cursor-pointer -mr-1"
                onClick={() => setSearchOpen(true)}
                title="Search"
                role="button"
              />

              {/* Dynamic User Icon/Image */}
              <div className="relative">
                {userInfo ? (
                  <Link href="/profile">
                    <Image
                      unoptimized
                      width={26}
                      height={26}
                      className="rounded-full w-7 h-7 object-cover cursor-pointer border border-black"
                      src={
                        userInfo.image || // Google image if available
                        (userInfo.email && !userInfo.image
                          ? "/images/user.webp" // Default image for email login
                          : "/images/user.webp") // Fallback
                      }
                      alt="User Profile"
                    />
                  </Link>
                ) : (
                  <Link href="/signup" className="hidden sm:inline-flex">
                    <FaRegUser className="text-2xl cursor-pointer -mr-1 mt-1" />
                  </Link>
                )}
              </div>

              <Link href="/shop/wishlist" className="relative">
                <FiHeart className="text-2xl" />
                <span className="absolute -top-2 -right-3 bg-black text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {Array.isArray(wishlist) ? wishlist.length : 0}
                </span>
              </Link>

              <Link href="/shop/cart" className="relative">
                <FiShoppingCart className="text-2xl" />
                <span className="absolute -top-2 -right-3 bg-black text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {Array.isArray(cart) ? cart.length : 0}
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Sidebar Menu */}
        <div
          className={`lg:hidden fixed inset-0 z-50 transition-all duration-300 ${
            mobileMenuOpen ? "bg-black bg-opacity-50" : "pointer-events-none"
          }`}
        >
          <div
            className={`fixed top-0 left-0 h-screen rounded-r-2xl w-3/4 bg-white shadow-lg transform transition-transform duration-300 z-50 overflow-y-auto touch-action-auto ${
              mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="text-black space-y-1 p-4">
              <div className="flex flex-col">
                <Image
                  unoptimized
                  width={60}
                  height={40}
                  priority
                  className="mb-4 -mt-1 mx-auto h-[40px] w-[60px]"
                  src="/Images/spreadfit-logo-mob.jpg"
                  alt="SpreadFitStore Logo"
                />

                {navLinks.map((link) => (
                  <Link
                    href={link.path}
                    key={link.name}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block py-2 px-3 rounded hover:bg-gray-200 ${
                      pathname === link.path ? "bg-black text-white" : ""
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="flex justify-between items-center text-black border-t border-gray-500 py-4">
                <h3 className="text-sm font-medium">Switch Theme</h3>
                <ThemeToggle />
              </div>

              <div className="border-t border-gray-500 pt-4 flex flex-col gap-2">
                <h4 className="text-lg font-semibold">Follow Us</h4>
                <div className="flex gap-4 justify-start text-2xl">
                  <a
                    href="https://wa.me/+923114601762"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                    aria-label="WhatsApp"
                  >
                    <FaWhatsapp />
                  </a>
                  <a
                    href="https://www.tiktok.com/@your-username"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                    aria-label="TikTok"
                  >
                    <FaTiktok />
                  </a>
                  <a
                    href="https://instagram.com/your-username"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                    aria-label="Instagram"
                  >
                    <FaInstagram />
                  </a>
                  <a
                    href="https://facebook.com/your-page"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                    aria-label="Facebook"
                  >
                    <FaFacebook />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Close on outside click */}
          <div
            className={`absolute inset-0 z-40 transition-opacity duration-300 ${
              mobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            onClick={() => setMobileMenuOpen(false)}
          />
        </div>

        {/* Search Sidebar */}
        <SearchSidebar
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSearch={(value) => handleSearch(value)}
          query={query}
          setQuery={setQuery}
        />
      </nav>
    </>
  );
}