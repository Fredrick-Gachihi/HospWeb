import React from "react";

const services = [
  {
    title: "Emergency Care Support",
    desc: "24/7 emergency medical assistance with instant hospital access and ambulance coordination.",
    icon: "🚑",
  },
  {
    title: "Health Insurance Plans",
    desc: "Flexible insurance packages covering individuals, families, and corporate clients.",
    icon: "🛡️",
  },
  {
    title: "Doctor Consultation",
    desc: "Online and in-person consultations with certified healthcare professionals.",
    icon: "🩺",
  },
  {
    title: "Hospital Network Access",
    desc: "Access to a wide network of top-rated hospitals and medical specialists globally.",
    icon: "🏥",
  },
  {
    title: "Maternity & Child Care",
    desc: "Complete care plans for pregnancy, newborns, and pediatric health needs.",
    icon: "👶",
  },
  {
    title: "Chronic Disease Management",
    desc: "Long-term care programs for diabetes, hypertension, and other chronic conditions.",
    icon: "💊",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-indigo-950 to-black text-white px-6 py-20">

      {/* HERO */}
      <div className="text-center mb-20">
        <h1 className="text-5xl font-bold">Our Services</h1>
        <p className="text-white/60 mt-4 max-w-2xl mx-auto">
          We provide comprehensive healthcare solutions designed to protect,
          support, and improve your life at every stage.
        </p>
      </div>

      {/* SERVICES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">

        {services.map((item, i) => (
          <div
            key={i}
            className="relative group bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:-translate-y-2 transition duration-300 overflow-hidden"
          >
            {/* glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-blue-500 to-purple-500 transition" />

            <div className="text-3xl mb-3">{item.icon}</div>

            <h3 className="text-xl font-semibold text-blue-300 mb-2">
              {item.title}
            </h3>

            <p className="text-white/70 text-sm leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}

      </div>

      {/* WHY CHOOSE US */}
      <div className="mt-28 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Why Choose Us</h2>

        <div className="grid md:grid-cols-3 gap-6 text-white/70">

          <div className="bg-white/10 p-5 rounded-xl border border-white/20">
            <h3 className="text-blue-300 font-semibold mb-2">Fast Support</h3>
            <p>Instant response for emergencies and medical assistance.</p>
          </div>

          <div className="bg-white/10 p-5 rounded-xl border border-white/20">
            <h3 className="text-blue-300 font-semibold mb-2">Trusted Network</h3>
            <p>Partnered with top hospitals and certified doctors worldwide.</p>
          </div>

          <div className="bg-white/10 p-5 rounded-xl border border-white/20">
            <h3 className="text-blue-300 font-semibold mb-2">Affordable Plans</h3>
            <p>Flexible pricing designed for individuals and families.</p>
          </div>

        </div>
      </div>

      {/* FOOTER NOTE */}
      <div className="text-center mt-28 text-white/40 text-sm">
        © 2026 HealthCare Services — Protecting your health, always.
      </div>

    </div>
  );
};

export default Services;