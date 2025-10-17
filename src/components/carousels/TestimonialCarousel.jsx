"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState, useCallback } from "react";
import clsx from "clsx";

export const TestimonialCarousel = ({ children, className }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    slidesToScroll: 1,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className={clsx("relative w-full", className)}>
      {/* Left button */}
      <button
        className="absolute top-1/2 -translate-y-1/2 -left-3 z-10 rounded-full p-4 bg-white dark:bg-black text-black dark:text-white dark:border dark:border-white dark:hover:bg-white dark:hover:text-black shadow-md hover:bg-black hover:text-white border border-gray-400"
        variant="outline"
        size="icon"
        onClick={() => emblaApi?.scrollPrev()}
        disabled={!canScrollPrev}
      >
        <svg className="h-4 w-4" viewBox="0 0 532 532" fill="currentColor">
          <path d="M355.66 11.354c13.793-13.805 36.208-13.805 50.001 0 13.785 13.804 13.785 36.238 0 50.034L201.22 266l204.442 204.61c13.785 13.805 13.785 36.239 0 50.044-13.793 13.796-36.208 13.796-50.002 0L126.328 290.2a35.065 35.065 0 0 1 0-50.4L355.66 11.354Z" />
        </svg>
      </button>

      {/* Right button */}
      <button
        className="absolute top-1/2 -translate-y-1/2 -right-3 z-10 rounded-full p-4 bg-white dark:bg-black text-black dark:text-white dark:border dark:border-white dark:hover:bg-white dark:hover:text-black shadow-md hover:bg-black hover:text-white border border-gray-400"
        variant="outline"
        size="icon"
        onClick={() => emblaApi?.scrollNext()}
        disabled={!canScrollNext}
      >
        <svg className="h-4 w-4" viewBox="0 0 532 532" fill="currentColor">
          <path d="M176.34 520.646c-13.793 13.805-36.208 13.805-50.001 0-13.785-13.804-13.785-36.238 0-50.034L330.78 266 126.34 61.391c-13.785-13.805-13.785-36.239 0-50.044 13.793-13.796 36.208-13.796 50.002 0l229.332 229.454a35.065 35.065 0 0 1 0 50.4L176.34 520.646Z" />
        </svg>
      </button>

      {/* Carousel Content */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex items-stretch">
          {children.map((child, index) => (
            <div
              key={index}
              className="flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_33.3333%] lg:flex-[0_0_25%] px-2"
            >
              <div className="h-full">{child}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
