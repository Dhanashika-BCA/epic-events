import React from "react";
import { FaFacebookF, FaXTwitter, FaInstagram } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        <div>
          <h2 className="text-2xl font-bold text-white"><i>Epic</i> <span className="text-[#EA580C]">Events</span></h2>
          <p className="mt-4 text-sm text-gray-400">
            Your trusted partner for organizing and managing unforgettable events. 
            Book, plan, and celebrate with ease.
          </p>
        </div>

         <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Subscribe for upcoming event details
          </h3>
          <form className="flex flex-col sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-full px-4 py-2 rounded-sm bg-gray-800 text-gray-200 
                         focus:outline-none focus:ring-2 focus:ring-[#EA580C] 
                         placeholder-gray-400"
            />
            <button
              type="submit"
              className="px-6 py-2 rounded-sm bg-[#EA580C] text-white font-medium 
                         hover:bg-[#d94e0b] transition"
            >
              Subscribe
            </button>
          </form>
        </div>


        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-[#EA580C] transition">
              <FaFacebookF />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-[#EA580C] transition">
              <FaInstagram />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-[#EA580C] transition">
              <FaXTwitter />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800 mt-8 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Epic Events. All rights reserved.
      </div>
    </footer>
  );
}
