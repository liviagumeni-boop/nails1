import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/services", label: "Services & Pricing" },
  { to: "/gallery", label: "Gallery" },
  { to: "/booking", label: "Book" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // close the mobile menu whenever the route changes
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // lock background scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="nav">
      <div className="container nav-inner">
        <NavLink to="/" className="brand">
          <span className="swatch-strip">
            <span className="swatch" style={{ background: "#b9694f" }} />
            <span className="swatch" style={{ background: "#e9cabb", marginLeft: -10 }} />
            <span className="swatch" style={{ background: "#8a9a7e", marginLeft: -10 }} />
          </span>
          Bloom &amp; Buff
        </NavLink>

        <nav className="nav-links">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? "active" : "")}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <NavLink to="/booking" className="btn btn-primary nav-cta">
          Book a slot
        </NavLink>

        <button
          className={`nav-toggle ${open ? "is-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`nav-sheet ${open ? "open" : ""}`}>
        <nav className="nav-sheet-links">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? "active" : "")}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <NavLink to="/booking" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
          Book a slot
        </NavLink>
      </div>
    </div>
  );
}
