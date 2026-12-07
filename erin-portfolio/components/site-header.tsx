"use client";
import { useState } from "react";
import Link from "next/link";
import { Arrow } from "./icons";

export function SiteHeader({ projectPage = false }: { projectPage?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const base = projectPage ? "/" : "";
  const close = () => setMenuOpen(false);
  return (
    <header className="site-header">
      <Link className="wordmark" href={`${base}#home`} aria-label="Erin home" onClick={close}>erin.</Link>
      <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "Close −" : "Menu +"}</button>
      <nav id="main-nav" aria-label="Main navigation" className={`navigation${menuOpen ? " is-open" : ""}`}>
        <Link href={`${base}#work`} onClick={close}>(Work)</Link>
        <Link href={`${base}#about`} onClick={close}>(About)</Link>
        <Link href={`${base}#experience`} onClick={close}>(Experience)</Link>
        <Link className="mobile-contact" href={`${base}#contact`} onClick={close}>(Contact)</Link>
      </nav>
      <Link className="button button-black header-contact" href={`${base}#contact`}>Get in touch <Arrow diagonal /></Link>
    </header>
  );
}
