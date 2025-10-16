import React from 'react';

function AboutEpicEvent() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center gap-8 px-4 md:px-0">
        {/* Text Content */}
        <div className="md:w-1/2">
          <h2 className="text-4xl font-bold text-[#EA580C] mb-4">
            About Epic Events
          </h2>
          <p className="text-gray-600 mb-5">
            Epic Events is dedicated to making your celebrations unforgettable. 
            From weddings to corporate events, we provide exceptional planning, 
            creativity, and flawless execution to turn your vision into reality.
          </p>
          <p className="text-gray-600 mb-5">
            Our experienced team ensures every detail is taken care of, so you 
            can enjoy a seamless and memorable experience with your guests.
          </p>
          <p className="text-gray-600 mb-5">
          	 To deliver seamless and creative event solutions that bring people together and create unforgettable memories.
          </p>
          <p className="text-gray-600 mb-5">
          	 To be the most trusted and innovative event management partner, known for turning ideas into extraordinary experiences.
          </p>
        </div>

        {/* Image */}
        <div className="md:w-1/2">
          <img
            src="/banners/aboutevent.jpeg"
            alt="About Epic Events"
            className="rounded-2xl shadow-lg h-100 w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default AboutEpicEvent;