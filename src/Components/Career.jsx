import React from "react";

const jobs = [
  {
    title: "Registered Nurse (RN)",
    type: "Full-time",
    desc: "Provide patient care, monitor health conditions, and support doctors in treatment plans.",
  },
  {
    title: "Medical Doctor (General Physician)",
    type: "Full-time",
    desc: "Diagnose and treat patients, prescribe medication, and manage overall health care.",
  },
  {
    title: "Hospital Receptionist",
    type: "Full-time",
    desc: "Handle patient registration, appointments, and front desk operations.",
  },
  {
    title: "Lab Technician",
    type: "Full-time",
    desc: "Conduct medical tests, analyze samples, and support diagnosis processes.",
  },
  {
    title: "Pharmacist",
    type: "Full-time",
    desc: "Dispense medication, advise patients, and ensure safe drug usage.",
  },
  {
    title: "Emergency Medical Technician (EMT)",
    type: "Shift-based",
    desc: "Respond to emergency calls and provide urgent medical assistance.",
  },
];

const benefits = [
  {
    title: "24/7 Hospital Support",
    desc: "Work in a fully equipped modern healthcare environment.",
  },
  {
    title: "Medical Insurance",
    desc: "Full health coverage for you and your immediate family.",
  },
  {
    title: "Career Growth",
    desc: "Training, certifications, and promotion opportunities in healthcare.",
  },
];

const Career = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-indigo-950 to-black text-white px-6 py-20">

      {/* HERO */}
      <div className="text-center mb-20">
        <h1 className="text-5xl font-bold">Hospital Careers</h1>
        <p className="text-white/60 mt-4 max-w-2xl mx-auto">
          Join our healthcare team and make a real difference in patients' lives
          through compassionate and professional medical care.
        </p>
      </div>

      {/* JOBS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">

        {jobs.map((job, i) => (
          <div
            key={i}
            className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:-translate-y-2 transition overflow-hidden group"
          >
            {/* glow effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-blue-500 to-purple-500 transition" />

            <h3 className="text-xl font-semibold text-blue-300">
              {job.title}
            </h3>

            <span className="text-xs text-white/50">{job.type}</span>

            <p className="text-white/70 text-sm mt-3 leading-relaxed">
              {job.desc}
            </p>

            <button className="mt-5 px-4 py-2 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition text-sm">
              Apply Now
            </button>
          </div>
        ))}

      </div>

      {/* BENEFITS */}
      <div className="mt-28 text-center">
        <h2 className="text-3xl font-bold mb-10">Why Work With Us</h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">

          {benefits.map((b, i) => (
            <div
              key={i}
              className="bg-white/10 border border-white/20 rounded-xl p-6 backdrop-blur-md"
            >
              <h3 className="text-blue-300 font-semibold mb-2">
                {b.title}
              </h3>
              <p className="text-white/70 text-sm">{b.desc}</p>
            </div>
          ))}

        </div>
      </div>

      {/* FOOTER */}
      <div className="text-center mt-28 text-white/40 text-sm">
        © 2026 Hospital Careers — Caring for lives, building futures.
      </div>

    </div>
  );
};

export default Career;