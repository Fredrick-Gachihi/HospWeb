import { useNavigate, useLocation } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const pages = [
    { name: "Home", path: "/" },
    { name: "Insurances", path: "/insurances" },
    { name: "Services", path: "/services" },
    { name: "Careers", path: "/career" },
    { name: "Contacts", path: "/contact" },
  ];

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: "flex",
        justifyContent: "center",
        padding: "16px 24px",
        background: "var(--surface)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div style={{ display: "flex", gap: "4px", maxWidth: "1100px", width: "100%", justifyContent: "flex-end" }}>
        {pages.map((page) => {
          const isActive = location.pathname === page.path;
          return (
            <button
              key={page.name}
              onClick={() => navigate(page.path)}
              className="btn"
              style={{
                background: isActive ? "var(--accent-bg)" : "transparent",
                color: isActive ? "var(--accent)" : "var(--text-muted)",
                border: "none",
              }}
            >
              {page.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Header;