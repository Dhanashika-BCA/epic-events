import React from "react";
import { Star, Users, Calendar } from "lucide-react"; // icons

function WhyChooseUs() {
  const features = [
    {
      icon: <Star className="w-8 h-8 text-[#EA580C] " />,
      title: "Unforgettable Experiences",
      desc: "We create magical moments and unique events that leave lasting impressions."
    },
    {
      icon: <Users className="w-8 h-8 text-[#EA580C]" />,
      title: "Expert Team",
      desc: "Our skilled professionals handle everything with precision, care, and creativity."
    },
    {
      icon: <Calendar className="w-8 h-8 text-[#EA580C]" />,
      title: "Seamless Planning",
      desc: "From start to finish, we ensure smooth execution without stress or hassle."
    }
  ];

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4 md:px-0 text-center">
        <h2 className="text-4xl font-bold text-[#EA580C] mb-10">
          Why Choose Us
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((item, index) => (
            <div
              key={index}
              className="p-6 bg-gray-50 rounded-2xl shadow hover:shadow-lg transition"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
