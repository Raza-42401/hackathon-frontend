import React from "react";
import { BiChevronLeft, BiChevronRight } from "react-icons/bi";

const Pagination = ({ currentPage = 1, totalPages = 5, onPageChange }) => {
  return (
    <div className="flex items-center justify-center gap-2 mx-2 my-10">
      {/* Prev Button */}
      <button
        disabled={currentPage === 1}
        className={`p-2 rounded-full border border-gray-300 hover:bg-gray-100 transition ${
          currentPage === 1 ? "opacity-50 cursor-not-allowed dark:bg-white" : ""
        }`}
        onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
      >
        <BiChevronLeft size={22} className="text-black" />
      </button>

      {/* Page Numbers */}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          className={`w-9 h-9 rounded-full text-sm font-medium border transition-all ${
            page === currentPage
              ? "bg-black text-white border-black dark:border-white"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
          }`}
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}

      {/* Next Button */}
      <button
        disabled={currentPage === totalPages}
        className={`p-2 rounded-full border border-gray-500 hover:bg-gray-100 transition ${
          currentPage === totalPages
            ? "opacity-50 cursor-not-allowed dark:bg-white"
            : ""
        }`}
        onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
      >
        <BiChevronRight size={22} className="text-black" />
      </button>
    </div>
  );
};

export default Pagination;
