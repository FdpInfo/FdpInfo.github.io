import type { ReactNode } from "react";

function Stroke({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="square"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const UndoIcon = () => (
  <Stroke>
    <path d="M9 5L4 10l5 5M5 10h9a5 5 0 0 1 0 10h-3" />
  </Stroke>
);

export const RedoIcon = () => (
  <Stroke>
    <path d="M15 5l5 5-5 5M19 10h-9a5 5 0 0 0 0 10h3" />
  </Stroke>
);

export const BackIcon = () => (
  <Stroke>
    <path d="M14 5l-7 7 7 7" />
  </Stroke>
);
