import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-indigo-950 to-black text-white px-6 py-20">

      {/* HERO */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold">Contact Us</h1>
        <p className="text-white/60 mt-4 max-w-2xl mx-auto">
          Have questions about our insurance plans, services, or hospital support?
          We’re here to help you 24/7.
        </p>
      </div>

      {/* CONTACT SECTION */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

        {/* LEFT INFO */}
        <div className="space-y-6">

          <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-xl">
            <h2 className="text-xl font-semibold text-blue-300">📍 Location</h2>
            <p className="text-white/70 mt-2">
              Nairobi Medical Center, Kenya
            </p>
          </div>

          <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-xl">
            <h2 className="text-xl font-semibold text-blue-300">📞 Phone</h2>
            <p className="text-white/70 mt-2">
              +254 700 123 456
            </p>
          </div>

          <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-xl">
            <h2 className="text-xl font-semibold text-blue-300">📧 Email</h2>
            <p className="text-white/70 mt-2">
              support@healthcare.com
            </p>
          </div>

        </div>

        {/* RIGHT FORM */}
        <div className="bg-white/10 border border-white/20 rounded-2xl p-8 backdrop-blur-xl">

          <h2 className="text-2xl font-bold mb-6">Send a Message</h2>

          <form className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-black/30 border border-white/20 outline-none focus:border-blue-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-lg bg-black/30 border border-white/20 outline-none focus:border-blue-400"
            />

            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full p-3 rounded-lg bg-black/30 border border-white/20 outline-none focus:border-blue-400"
            />

            <button
              type="submit"
              className="w-full py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

      {/* FOOTER NOTE */}
      <div className="text-center mt-28 text-white/40 text-sm">
        © 2026 Healthcare Support — We respond within minutes.
      </div>

    </div>
  );
};

export default Contact;
