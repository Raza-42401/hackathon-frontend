"use client";

import Link from "next/link";
import React from "react";

function BreadCrumb({ crumbs, heading, description }) {
  return (
    <div className="container flex mx-auto flex-col gap-4 px-4 sm:px-6 lg:px-8 my-5 sm:my-10">
      <nav className="flex" aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
          <li className="inline-flex items-center">
            <Link
              href="/"
              className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-black dark:text-gray-300 dark:hover:text-white"
            >
              <svg
                className="w-3 h-3 me-2.5"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z" />
              </svg>
              Home
            </Link>
          </li>

          {crumbs.map((crumb, index) => (
            <li key={index}>
              <div className="flex items-center">
                <svg
                  className="rtl:rotate-180 w-3 h-3 text-gray-400 dark:text-gray-500 mx-1"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 6 10"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 9 4-4-4-4"
                  />
                </svg>
                <Link
                  href={crumb.href}
                  className="ms-1 text-sm font-medium text-gray-700 hover:text-black md:ms-2 dark:text-gray-300 dark:hover:text-white"
                >
                  {crumb.label}
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </nav>

      {heading && (
        <h1 className="sm:text-4xl text-[28px] font-extrabold text-black dark:text-white">
          {heading}
        </h1>
      )}
      {description && (
        <p className="text-gray-700 dark:text-gray-300 text-sm leading-snug">
          {description}
        </p>
      )}
    </div>
  );
}

export default BreadCrumb;
