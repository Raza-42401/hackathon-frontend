// components/ScrollToTopButton.jsx

"use client"; // if you're using Next.js 13+ app directory

import { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="cursor-pointer fixed bottom-[73px] sm:bottom-4 left-2 sm:left-3 z-30 p-3 sm:p-4 rounded-full 
        bg-gray-500 border border-white/30
        text-xl shadow-xl text-white hover:bg-gray-900 
        transition-colors duration-1000 ease-in-out"
      aria-label="Scroll to Top"
    >
      <FaArrowUp />
    </button>
  );
};

export default ScrollToTopButton;
