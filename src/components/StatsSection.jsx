import React, { useEffect, useState } from "react";

const stats = [
  { id: 1, label: "Events Organized", value: 500 },
  { id: 2, label: "Happy Attendees", value: 10000 },
  { id: 3, label: "Speakers Hosted", value: 150 },
  { id: 4, label: "Venues Covered", value: 50 },
];

export default function StatsSection() {
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const duration = 2000; 
    const interval = 30; // update every 30ms

    stats.forEach((stat, i) => {
      let start = 0;
      const end = stat.value;
      const step = Math.ceil(end / (duration / interval));

      const counter = setInterval(() => {
        start += step;
        if (start >= end) {
          start = end;
          clearInterval(counter);
        }
        setCounts((prev) => {
          const newCounts = [...prev];
          newCounts[i] = start;
          return newCounts;
        });
      }, interval);
    });
  }, []);

  return (
    <section className="w-full bg-gray-100 py-16">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat, i) => (
          <div
            key={stat.id}
            className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#EA580C]">
              {counts[i].toLocaleString()}+
            </h2>
            <p className="text-gray-600 mt-2 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
