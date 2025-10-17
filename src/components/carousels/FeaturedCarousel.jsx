"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState, useCallback } from "react";
import clsx from "clsx"; // Optional: for safe class merging

export const FeaturedCarousel = ({ children, className }) => {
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
    <div className={clsx("relative", className)}>
      {/* Top-right nav buttons (desktop) */}
      <div className="hidden md:flex absolute -top-[90px] right-0 z-10 space-x-2 p-2">
        <button
          className=" rounded-full p-5 cursor-pointer bg-white dark:bg-black text-black dark:text-white dark:border dark:border-white dark:hover:bg-white dark:hover:text-black hover:bg-black hover:text-white border border-gray-800"
          variant="outline"
          size="icon"
          onClick={() => emblaApi?.scrollPrev()}
          disabled={!canScrollPrev}
        >
          <svg className="w-4 h-4 embla__button__svg" viewBox="0 0 532 532">
            <path
              fill="currentColor"
              d="M355.66 11.354c13.793-13.805 36.208-13.805 50.001 0 13.785 13.804 13.785 36.238 0 50.034L201.22 266l204.442 204.61c13.785 13.805 13.785 36.239 0 50.044-13.793 13.796-36.208 13.796-50.002 0a5994246.277 5994246.277 0 0 0-229.332-229.454 35.065 35.065 0 0 1-10.326-25.126c0-9.2 3.393-18.26 10.326-25.2C172.192 194.973 332.731 34.31 355.66 11.354Z"
            />
          </svg>
        </button>
        <button
          className="rounded-full p-5 cursor-pointer bg-white dark:bg-black text-black dark:text-white dark:border dark:border-white dark:hover:bg-white dark:hover:text-black hover:bg-black hover:text-white border border-gray-800"
          variant="outline"
          size="icon"
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canScrollNext}
        >
          <svg className="w-4 h-4 embla__button__svg" viewBox="0 0 532 532">
            <path
              fill="currentColor"
              d="M176.34 520.646c-13.793 13.805-36.208 13.805-50.001 0-13.785-13.804-13.785-36.238 0-50.034L330.78 266 126.34 61.391c-13.785-13.805-13.785-36.239 0-50.044 13.793-13.796 36.208-13.796 50.002 0 22.928 22.947 206.395 206.507 229.332 229.454a35.065 35.065 0 0 1 10.326 25.126c0 9.2-3.393 18.26-10.326 25.2-45.865 45.901-206.404 206.564-229.332 229.52Z"
            />
          </svg>
        </button>
      </div>

      {/* Carousel content */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {children.map((child, index) => (
            <div
              key={index}
              className="flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_33.3333%] lg:flex-[0_0_25%] px-2"
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom nav buttons (mobile) */}
      <div className="flex md:hidden justify-center mt-4 space-x-4">
        <button
          className="rounded-full p-4 bg-white dark:bg-black text-black dark:text-white dark:border dark:border-white dark:hover:bg-white dark:hover:text-black hover:bg-black hover:text-white border border-black"
          variant="outline"
          size="icon"
          onClick={() => emblaApi?.scrollPrev()}
          disabled={!canScrollPrev}
        >
          <svg className="w-3 h-3 embla__button__svg" viewBox="0 0 532 532">
            <path
              fill="currentColor"
              d="M355.66 11.354c13.793-13.805 36.208-13.805 50.001 0 13.785 13.804 13.785 36.238 0 50.034L201.22 266l204.442 204.61c13.785 13.805 13.785 36.239 0 50.044-13.793 13.796-36.208 13.796-50.002 0a5994246.277 5994246.277 0 0 0-229.332-229.454 35.065 35.065 0 0 1-10.326-25.126c0-9.2 3.393-18.26 10.326-25.2C172.192 194.973 332.731 34.31 355.66 11.354Z"
            />
          </svg>
        </button>
        <button
          className="rounded-full p-4 bg-white dark:bg-black text-black dark:text-white dark:border dark:border-white dark:hover:bg-white dark:hover:text-black hover:bg-black hover:text-white border border-black"
          variant="outline"
          size="icon"
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canScrollNext}
        >
          <svg className="w-3 h-3 embla__button__svg" viewBox="0 0 532 532">
            <path
              fill="currentColor"
              d="M176.34 520.646c-13.793 13.805-36.208 13.805-50.001 0-13.785-13.804-13.785-36.238 0-50.034L330.78 266 126.34 61.391c-13.785-13.805-13.785-36.239 0-50.044 13.793-13.796 36.208-13.796 50.002 0 22.928 22.947 206.395 206.507 229.332 229.454a35.065 35.065 0 0 1 10.326 25.126c0 9.2-3.393 18.26-10.326 25.2-45.865 45.901-206.404 206.564-229.332 229.52Z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};
