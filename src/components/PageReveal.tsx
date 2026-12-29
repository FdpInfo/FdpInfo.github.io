"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import styles from "./PageReveal.module.css";

export function PageReveal() {
  const path = usePathname();
  useEffect(() => {
    const main = document.getElementById("main");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!main || motion.matches || !("IntersectionObserver" in window)) return;
    const sections = Array.from(main.querySelectorAll<HTMLElement>("section")).filter(
      (section) => !section.closest("[data-scroll-managed]") && !section.parentElement?.closest("section")
    );
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.removeAttribute("data-page-reveal");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px 24px 0px" });
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= window.innerHeight + 24) continue;
      section.dataset.pageAnimated = "";
      section.dataset.pageReveal = "pending";
      observer.observe(section);
    }
    const reset = () => {
      if (!motion.matches) return;
      observer.disconnect();
      sections.forEach((section) => { section.removeAttribute("data-page-reveal"); section.removeAttribute("data-page-animated"); });
    };
    motion.addEventListener("change", reset);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", reset);
      sections.forEach((section) => { section.removeAttribute("data-page-reveal"); section.removeAttribute("data-page-animated"); });
    };
  }, [path]);
  return null;
}

