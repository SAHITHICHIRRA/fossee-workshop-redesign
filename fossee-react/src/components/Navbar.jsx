import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-text">FOSSEE Workshops</span>
      </div>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </button>
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li><a href="/">Home</a></li>
        <li><a href="/statistics">Workshop Statistics</a></li>
        <li><a href="/status">Workshop Status</a></li>
        <li><a href="/propose">Propose Workshop</a></li>
        <li><a href="/types">Workshop Types</a></li>
      </ul>
    </nav>
  );
}