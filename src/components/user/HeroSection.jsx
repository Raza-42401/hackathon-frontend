"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Link from "next/link";

export default function HeroSection({ bannerSrcs }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    slidesToScroll: 1,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);

    // Auto-slide every 7 seconds
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 7000);

    return () => clearInterval(interval);
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  return (
    <section className="relative h-auto w-full rounded-b-xl sm:rounded-b-3xl bg-black">
      <div
        className="relative h-80 md:h-dvh w-full overflow-hidden rounded-b-3xl"
        ref={emblaRef}
      >
        <div className="flex h-full">
          {bannerSrcs.map((src, index) => (
            <div
              key={index}
              className="flex-[0_0_100%] min-w-0 relative h-full"
            >
              <Link href="/shop">
                <Image
                  src={src}
                  alt={`SpreadFitStore Banner ${index + 1}`}
                  fill
                  sizes="100vw"
                  className="object-fill"
                  priority={index === 0}
                />
              </Link>
            </div>
          ))}
        </div>
        {/* Dots Navigation */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1 sm:gap-2 z-20">
          {bannerSrcs.map((_, index) => (
            <button
              key={index}
              className={`rounded-full p-0 w-6 h-1 sm:w-10 sm:h-2 ${
                index === selectedIndex ? "bg-white" : "bg-gray-500"
              }`}
              onClick={() => scrollTo(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
