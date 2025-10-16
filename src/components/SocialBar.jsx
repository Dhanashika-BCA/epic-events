import React from "react";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

export default function SocialBar() {
  return (
    <div className="fixed right-4 bottom-4 flex flex-col gap-3 z-50">
      <a
        href="#"
        aria-label="Facebook"
        className="p-3 rounded-full bg-blue-600 text-white shadow-md hover:bg-blue-700 transition"
      >
        <FaFacebookF size={18} />
      </a>
      <a
        href="#"
        aria-label="Instagram"
        className="p-3 rounded-full bg-pink-500 text-white shadow-md hover:bg-pink-600 transition"
      >
        <FaInstagram size={18} />
      </a>
      <a
        href="#"
        aria-label="X"
        className="p-3 rounded-full bg-sky-500 text-white shadow-md hover:bg-sky-600 transition"
      >
        <FaXTwitter size={18} />
      </a>
    </div>
  );
}
