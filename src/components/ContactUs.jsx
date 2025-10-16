import React from "react";

function ContactUs() {
  return (
    <section className="bg-gray-50 py-5">
      <div className="container mx-auto px-4 md:px-0">
        <h2 className="text-4xl font-bold text-[#EA580C] text-center mb-12">
          Contact Us
        </h2>

        {/* Added max-w-4xl for medium card width */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-lg p-8">
          {/* Left Side - Contact Info */}
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Get in Touch
            </h3>
            <p className="text-gray-600 mb-6">
              Have questions or want to plan your next event with us? 
              We’d love to hear from you!
            </p>

            <div className="space-y-4">
              <p className="text-gray-700">
                📍 <span className="font-semibold">Address:</span> 123 Event Street, Tuticorin, India
              </p>
              <p className="text-gray-700">
                📞 <span className="font-semibold">Phone:</span> +91 98765 43210
              </p>
              <p className="text-gray-700">
                📧 <span className="font-semibold">Email:</span> info@epicevents.com
              </p>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div>
            <form className="space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name" required
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#EA580C] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email" required
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#EA580C] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Write your message..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#EA580C] focus:outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#EA580C] text-white py-2 rounded-lg hover:bg-[#c2410c] transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactUs;
