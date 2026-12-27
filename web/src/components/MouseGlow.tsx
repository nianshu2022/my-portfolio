"use client";

import { useEffect, useRef } from "react";

export default function MouseGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(hover: none)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouchDevice || prefersReducedMotion) return;

    let rafId: number | null = null;
    let lastX = 0;
    let lastY = 0;
    let isVisible = false;

    const updateGlow = () => {
      rafId = null;
      const el = glowRef.current;
      if (!el) return;
      el.style.background = `radial-gradient(520px circle at ${lastX}px ${lastY}px, rgba(99,102,241,0.055), transparent 42%)`;
      if (!isVisible) {
        isVisible = true;
        el.style.opacity = "1";
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (rafId === null) {
        rafId = requestAnimationFrame(updateGlow);
      }
    };

    const handleMouseLeave = () => {
      const el = glowRef.current;
      if (el && isVisible) {
        isVisible = false;
        el.style.opacity = "0";
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] opacity-0 transition-opacity duration-500"
    />
  );
}
