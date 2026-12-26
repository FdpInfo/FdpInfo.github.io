"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { closeDialog, useGui, type Dialog } from "@/gui/store";

const DOUBLE_CLICK = 500;

export function Modal({
  name,
  label,
  className,
  children,
}: {
  name: Exclude<Dialog, null>;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const open = useGui((state) => state.dialog === name);
  const ref = useRef<HTMLDialogElement>(null);
  const outside = useRef(false);
  const opened = useRef(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (open && !node.open) {
      node.showModal();
      opened.current = performance.now();
      const first = node.querySelector<HTMLElement>("[data-focus]");
      const touch = window.matchMedia("(hover: none)").matches;
      if (first && (touch || first.dataset.focus !== "touch")) first.focus();
    }
    if (!open && node.open) node.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      onClose={() => closeDialog(name)}
      onPointerDown={(event) => {
        const settled = performance.now() - opened.current > DOUBLE_CLICK;
        outside.current = settled && event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (outside.current && event.target === event.currentTarget) closeDialog(name);
      }}
    >
      {open ? children : null}
    </dialog>
  );
}
