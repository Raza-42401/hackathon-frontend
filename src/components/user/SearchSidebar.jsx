"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { FaMicrophone, FaMicrophoneSlash } from "react-icons/fa";
import Link from "next/link";

// Dummy product data
const dummyProducts = [
  {
    id: 1,
    name: "Whey Protein",
    brand: "SpreadFit",
    category: "Protein",
    sizes: [{ price: 3500, fixedPrice: 4000, value: "1kg", deleted: false }],
    servings: [],
    main_image: "/Images/placeholder.png",
  },
  {
    id: 2,
    name: "Vitamin C",
    brand: "SpreadFit",
    category: "Vitamins",
    sizes: [{ price: 800, fixedPrice: 1000, value: "100 tablets", deleted: false }],
    servings: [],
    main_image: "/Images/placeholder.png",
  },
  {
    id: 3,
    name: "Creatine Monohydrate",
    brand: "SpreadFit",
    category: "Supplements",
    sizes: [{ price: 2000, fixedPrice: 2500, value: "500g", deleted: false }],
    servings: [],
    main_image: "/Images/placeholder.png",
  },
];

// List of categories from dummy data
const dummyCategories = [...new Set(dummyProducts.map((p) => p.category))];

const SearchSidebar = ({ isOpen, onClose, onSearch, query, setQuery }) => {
  const sidebarRef = useRef(null);
  const [micActive, setMicActive] = useState(false);
  const [filteredItems, setFilteredItems] = useState(dummyCategories);

  const SpeechRecognition =
    typeof window !== "undefined" &&
    (window.SpeechRecognition || window.webkitSpeechRecognition);
  const [recognition, setRecognition] = useState(null);

  // Debounce function
  const debounce = useCallback((fn, delay) => {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => fn(...args), delay);
    };
  }, []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const searchItems = useCallback(
    debounce((searchQuery) => {
      if (!searchQuery.trim()) {
        setFilteredItems(dummyCategories);
        return;
      }

      const categoryMatch = dummyCategories.filter((c) =>
        c.toLowerCase().includes(searchQuery.toLowerCase())
      );
      const productMatch = dummyProducts.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

      setFilteredItems([...categoryMatch, ...productMatch]);
    }, 300),
    []
  );

  useEffect(() => {
    searchItems(query);
  }, [query, searchItems]);

  // Close sidebar on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Speech Recognition setup
  useEffect(() => {
    if (!SpeechRecognition) return;

    const recognitionInstance = new SpeechRecognition();
    recognitionInstance.continuous = false;
    recognitionInstance.lang = "en-US";
    recognitionInstance.interimResults = false;

    recognitionInstance.onstart = () => setMicActive(true);
    recognitionInstance.onend = () => setMicActive(false);
    recognitionInstance.onerror = () => setMicActive(false);
    recognitionInstance.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      onSearch(transcript);
    };

    setRecognition(recognitionInstance);

    return () => recognitionInstance.stop();
  }, [SpeechRecognition, onSearch, setQuery]);

  const handleVoiceSearch = () => {
    if (!recognition) {
      alert("Speech Recognition is not supported in this browser.");
      return;
    }

    try {
      micActive ? recognition.stop() : recognition.start();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 bg-black bg-opacity-50 flex justify-end transition-opacity duration-300 ${
        isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        ref={sidebarRef}
        className={`bg-white rounded-s-2xl text-black h-full p-3 sm:p-5 sm:w-80 shadow-2xl flex flex-col transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-4 -mt-1 flex items-center justify-between">
          <Image
            unoptimized
            width={60}
            height={40}
            priority
            className="mx-auto h-[40px] w-[60px]"
            src="/Images/spreadfit-logo-mob.jpg"
            alt="SpreadFit Store Logo"
          />
          <button onClick={onClose} className="text-gray-600 mt-[10px] hover:text-gray-900">
            ✕
          </button>
        </div>

        <div className="relative flex items-center w-full border border-green-300 rounded-full px-3 py-2 bg-gray-100 mb-4 shadow-sm">
          <input
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              onSearch(e.target.value);
            }}
            className="flex-grow outline-none text-sm bg-transparent text-black truncate"
          />
          <button
            onClick={handleVoiceSearch}
            className="absolute right-3 text-gray-600 hover:text-gray-900 cursor-pointer"
          >
            {micActive ? <FaMicrophoneSlash size={18} /> : <FaMicrophone size={18} />}
          </button>
        </div>

        <ul className="overflow-y-auto space-y-1 max-h-[60vh]">
          {filteredItems.map((item, index) =>
            typeof item === "string" ? (
              <li
                key={`category-${index}`}
                className="p-2 text-sm rounded hover:bg-gray-100 text-black cursor-pointer"
                onClick={() => {
                  setQuery(item);
                  onSearch(item);
                }}
              >
                {item}
              </li>
            ) : (
              <Link key={item.id} href={`/product/${item.id}`}>
                <li
                  className="p-2 text-sm rounded border hover:bg-gray-100 text-black cursor-pointer flex items-center space-x-3"
                  onClick={() => {
                    setQuery(item.name);
                    onSearch(item.name);
                    onClose();
                  }}
                >
                  <Image
                    unoptimized
                    src={item.main_image || "/Images/placeholder.png"}
                    alt={item.name}
                    width={40}
                    height={40}
                    className="object-cover w-[40px] h-[40px] rounded"
                  />
                  <div>
                    <p className="text-xs text-gray-600">{item.brand}</p>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs">
                      Rs.{item.sizes[0].price} ({item.sizes[0].value}){" "}
                      {item.sizes[0].price !== item.sizes[0].fixedPrice && (
                        <span className="line-through text-gray-500">
                          Rs.{item.sizes[0].fixedPrice}
                        </span>
                      )}
                    </p>
                  </div>
                </li>
              </Link>
            )
          )}
          {filteredItems.length === 0 && (
            <li className="p-2 text-sm text-gray-500">No results found.</li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default SearchSidebar;
