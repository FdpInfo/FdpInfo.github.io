import { useEffect, useRef, useState, type RefObject } from "react";

const LINE = { rootMargin: "-34% 0px -65% 0px" };

export function useReading(
  ids: readonly string[],
  round?: unknown
): [reading: string | null, nav: RefObject<HTMLElement | null>] {
  const [reading, setReading] = useState<string | null>(null);
  const nav = useRef<HTMLElement>(null);
  const list = ids.join(" ");

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        setReading((now) => (isIntersecting ? target.id : now === target.id ? null : now));
      }
    }, LINE);
    for (const id of list.split(" ")) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, [list, round]);

  useEffect(() => {
    const link = nav.current?.querySelector("[aria-current]");
    if (!nav.current || !link) return;
    const own = link.getBoundingClientRect();
    const all = nav.current.getBoundingClientRect();
    nav.current.scrollBy(
      own.left + own.width / 2 - all.left - all.width / 2,
      own.top + own.height / 2 - all.top - all.height / 2
    );
  }, [reading]);

  return [reading, nav];
}
