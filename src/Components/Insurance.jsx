const insuranceData = [
  { name: "HealthShield Plus", desc: "Global hospital access and full medical coverage." },
  { name: "MediCare Secure", desc: "Affordable protection with emergency benefits." },
  { name: "LifeGuard Premium", desc: "Life and critical illness insurance plan." },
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
    <div className="page">
      <div className="page-hero">
        <h1>Insurance plans</h1>
        <p>Flexible healthcare insurance designed for modern needs.</p>
      </div>

      <div className="grid">
        {insuranceData.map((item, i) => (
          <div key={i} className="card" style={{ borderTop: "3px solid var(--accent)", borderRadius: "0 0 12px 12px" }}>
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "96px", textAlign: "center" }}>
        <h2 className="section-title">Our partners</h2>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", maxWidth: "900px", margin: "0 auto" }}>
          {partners.map((p, i) => (
            <div
              key={i}
              className="btn"
              style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text)", cursor: "default" }}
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