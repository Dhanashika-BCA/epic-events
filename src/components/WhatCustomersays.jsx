import React from "react";

function WhatCustomersSay() {
  const testimonials = [
    {
      name: "Jonathan Reinink",
      role: "Customer",
      message:
        "Epic Events made my wedding unforgettable! The team handled everything perfectly and stress-free.",
      image: "/banners/profile.jpeg",
    },
    {
      name: "Sarah Johnson",
      role: "Corporate Client",
      message:
        "Their professionalism and creativity turned our annual event into a grand success!",
      image: "/banners/profile2.jpeg",
    },
    {
      name: "Michael Lee",
      role: "Birthday Event",
      message:
        "From decorations to music, everything was flawless. Highly recommend Epic Events!",
      image: "/banners/profile.jpeg",
    },
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4 md:px-0 text-center">
        <h2 className="text-4xl font-bold text-[#EA580C] mb-10">
          What Our Customers Say
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="max-w-sm w-full bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between transform transition duration-300 hover:scale-105 hover:shadow-xl"
            >
              <p className="text-gray-900 text-base mb-6">“{t.message}”</p>

              <div className="flex items-center">
                <img
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                  src={t.image}
                  alt={t.name}
                />
                <div className="text-left">
                  <p className="text-[#EA580C] font-semibold">{t.name}</p>
                  <p className="text-gray-600 text-sm">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhatCustomersSay;
