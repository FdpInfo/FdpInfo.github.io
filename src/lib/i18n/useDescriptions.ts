"use client";

import { useEffect, useState } from "react";
import { useLocale } from "./client";
import { loadDescriptions, type Descriptions } from "./descriptions";

export function useDescriptions(first: Descriptions = {}): Descriptions {
  const { locale } = useLocale();
  const [all, setAll] = useState(first);

  useEffect(() => {
    let current = true;
    const load = () =>
      loadDescriptions(locale).then(
        (loaded) => current && setAll(loaded),
        () => {}
      );
    const timer = window.setTimeout(load, 400);
    return () => {
      current = false;
      window.clearTimeout(timer);
    };
  }, [locale]);

  return all;
}
