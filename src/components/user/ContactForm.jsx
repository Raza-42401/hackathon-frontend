"use client";

import { useState } from "react";
import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Backend removed, UI only
    alert("Form submitted (UI only)");
    setName("");
    setEmail("");
    setPhone("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="container my-10 mx-auto">
        <div className="bg-white dark:bg-[#1a1a1a] border border-gray-300 shadow-xl rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
          {/* Contact Form */}
          <div className="lg:pr-8">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                  Full Name
                </label>
                <input
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-700 shadow-sm 
                    focus:border-indigo-500 focus:ring-indigo-500 text-lg p-3 bg-white dark:bg-black dark:text-white"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                  Email Address
                </label>
                <input
                  type="email"
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-700 shadow-sm 
                    focus:border-indigo-500 focus:ring-indigo-500 text-lg p-3 bg-white dark:bg-black dark:text-white"
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                  Phone Number
                </label>
                <div className="mt-1 flex gap-2">
                  <div className="w-14 bg-gray-50 dark:bg-gray-800 rounded-md border border-gray-300 dark:border-gray-700 
                    flex items-center justify-center text-lg font-medium text-gray-800 dark:text-white">
                    +92
                  </div>
                  <input
                    type="tel"
                    className="w-full rounded-md border border-gray-300 dark:border-gray-700 shadow-sm 
                    focus:border-indigo-500 focus:ring-indigo-500 text-lg p-3 bg-white dark:bg-black dark:text-white"
                    placeholder="300 1234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                  Subject
                </label>
                <select
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-700 shadow-sm 
                    focus:border-black focus:ring-black text-lg p-3 bg-white dark:bg-black dark:text-white"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="product">Product</option>
                  <option value="order">Order</option>
                  <option value="press">Press</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                  Message
                </label>
                <textarea
                  rows={6}
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-700 shadow-sm 
                    focus:border-indigo-500 focus:ring-indigo-500 text-lg p-3 bg-white dark:bg-black dark:text-white"
                  placeholder="Type your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-black dark:bg-gray-700 text-white py-3 px-6 rounded-md
                  hover:bg-gray-800 transition-colors duration-200 text-lg
                  font-semibold shadow-sm"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info Section */}
          <div className="lg:pl-8 lg:border-l-2 lg:border-gray-100 dark:lg:border-gray-700 space-y-8">
            <div className="flex items-start">
              <div className="flex-shrink-0 bg-indigo-50 dark:bg-gray-700 p-3 rounded-lg">
                <svg
                  className="h-6 w-6 text-green-600 dark:text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Business Hours
                </h3>
                <div className="mt-1 text-gray-600 dark:text-gray-300 space-y-1">
                  <p>Monday – Sunday</p>
                  <p>09:00 AM – 09:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 bg-indigo-50 dark:bg-gray-700 p-3 rounded-lg">
                <svg
                  className="h-6 w-6 text-green-600 dark:text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Contact Numbers
                </h3>
                <div className="mt-1 text-gray-600 dark:text-gray-300 space-y-1">
                  <p>
                    Sales:{" "}
                    <a
                      href="tel:+923114601762"
                      className="hover:text-green-600 dark:hover:text-indigo-400"
                    >
                      +92 311 4601762
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 bg-indigo-50 dark:bg-gray-700 p-3 rounded-lg">
                <svg
                  className="h-6 w-6 text-green-600 dark:text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Email Address
                </h3>
                <div className="mt-1 text-gray-600 dark:text-gray-300 space-y-1">
                  <p>
                    <a
                      href="mailto:Support@spreadfitstore.com"
                      className="hover:text-green-600 dark:hover:text-indigo-400"
                    >
                      Support@spreadfitstore.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 bg-indigo-50 dark:bg-gray-700 p-3 rounded-lg">
                <svg
                  className="h-6 w-6 text-green-600 dark:text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Follow Us
                </h3>
                <div className="mt-2 flex space-x-4 text-2xl text-gray-600 dark:text-gray-300">
                  <a
                    href="https://wa.me/+923114601762"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                  >
                    <FaWhatsapp />
                  </a>
                  <a
                    href="https://www.tiktok.com/@your-username"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                  >
                    <FaTiktok />
                  </a>
                  <a
                    href="https://instagram.com/your-username"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <FaInstagram />
                  </a>
                  <a
                    href="https://facebook.com/your-page"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <FaFacebook />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Our Location
              </h3>
              <div className="rounded-lg overflow-hidden shadow-md border border-gray-200 dark:border-gray-700">
                <iframe
                  width="100%"
                  height="256"
                  loading="lazy"
                  allowFullScreen
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.7980918081503!2d67.0227538265643!3d24.875472464023577!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f045d8bd163%3A0xffa3065ebd3f4dc3!2sKarachi%20Zoo%20Museum!5e0!3m2!1sen!2sus!4v1747157297796!5m2!1sen!2sus"
                  className="border-0"
                  title="Karachi Zoo Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
