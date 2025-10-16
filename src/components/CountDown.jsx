import React, { useEffect, useState } from "react";

export default function CountdownSection() {
  const targetDate = new Date("2025-12-31T23:59:59");

  const [timeLeft, setTimeLeft] = useState(getTimeRemaining());

  function getTimeRemaining() {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full py-16 bg-gradient-to-r from-[#EA580C] to-[#F7A238] text-white">
      <div className="max-w-5xl mx-auto px-4 text-center">
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Countdown to Our Next Big Event 🎉
        </h2>
        <p className="mb-10 text-lg md:text-xl opacity-90">
          Don’t miss out! Reserve your spot before time runs out.
        </p>

        {/* Countdown Boxes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          {Object.entries(timeLeft).map(([label, value]) => (
            <div
              key={label}
              className="flex flex-col items-center bg-white/10 rounded-xl p-4 shadow-lg"
            >
              <span className="text-4xl md:text-5xl font-extrabold">
                {value.toString().padStart(2, "0")}
              </span>
              <span className="uppercase text-sm md:text-base tracking-wide mt-2">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#"
          className="inline-block px-8 py-4 rounded-lg font-semibold text-lg shadow-md 
                     bg-white text-[#EA580C] transition transform hover:scale-105"
        >
          Book Your Spot Now
        </a>
      </div>
    </section>
  );
}
