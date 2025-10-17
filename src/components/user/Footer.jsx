import Link from "next/link"; // ✅ Correct import for Next.js internal routing
import {
  FaWhatsapp,
  FaYoutube,
  FaTiktok,
  FaInstagram,
  FaFacebook,
  FaHeart,
} from "react-icons/fa";
import { IoCallOutline } from "react-icons/io5";
import { MdOutlineMailOutline } from "react-icons/md";
import InstallButton from "./PwaInstallButton";

export default function Footer() {
  return (
    <footer className="bg-background text-center mb-9 pb-24 sm:mb-0 sm:text-left bg-black text-white py-14 sm:py-10 text-foreground">
      <div className="container px-4 md:hidden sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
        {/* Install App Card - Right Side */}
        <div className="flex flex-col items-center md:items-end md:hidden">
          <div className="bg-white text-black rounded-xl p-5 w-full sm:w-72 shadow-lg hover:shadow-2xl transition">
            <h3 className="font-semibold text-lg mb-2 text-center md:text-left">
              Get the App
            </h3>
            <p className="text-sm text-gray-600 mb-4 text-center md:text-left">
              Install our app for faster shopping & exclusive offers.
            </p>
              <InstallButton />
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Section */}
        <div>
          <div className="flex items-center justify-center sm:justify-start gap-2">
            {/* <img src="/Images/spreadfit-logo.png" alt="Logo" className="w-8 h-8" /> */}
            <h2 className="text-xl font-bold mb-2 flex justify-center sm:justify-start">
              SPREAD FIT STORE
            </h2>
          </div>
          <p className="text-sm">
            Your fitness journey starts here. Power up with our premium
            supplements and expert guidance.
          </p>
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-3 text-center sm:text-left">
              Crafted by the Developer
            </h3>
            <p className="text-sm flex items-center justify-center sm:justify-start gap-2">
              Designed & coded with
              <FaHeart className="text-red-500" />
              by
              <a
                target="_blank"
                href="https://aliraza-dev.vercel.app/"
                className="text-green-500 font-medium underline transition"
              >
                Ali Raza
              </a>
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/our-stores"
                className="hover:text-gray-300 transition"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gray-300 transition">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-gray-300 transition">
                Shop
              </Link>
            </li>
            <li>
              <Link
                href="/privacy-policy"
                className="hover:text-gray-300 transition"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-gray-300 transition">
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Icons */}
        <div>
          <div className="flex flex-col">
            <div className="flex flex-col gap-4 text-sm text-white mb-3">
              <h3 className="text-xl font-semibold">Get in Touch</h3>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <MdOutlineMailOutline className="text-lg" />
                <a
                  href="mailto:Support@spreadfitness.com"
                  className="hover:text-gray-300 flex transition hover:underline"
                >
                  support@{" "}
                  <span className="flex sm:hidden lg:flex ">
                    spreadfitstore.com
                  </span>
                </a>
              </div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <IoCallOutline className="text-lg" />
                <a
                  href="tel:+923372137737"
                  className="hover:text-gray-300 transition hover:underline"
                >
                  +92 337 2137737
                </a>
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3">Follow Us</h3>
            <div className="flex flex-wrap gap-4 justify-center sm:justify-start text-xl">
              <a
                href="https://wa.me/+923372137737"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
              {/* <a
                href="https://youtube.com/your-channel"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a> */}
              <a
                href="https://www.tiktok.com/@your-username"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
                aria-label="TikTok"
              >
                <FaTiktok />
              </a>
              <a
                href="https://instagram.com/your-username"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="https://facebook.com/your-page"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
            </div>
          </div>
        </div>

        {/* Install App Card - Right Side */}
        <div className=" flex-col items-center md:items-end hidden md:flex">
          <div className="bg-white text-black rounded-xl p-5 w-full sm:w-72 shadow-lg hover:shadow-2xl transition">
            <h3 className="font-semibold text-lg mb-2 text-center md:text-left">
              Get the App
            </h3>
            <p className="text-sm text-gray-600 mb-4 text-center md:text-left">
              Install our app for faster shopping & exclusive offers.
            </p>
                 <InstallButton />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-10 text-center text-xs flex justify-center">
        &copy; {new Date().getFullYear()} SPREAD FIT
        <span className="hidden sm:flex sm:ml-1">STORE</span>. All rights
        reserved.
      </div>
    </footer>
  );
}
