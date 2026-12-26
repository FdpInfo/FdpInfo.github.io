"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function useHashHistory() {
  const path = usePathname();
  useEffect(() => {
    const { state } = window.history;
    const keep = () => {
      if (state && !window.history.state) window.history.replaceState(state, "");
    };
    window.addEventListener("hashchange", keep);
    return () => window.removeEventListener("hashchange", keep);
  }, [path]);
}
