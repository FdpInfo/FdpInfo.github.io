"use client";

import { useEffect, useRef, type RefObject } from "react";
import { paintSky, type Painter } from "@/gui/sky";
import { useGui } from "@/gui/store";

export function Sky({
  media,
}: {
  media: RefObject<HTMLVideoElement | HTMLImageElement | null>;
}) {
  const theme = useGui((state) => state.theme);
  const ready = useGui((state) => state.ready);
  const holder = useRef<HTMLSpanElement>(null);
  const painter = useRef<Painter | null>(null);
  const worn = useRef(theme);

  useEffect(() => {
    const source = media.current;
    if (!ready || !source || !holder.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = Number(source.getAttribute("width"));
    canvas.height = Number(source.getAttribute("height"));
    painter.current = paintSky(canvas, source, worn.current);
    if (painter.current) holder.current.append(canvas);
    return () => {
      painter.current?.stop();
      painter.current = null;
      canvas.remove();
    };
  }, [media, ready]);

  useEffect(() => {
    if (worn.current === theme) return;
    worn.current = theme;
    painter.current?.wear(theme);
  }, [theme]);

  return <span ref={holder} data-sky="" aria-hidden="true" />;
}
