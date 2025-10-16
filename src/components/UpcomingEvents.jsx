import React from "react";

const events = [
  {
    id: 1,
    title: "Back to School",
    date: "Feb 15, 2025",
    description: "A gathering of innovators, entrepreneurs, and industry leaders.",
    image: "/banners/banner.jpg",
  },
  {
    id: 2,
    title: "Hallowen Celebration",
    date: "Mar 05, 2025",
    description: "Experience global cuisines and local flavors in one place.",
    image: "/banners/halloween.jpeg",
  },
  {
    id: 3,
    title: "School Drawing Events",
    date: "Apr 20, 2025",
    description: "Live performances from top artists across the world.",
    image: "/banners/drawingevent.jpeg",
  },
];

export default function UpcomingEvents() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Upcoming Events
          </h2>
          <p className="mt-2 text-gray-600">
            Don’t miss out on our exciting upcoming events!
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-lg shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl"
            >
              {/* Event Image */}
              <div
                className="h-48 bg-cover bg-center"
                style={{ backgroundImage: `url(${event.image})` }}
              ></div>

              {/* Event Content */}
              <div className="p-6">
                <p className="text-sm text-indigo-600 font-medium">{event.date}</p>
                <h3 className="mt-2 text-xl font-semibold text-gray-800">
                  {event.title}
                </h3>
                <p className="mt-2 text-gray-600 text-sm">{event.description}</p>

                {/* CTA */}
                <a
                  href="#"
                  className="mt-4 inline-block px-4 py-2 bg-[#EA580C] text-white rounded-md shadow hover:bg-[#F7A238] transition"
                >
                  View Details
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
