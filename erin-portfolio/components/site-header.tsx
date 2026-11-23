"use client";

import { useState } from "react";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Erin home" onClick={() => setMenuOpen(false)}>Erin<span>.</span></a>
      <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>
        <span>{menuOpen ? "Close" : "Menu"}</span><span aria-hidden="true">{menuOpen ? "−" : "+"}</span>
      </button>
      <nav id="main-nav" aria-label="Main navigation" className={menuOpen ? "navigation is-open" : "navigation"}>
        <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" /></svg></a>
      </nav>
    </header>
  );
}
