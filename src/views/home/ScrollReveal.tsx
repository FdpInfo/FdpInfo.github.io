"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./ScrollReveal.module.css";

export function ScrollReveal({ className, children }: { className: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const sections = Array.from(container.children).filter(
      (node): node is HTMLElement => node instanceof HTMLElement && node.tagName === "SECTION"
    );
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const section = entry.target as HTMLElement;
        section.removeAttribute("data-reveal");
        observer.unobserve(section);
      }
    }, { rootMargin: "0px 0px 24px 0px" });

    for (const section of sections) {
      if (section.getBoundingClientRect().top <= window.innerHeight + 24) continue;
      section.dataset.reveal = "pending";
      observer.observe(section);
    }

    const reset = () => {
      if (!motion.matches) return;
      observer.disconnect();
      sections.forEach((section) => section.removeAttribute("data-reveal"));
    };
    motion.addEventListener("change", reset);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", reset);
      sections.forEach((section) => section.removeAttribute("data-reveal"));
    };
  }, []);

  return <div ref={root} data-scroll-managed="" className={`${className} ${styles.reveal}`}>{children}</div>;
}
