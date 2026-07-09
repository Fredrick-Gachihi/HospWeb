const services = [
  { title: "Emergency care support", desc: "24/7 emergency medical assistance with instant hospital access and ambulance coordination.", icon: "ti-first-aid-kit" },
  { title: "Health insurance plans", desc: "Flexible insurance packages covering individuals, families, and corporate clients.", icon: "ti-shield-check" },
  { title: "Doctor consultation", desc: "Online and in-person consultations with certified healthcare professionals.", icon: "ti-stethoscope" },
  { title: "Hospital network access", desc: "Access to a wide network of top-rated hospitals and medical specialists globally.", icon: "ti-building-hospital" },
  { title: "Maternity and child care", desc: "Complete care plans for pregnancy, newborns, and pediatric health needs.", icon: "ti-heart" },
  { title: "Chronic disease management", desc: "Long-term care programs for diabetes, hypertension, and other chronic conditions.", icon: "ti-pill" },
];

const whyUs = [
  { title: "Fast support", desc: "Instant response for emergencies and medical assistance." },
  { title: "Trusted network", desc: "Partnered with top hospitals and certified doctors worldwide." },
  { title: "Affordable plans", desc: "Flexible pricing designed for individuals and families." },
];

const Services = () => {
  return (
    <div className="page">
      <div className="page-hero">
        <h1>Our services</h1>
        <p>We provide comprehensive healthcare solutions designed to protect, support, and improve your life at every stage.</p>
      </div>

      <div className="grid">
        {services.map((item, i) => (
          <div key={i} className="card">
            <div className="card-icon">
              <i className={`ti ${item.icon}`} aria-hidden="true"></i>
            </div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "96px", maxWidth: "1100px", marginLeft: "auto", marginRight: "auto" }}>
        <h2 className="section-title">Why choose us</h2>
        <div className="grid">
          {whyUs.map((item, i) => (
            <div key={i} className="card">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: "96px", color: "var(--text-muted)", fontSize: "13px" }}>
        © 2026 HealthCare Services — Protecting your health, always.
      </div>
    </div>
  );
};

export default Services;