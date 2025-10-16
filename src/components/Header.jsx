import React, { useState } from "react";
import SocialBar from "./SocialBar";
import logo from "../assets/logo.png";

const NAV = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Events", href: "/event" },
  { name: "Contact Us", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <SocialBar />

      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="/" className="flex items-center">
              <img src={logo} alt="Logo" className="h-30 w-auto" />
            </a>

            {/* Desktop Menu aligned to right */}
            <nav
              className="hidden md:flex items-center space-x-8 ml-auto"
              aria-label="Primary"
            >
              {NAV.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="relative text-gray-900 font-medium px-2 py-1 transition duration-300
                             hover:text-transparent hover:bg-clip-text 
                             hover:bg-[linear-gradient(135deg,#EA580C,#F7A238)]"
                >
                  {item.name}
                </a>

              ))}
              <a href="#" className="ml-4 px-4 py-2 bg-[#EA580C] text-white font-medium rounded-lg hover:bg-[#d94e0b] transition">
  Book Now
</a>
           </nav>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setOpen((s) => !s)}
              aria-expanded={open}
              aria-label="Toggle menu"
              className="md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {!open ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`${open ? "block" : "hidden"} md:hidden`}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700
                           hover:text-transparent hover:bg-clip-text 
                           hover:bg-[linear-gradient(135deg,#EA580C,#F7A238)]"
              >
                {item.name}
              </a>
            ))}
            <a href="#" className="ml-4 px-4 py-2 bg-[#EA580C] text-white font-medium rounded-lg hover:bg-[#d94e0b] transition">
              Book Now
            </a>

          </div>
        </div>
      </header>
    </>
  );
}
