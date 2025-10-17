"use client";

import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { FaMicrophone, FaMicrophoneSlash } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";

const ProductSearch = ({ onSearch }) => {
  const [query, setQuery] = useState("");
  const [micActive, setMicActive] = useState(false);
  const searchRef = useRef(null);
  const recognitionRef = useRef(null);

  const SpeechRecognition =
    typeof window !== "undefined" &&
    (window.SpeechRecognition || window.webkitSpeechRecognition);

  // Debounce function for live search
  const debounce = useCallback((fn, delay) => {
    let timeout;
    return (value) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => fn(value), delay);
    };
  }, []);

  // Debounced search trigger
  const handleSearch = useMemo(
    () =>
      debounce((searchQuery) => {
        if (onSearch) onSearch(searchQuery);
      }, 300),
    [onSearch, debounce]
  );

  // Handle input text
  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    handleSearch(value);
  };

  // Voice recognition setup
  useEffect(() => {
    if (typeof window === "undefined" || !SpeechRecognition) return;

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
      handleSearch(transcript);
      searchRef.current?.focus();
    };

    recognitionRef.current = recognitionInstance;

    return () => recognitionInstance.stop();
  }, [handleSearch, SpeechRecognition]);

  // Mic toggle
  const handleVoiceSearch = useCallback(() => {
    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported in this browser.");
      return;
    }

    const recognition = recognitionRef.current;
    if (!recognition) return;

    try {
      micActive ? recognition.stop() : recognition.start();
    } catch (error) {
      console.error(error);
    }
  }, [micActive, SpeechRecognition]);

  return (
    <div className="w-full mb-6 sm:mb-10 mx-auto p-2 sm:p-4">
      <div className="relative flex items-center justify-center mx-auto w-5/6 border border-gray-300 rounded-full bg-white shadow-md focus-within:shadow-lg transition-shadow duration-300">
        <div className="pl-4">
          <FiSearch className="text-gray-500 w-5 h-5" />
        </div>

        <input
          ref={searchRef}
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={handleInputChange}
          className="w-full pl-6 pr-12 py-3 sm:py-4 text-sm text-gray-800 outline-none rounded-full"
        />

        <button
          onClick={handleVoiceSearch}
          aria-label={micActive ? "Stop voice search" : "Start voice search"}
          className="absolute right-3 p-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          {micActive ? (
            <FaMicrophoneSlash size={18} />
          ) : (
            <FaMicrophone size={18} />
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductSearch;
