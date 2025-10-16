import React from "react";
import { Swiper, SwiperSlide} from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const events = [
    {
        id: 1,
        title: "Back to School",
        date: "Jan 09, 2026",
        image: "/banners/banner.jpg",
        cta: "Book Now",
    },
    {
        id: 2,
        title: "Hallowe Celebration",
        date: "Jan 09, 2026",
        image: "/banners/halloween.jpeg",
        cta: "Book Now",
    },
    {
        id: 3,
        title: "School Drawing Event",
        date: "Jan 09, 2026",
        image: "/banners/drawingevent.jpeg",
        cta: "Book Now",
    },

];

export default function HeroCarousel() {
  return (
    <section className="w-full">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000 }}
        loop
        className="w-full h-[80vh]" // 80% of viewport height
      >
        {events.map((event) => (
          <SwiperSlide key={event.id}>
            <div
              className="w-full h-full bg-center bg-cover relative"
              style={{ backgroundImage: `url(${event.image})` }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50"></div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
                <h2 className="text-white text-3xl md:text-5xl font-bold drop-shadow-lg">
                  {event.title}
                </h2>
                <p className="text-white text-lg md:text-2xl mt-2 mb-6">
                  {event.date}
                </p>
                <a
                  href="#"
                  className="px-6 py-3 bg-[#EA580C] text-white font-medium rounded-lg shadow-md 
                             rounded-md transition 
                             hover:bg-[#d94e0b] 
                             focus:outline-none focus:ring-0"
                >
                  {event.cta}
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}