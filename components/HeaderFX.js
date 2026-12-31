"use client";
import { useEffect } from "react";

// Adds data-scrolled="true" to the header once the page is scrolled, so CSS can give it the glass glow.
export default function HeaderFX() {
  useEffect(() => {
    const h = document.querySelector("header[data-safe-area-sticky-top]");
    if (!h) return;
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => h.setAttribute("data-scrolled", window.scrollY > 24 ? "true" : "false")); };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
