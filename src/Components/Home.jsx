import { useEffect, useState } from "react";
import bg from "../assets/backg.jpg";

export default function Home() {
  const fullText =
    "Experience modern healthcare designed around you — fast, reliable, and human-centered.";

  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    let i = 0;
    let typing = true;

    const interval = setInterval(() => {
      if (typing) {
        setTypedText(fullText.slice(0, i));
        i++;

        // finished typing
        if (i > fullText.length) {
          typing = false;

          // ⏸ pause BEFORE restarting
          setTimeout(() => {
            i = 0;
            setTypedText("");
            typing = true;
          }, 3000); // 👈 pause duration (3 seconds)
        }
      }
    }, 95);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="relative w-full min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative pt-28 px-6 md:px-12 lg:px-20 z-10">

        {/* Top Row */}
        <div className="flex justify-between items-start">

          <div className="max-w-md">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-5 shadow-xl">
              <p className="text-white/90 text-sm md:text-base leading-relaxed">
                Providing world-class medical care with compassion, precision,
                and advanced technology. Your health is our highest priority.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="px-6 py-2 rounded-full bg-blue-600 text-white text-sm font-medium shadow-lg hover:bg-blue-700 transition">
              Book Appointment
            </button>

            <button className="px-6 py-2 rounded-full bg-white/10 text-white backdrop-blur-md border border-white/20 text-sm font-medium hover:bg-white/20 transition">
              Our Services
            </button>
          </div>
        </div>

        {/* HERO */}
        <div className="flex flex-col items-center justify-center text-center mt-20">

          <h2 className="text-white/70 text-sm tracking-[0.3em] uppercase mb-3">
            Healthcare redefined
          </h2>

          <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight">
            Compassion.
            <br />
            Innovation.
            <span className="text-blue-400"> Care.</span>
          </h1>

          {/* Typing text */}
          <p className="mt-6 text-white/70 max-w-xl text-sm md:text-base min-h-[3rem]">
            {typedText}
            <span className="animate-pulse">|</span>
          </p>

          <button className="mt-8 px-8 py-3 rounded-full bg-blue-600 text-white font-medium shadow-lg hover:bg-blue-700 hover:scale-105 transition">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}