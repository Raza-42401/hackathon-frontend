"use client";

import {
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaFacebook,
} from "react-icons/fa";
import { FiMoon, FiSun } from "react-icons/fi";
import { useStore } from "../../store/store";
import { useEffect, useRef, useState } from "react";

export default function NavTop() {
  const theme = useStore((state) => state.theme);
  const toggleTheme = useStore((state) => state.toggleTheme);

  // DESKTOP LONG SLOGANS
  const desktopSlogans = [
    "🏋️ Welcome to Spread Fit Store | 🔥 Fuel Your Fitness Daily",
    "✨ Welcome to Pakistan’s #1 Fitness Store",
    "🚞 Premium Gym Gear & Supplements in One Place",
    "🌙 Day or Night, We’re Here for Your Fitness",
    "🧬 Authenticity. Power. Performance. Spread Fit Store.",
  ];

  // MOBILE SHORT SLOGANS
  const mobileSlogans = [
    "🏋️ Welcome to Spread Fit Store",
    "🔥 Fuel Your Fitness Daily",
    "💪 Train Smart, Get Stronger",
    "🏋️ Best Gear. Best Results.",
    "✅ Only 100% Authentic",
    "🥤 Protein & Supplements",
    "🛒 Gym Accessories Here",
    "🎯 Trusted by Athletes",
    "🚚 Fast & Safe Delivery",
    "🌙 Shop Anytime, Anywhere",
    "📦 Premium Gym Essentials",
  ];

  const containerRef = useRef(null);
  const mobileRef = useRef(null);
  const [index, setIndex] = useState(0);
  const itemHeight = 20;

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [theme]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Desktop scroll
  useEffect(() => {
    const current = containerRef.current;
    if (!current) return;

    current.style.transition = "transform 0.5s ease-in-out";
    current.style.transform = `translateY(-${
      (index % desktopSlogans.length) * itemHeight
    }px)`;
  }, [index, desktopSlogans.length]);

  // Mobile scroll
  useEffect(() => {
    const current = mobileRef.current;
    if (!current) return;

    current.style.transition = "transform 0.5s ease-in-out";
    current.style.transform = `translateY(-${
      (index % mobileSlogans.length) * itemHeight
    }px)`;
  }, [index, mobileSlogans.length]);

  return (
    <div className="bg-black text-white text-xs sm:text-sm w-full overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 py-3 flex justify-between items-center">
        {/* Left Social Icons */}
        <div className="hidden sm:flex text-xl items-center gap-4">
          <a
            href="https://wa.me/+923372137737"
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

        {/* Desktop slogan scrolling */}
        <div className="relative h-[20px] w-[270px] -mb-1 sm:mb-0 sm:w-auto overflow-hidden text-center mx-auto font-medium text-[12px] sm:text-sm tracking-wide">
          {/* Desktop version */}
          <div ref={containerRef} className="hidden sm:block">
            {[...desktopSlogans, ...desktopSlogans].map((line, i) => (
              <div key={i} className="h-[20px]">
                {line}
              </div>
            ))}
          </div>

          {/* Mobile version */}
          <div ref={mobileRef} className="block sm:hidden">
            {[...mobileSlogans, ...mobileSlogans].map((line, i) => (
              <div key={i} className="h-[20px]">
                {line}
              </div>
            ))}
          </div>
        </div>

        {/* Theme Toggle */}
        <div className="hidden sm:flex w-28 justify-end items-center">
          <button onClick={toggleTheme} className="text-xl">
            {theme === "light" ? <FiSun /> : <FiMoon />}
          </button>
        </div>
      </div>
    </div>
  );
}
