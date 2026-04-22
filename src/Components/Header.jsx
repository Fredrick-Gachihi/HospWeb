import { useNavigate, useLocation } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const pages = [
    { name: "Home", path: "/" },
    { name: "Insurances", path: "/insurances" },
    { name: "Services", path: "/services"},
    { name: "Careers", path: "/career" },
    { name: "Contacts", path: "/contact" },
  ];

  return (
    <div
      className="fixed top-5 left-1/2 -translate-x-1/2 z-50
      w-[95%] max-w-6xl
      flex items-center justify-end
      px-10 py-4
      backdrop-blur-xl bg-gradient-to-r from-white/10 via-white/5 to-white/10
      border border-white/20
      rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
    >
      <div className="flex items-center space-x-3">
        {pages.map((page) => {
          const isActive = location.pathname === page.path;

          return (
            <button
              key={page.name}
              onClick={() => navigate(page.path)}
              className={`
                relative
                px-6 py-2.5
                rounded-xl
                font-medium
                tracking-wide
                transition-all duration-300 ease-out

                ${
                  isActive
                    ? "bg-white/40 text-white shadow-lg"
                    : "text-white/90 hover:bg-white/20 hover:text-white"
                }

                hover:-translate-y-0.5
                active:translate-y-0 active:scale-95
              `}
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