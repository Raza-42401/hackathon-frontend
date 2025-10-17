"use client";

import { FaStar } from "react-icons/fa";
import { TestimonialCarousel } from "../carousels/TestimonialCarousel";

export default function Testimonials({ testimonials }) {
  return (
    <section className="py-12 sm:py-20 bg-gray-50 dark:bg-[#0A0A0A] border-t border-gray-200 dark:border-t dark:border-gray-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 mb-10">
          <h2 className="sm:text-4xl text-3xl font-bold text-black dark:text-white">
            What Our Customers Say
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-xl">
            Premium quality supplements for athletes and fitness enthusiasts
          </p>
        </div>

        <TestimonialCarousel>
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white dark:bg-[#1a1a1a] flex flex-col items-center justify-center text-center p-6 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white hover:text-black dark:hover:text-black transition-colors duration-300 cursor-pointer w-full sm:w-4/5 md:w-full max-w-sm mx-auto"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    size={16}
                    className={
                      i < testimonial.rating
                        ? "text-yellow-400"
                        : "text-gray-300 dark:text-gray-600"
                    }
                  />
                ))}
              </div>
              <p className="italic mb-6">{`\u201C${testimonial.comment}\u201D`}</p>
              <div>
                <h4 className="font-bold">{testimonial.name}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </TestimonialCarousel>
      </div>
    </section>
  );
}
