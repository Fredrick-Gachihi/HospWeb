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
        if (i > fullText.length) {
          typing = false;
          setTimeout(() => {
            i = 0;
            setTypedText("");
            typing = true;
          }, 3000);
        }
      }
    }, 95);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div style={{ position: "absolute", inset: 0, background: "rgba(27, 42, 46, 0.55)" }} />

      <div style={{ position: "relative", paddingTop: "112px", padding: "112px 24px 0", zIndex: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px" }}>
          <div style={{ maxWidth: "420px", background: "rgba(255,255,255,0.95)", borderRadius: "12px", padding: "20px" }}>
            <p style={{ color: "#1b2a2e", fontSize: "14px", lineHeight: 1.6, margin: 0 }}>
              Providing world-class medical care with compassion, precision, and advanced technology. Your health is our highest priority.
            </p>
          </div>

          <div style={{ display: "flex", gap: "12px" }}>
            <button className="btn btn-primary">Book appointment</button>
            <button
              className="btn"
              style={{ background: "rgba(255,255,255,0.9)", color: "#1b2a2e", border: "1px solid rgba(255,255,255,0.3)" }}
            >
              Our services
            </button>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginTop: "100px" }}>
          <h2 style={{ color: "rgba(255,255,255,0.75)", fontSize: "13px", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "12px" }}>
            Healthcare redefined
          </h2>

          <h1 style={{ color: "#fff", fontSize: "56px", fontWeight: 600, lineHeight: 1.2, margin: 0 }}>
            Compassion.
            <br />
            Innovation.
            <span style={{ color: "#7fd4b8" }}> Care.</span>
          </h1>

          <p style={{ marginTop: "24px", color: "rgba(255,255,255,0.8)", maxWidth: "560px", fontSize: "15px", minHeight: "3rem" }}>
            {typedText}
            <span style={{ opacity: 0.7 }}>|</span>
          </p>

          <button className="btn btn-primary" style={{ marginTop: "16px", padding: "12px 28px" }}>
            Get started
          </button>
        </div>
      </div>
    </div>
  );
}