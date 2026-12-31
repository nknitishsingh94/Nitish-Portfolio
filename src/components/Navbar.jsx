import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";

const links = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Skills", to: "/skills" },
  { label: "Certificates", to: "/certificates" },
  { label: "Resume", to: "/resume" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio-theme");
      return saved === "gray" || saved === "white" || saved === "dark" ? saved : "white";
    } catch {
      return "white";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "gray" : prev === "gray" ? "white" : "dark"));
  const nextThemeLabel = theme === "dark" ? "Gray" : theme === "gray" ? "White" : "Original";
  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header className="nav-outer">
        <nav className="nav-pill" aria-label="Main navigation">
          {/* --- Brand: Custom NS Logo + Name --- */}
          <NavLink to="/" className="nav-brand" onClick={closeMenu}>
            <Motion.div
              className="ns-logo-badge"
              whileHover={{ scale: 1.07, rotate: -4 }}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M7 24V8L16.5 23V8"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M25 11.2C24.3 9.4 22.8 8.5 20.9 8.5C18.6 8.5 17.2 9.8 17.2 11.6C17.2 13.6 18.7 14.3 21.1 15C23.5 15.7 25.2 16.6 25.2 19.2C25.2 21.6 23.4 23.5 20.7 23.5C18.4 23.5 16.8 22.5 16.1 20.6"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Motion.div>
            <div className="nav-brand-text">
              <span className="nav-brand-name">Nitish Singh</span>
              <span className="nav-brand-sub">Web3 • Full Stack</span>
            </div>
          </NavLink>

          {/* --- Center Sliding Pill Links (Desktop) --- */}
          <div className="nav-links-track desktop-nav-links">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `nav-link-item${isActive ? " is-active" : ""}`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <Motion.span
                        layoutId="activeNavPill"
                        className="nav-active-bg"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="nav-link-label">{l.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* --- Right Actions: Theme Switcher + Mobile Hamburger --- */}
          <div className="nav-actions">
            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label="Toggle background theme"
              title={`Switch to ${nextThemeLabel} Theme`}
            >
              {theme === "white" ? <Moon size={15} /> : <Sun size={15} />}
              <span className="theme-toggle-label">{nextThemeLabel}</span>
            </button>

            <button
              type="button"
              onClick={toggleMenu}
              className="mobile-menu-btn"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      {/* --- Mobile Drawer --- */}
      <AnimatePresence>
        {isOpen && (
          <>
            <Motion.div
              className="nav-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
            />
            <Motion.aside
              className="nav-drawer"
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
            >
              <div className="nav-drawer-head">
                <span className="nav-brand-name">Navigation</span>
                <button
                  type="button"
                  onClick={closeMenu}
                  className="mobile-menu-btn"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="nav-drawer-links">
                {links.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.to === "/"}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `nav-drawer-link${isActive ? " is-active" : ""}`
                    }
                  >
                    {l.label}
                  </NavLink>
                ))}
              </div>
            </Motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
