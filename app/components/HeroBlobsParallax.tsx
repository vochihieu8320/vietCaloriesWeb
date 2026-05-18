"use client";

import { useEffect } from "react";

export default function HeroBlobsParallax() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 14;
      const b1 = document.querySelector<HTMLElement>(".hero-blob1");
      const b2 = document.querySelector<HTMLElement>(".hero-blob2");
      if (b1) b1.style.transform = `translate(${x * 0.8}px, ${y * 0.6}px) scale(1)`;
      if (b2) b2.style.transform = `translate(${-x * 0.5}px, ${-y * 0.4}px) scale(1)`;
    };
    document.addEventListener("mousemove", handler, { passive: true });
    return () => document.removeEventListener("mousemove", handler);
  }, []);

  return null;
}
