const Contact = () => {
  return (
    <div className="page">
      <div className="page-hero">
        <h1>Contact us</h1>
        <p>Have questions about our insurance plans, services, or hospital support? We're here to help you 24/7.</p>
      </div>

      <div style={{ maxWidth: "1000px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div className="card">
            <h3>Location</h3>
            <p>Nairobi Medical Center, Kenya</p>
          </div>
          <div className="card">
            <h3>Phone</h3>
            <p>+254 700 123 456</p>
          </div>
          <div className="card">
            <h3>Email</h3>
            <p>support@healthcare.com</p>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: "20px", marginBottom: "16px" }}>Send a message</h3>
          <form style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <input type="text" placeholder="Your name" className="field" />
            <input type="email" placeholder="Your email" className="field" />
            <textarea placeholder="Your message" rows="5" className="field" />
            <button type="submit" className="btn btn-primary" style={{ justifyContent: "center" }}>
              Send message
            </button>
          </form>
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: "96px", color: "var(--text-muted)", fontSize: "13px" }}>
        © 2026 Hospital web — Caring for lives, building futures.
      </div>
    </div>
  );
};

export default Contact;