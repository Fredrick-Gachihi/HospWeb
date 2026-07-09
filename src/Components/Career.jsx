import { useState } from "react";

const jobs = [
  { title: "Registered Nurse (RN)", type: "Full-time", desc: "Provide patient care, monitor health conditions, and support doctors in treatment plans." },
  { title: "Medical Doctor (General Physician)", type: "Full-time", desc: "Diagnose and treat patients, prescribe medication, and manage overall health care." },
  { title: "Hospital Receptionist", type: "Full-time", desc: "Handle patient registration, appointments, and front desk operations." },
  { title: "Lab Technician", type: "Full-time", desc: "Conduct medical tests, analyze samples, and support diagnosis processes." },
  { title: "Pharmacist", type: "Full-time", desc: "Dispense medication, advise patients, and ensure safe drug usage." },
  { title: "Emergency Medical Technician (EMT)", type: "Shift-based", desc: "Respond to emergency calls and provide urgent medical assistance." },
];

const benefits = [
  { title: "24/7 hospital support", desc: "Work in a fully equipped modern healthcare environment." },
  { title: "Medical insurance", desc: "Full health coverage for you and your immediate family." },
  { title: "Career growth", desc: "Training, certifications, and promotion opportunities in healthcare." },
];

const Career = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const toggleOpen = (index) => setOpenIndex(openIndex === index ? null : index);

  return (
    <div className="page">
      <div className="page-hero">
        <h1>Hospital careers</h1>
        <p>Join our healthcare team and make a real difference in patients' lives through compassionate and professional medical care.</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "800px", margin: "0 auto" }}>
        {jobs.map((job, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={i} className="card" style={{ padding: 0, overflow: "hidden" }}>
              <button
                onClick={() => toggleOpen(i)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  padding: "20px 24px",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  color: "inherit",
                }}
              >
                <div>
                  <h3 style={{ margin: 0 }}>{job.title}</h3>
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>{job.type}</span>
                </div>
                <span style={{ fontSize: "18px", color: "var(--accent)", width: "18px", textAlign: "center", flexShrink: 0 }}>
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <div style={{ padding: "0 24px 20px" }}>
                  <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6, margin: "0 0 16px" }}>
                    {job.desc}
                  </p>
                  <button className="btn btn-primary">Apply now</button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: "96px", maxWidth: "1100px", marginLeft: "auto", marginRight: "auto" }}>
        <h2 className="section-title">Why work with us</h2>
        <div className="grid">
          {benefits.map((b, i) => (
            <div key={i} className="card">
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: "96px", color: "var(--text-muted)", fontSize: "13px" }}>
        © 2026 Hospital Careers — Caring for lives, building futures.
      </div>
    </div>
  );
};

export default Career;