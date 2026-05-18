"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icons";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav-root ${scrolled ? "scrolled" : ""}`}>
      <div className="container-x">
        <div className="nav-inner">
          <a href="#" className="nav-logo">
            <div className="nav-logo-icon">
              <Icon name="ic-logo" size={20} color="white" />
            </div>
            <span style={{ color: "var(--text-primary)" }}>
              My<span style={{ color: "var(--primary)" }}>Calo</span>
            </span>
          </a>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#photo-ai">Photo AI</a>
            <a href="#coach">AI Coach</a>
            <a href="#how-it-works">How it works</a>
            <a href="#download">Pricing</a>
          </div>
          <div className="nav-actions">
            <ThemeToggle />
            <a href="#download" className="btn btn-sm btn-primary">
              Download Free
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
