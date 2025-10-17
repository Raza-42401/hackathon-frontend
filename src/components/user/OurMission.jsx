"use client";

import React from "react";
import Image from "next/image";

const StatBox = ({ icon, number, label }) => (
  <div className="bg-white dark:bg-[#1a1a1a] p-6 rounded-xl shadow-sm border border-gray-300 dark:border-gray-700 transition-colors duration-300">
    <div className="text-black dark:text-white mb-4">{icon}</div>
    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
      {number}
    </h3>
    <p className="text-gray-600 dark:text-gray-400">{label}</p>
  </div>
);

export default function OurMission({ heading, description, stats, imageSrc, aliSrc }) {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-12 bg-white dark:bg-[#0A0A0A] transition-colors duration-300">
      <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            <span>{heading}</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            {description}
          </p>
          <div className="grid grid-cols-2 gap-8 mt-8">
            {stats.map((stat, index) => (
              <StatBox
                key={index}
                icon={stat.icon}
                number={stat.number}
                label={stat.label}
              />
            ))}
          </div>
        </div>
        <div className="relative h-auto rounded-2xl overflow-hidden shadow-xl">
          <Image
            src={imageSrc}
            alt="spreadfitstore-spreadfit-spreadstore-speedstore-alirazadev"
            width={600}
            height={600}
            className="object-cover w-full h-full"
            loading="lazy"
            unoptimized
          />
        </div>
      </div>
    </section>
  );
}
