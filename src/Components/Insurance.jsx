import React from "react";

const insuranceData = [
  { name: "HealthShield Plus", desc: "Global hospital access and full medical coverage." },
  { name: "MediCare Secure", desc: "Affordable protection with emergency benefits." },
  { name: "LifeGuard Premium", desc: "Life + critical illness insurance plan." },
  { name: "WellCare Basic", desc: "Basic routine medical coverage." },
  { name: "Elite Health Cover", desc: "Premium hospitals with zero waiting time." },
  { name: "FamilyCare Max", desc: "Complete family health protection plan." },
];

const partners = [
  "Global Health Corp",
  "MedLife Alliance",
  "SafeCare Network",
  "Unity Hospitals",
  "Prime Medical Group",
];

const Insurance = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-indigo-950 to-black text-white px-6 py-20">

      {/* TITLE */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold">Insurance Plans</h1>
        <p className="text-white/60 mt-4 max-w-xl mx-auto">
          Flexible healthcare insurance designed for modern needs.
        </p>
      </div>

      {/* GRID CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">

        {insuranceData.map((item, i) => (
          <div
            key={i}
            className="relative group bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 overflow-hidden hover:-translate-y-2 transition duration-300 shadow-lg"
          >
            {/* Accent bar */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />

            <h3 className="text-xl font-semibold text-blue-300 mb-3">
              {item.name}
            </h3>

            <p className="text-white/70 text-sm leading-relaxed">
              {item.desc}
            </p>

            {/* Hover glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-blue-500 to-purple-500 transition" />
          </div>
        ))}

      </div>

      {/* PARTNERS */}
      <div className="mt-28 text-center">
        <h2 className="text-3xl font-bold mb-10">Our Partners</h2>

        <div className="flex flex-wrap justify-center gap-4">
          {partners.map((p, i) => (
            <div
              key={i}
              className="px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white/80 hover:bg-white/20 transition"
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Insurance;