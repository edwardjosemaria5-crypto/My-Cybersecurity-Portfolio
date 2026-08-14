import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { profile } from "../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  const linkCls = ({ isActive }) => (isActive ? "active" : "");

  const links = (
    <>
      <Link to="/#about">about</Link>
      <Link to="/#skills">skills</Link>
      <Link to="/#projects">projects</Link>
      <Link to="/#journey">journey</Link>
      <NavLink to="/projects/cybershield" className={linkCls}>
        cybershield
      </NavLink>
      <NavLink to="/projects/pentest" className={linkCls}>
        pentest docs
      </NavLink>
      <Link to="/#contact" className="nav-cta">
        contact
      </Link>
    </>
  );

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="nav-inner">
        <Link to="/" className="nav-brand">
          <span className="cursor-bracket">&gt;_</span> {profile.brand}
        </Link>
        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          &#9776;
        </button>
        <div className={`nav-links${open ? " open" : ""}`} onClick={(e) => e.target.tagName === "A" && setOpen(false)}>
          {links}
        </div>
      </div>
    </nav>
  );
}
