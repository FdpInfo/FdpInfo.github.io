import { Fragment, type ReactNode } from "react";

export function Split({ text, slot }: { text: string; slot: ReactNode }) {
  const parts = text.split(/\{\w+\}/);
  return parts.map((part, index) => (
    <Fragment key={index}>
      {part}
      {index < parts.length - 1 ? slot : null}
    </Fragment>
  ));
}
