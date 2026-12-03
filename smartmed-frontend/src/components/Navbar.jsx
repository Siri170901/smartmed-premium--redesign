import React from 'react';
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Activity, Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => setMenuOpen(false), [location.pathname, location.hash]);

  function goToAbout(event) {
    event.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/#about");
      return;
    }
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    if (window.location.hash !== "#about") window.history.replaceState(null, "", "/#about");
  }

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link to="/" className="brand" aria-label="SmartMed home">
          <span className="brand-icon"><Activity size={21} strokeWidth={2.4} /></span>
          <span>Smart<span className="brand-accent">Med</span><small>MEDICINE CLARITY PLATFORM</small></span>
        </Link>
        <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={`nav-links ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
          <NavLink end to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/verify" onClick={() => setMenuOpen(false)}>Verify medicine</NavLink>
          <NavLink to="/register-batch" onClick={() => setMenuOpen(false)}>Register batch</NavLink>
          <a href="/#about" onClick={goToAbout}>About</a>
          <Link className="nav-cta" to="/verify" onClick={() => setMenuOpen(false)}>Get started <ArrowUpRight size={16}/></Link>
        </nav>
      </div>
    </header>
  );
}
