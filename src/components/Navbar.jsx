import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useContent } from "../cms/ContentContext";

const LINKS = [
  { id: "work", label: "work" },
  { id: "about", label: "about" },
  { id: "services", label: "services" },
  { id: "projects", label: "projects" },
  { id: "skills", label: "skills" },
  { id: "journey", label: "journey" },
];

export default function Navbar() {
  const { doc } = useContent();
  const profile = doc.profile;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    if (location.pathname !== "/") {
      setActive("");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <>
      <motion.div
        className="scroll-progress"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">
          <Link to="/" className="nav-logo" aria-label="Home">
            <span>EJ</span>
          </Link>
          <div className="nav-links">
            {LINKS.map(({ id, label }) => (
              <Link key={id} to={`/#${id}`} className={active === id ? "active" : ""}>
                {label}
              </Link>
            ))}
          </div>
          <a href={profile.emailCompose} target="_blank" rel="noopener noreferrer" className="nav-cta">
            Hire Me <ArrowUpRight size={14} />
          </a>
          <button className="nav-burger" aria-label="Toggle menu" onClick={() => setOpen((v) => !v)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="nav-drawer-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="nav-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
            >
              {LINKS.map(({ id, label }) => (
                <Link key={id} to={`/#${id}`}>
                  {label}
                </Link>
              ))}
              <a href={profile.emailCompose} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Hire Me <ArrowUpRight size={14} />
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
