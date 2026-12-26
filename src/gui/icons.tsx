import type { Category } from "@/lib/client-data";

const PATHS: Record<Category, string> = {
  combat: "M3 3l8 8m2 2l4 4m-3 3l6-6M21 3l-8 8m-2 2l-4 4m3 3l-6-6",
  movement: "M14.5 5.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M7 9l4-2 4 1.5 1 3.5 3 1M12.500 8l-2 5.500 3.500 3 .5 5M10 14l-1.500 3.500L4 18.500",
  player: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4.500 21c.5-4.500 3.500-6.500 7.500-6.500s7 2 7.500 6.500z",
  visual: "M2 12c2.500-4.500 6-6.500 10-6.500s7.500 2 10 6.500c-2.500 4.500-6 6.500-10 6.500S4.500 16.500 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6",
  exploit: "M11 21a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13M15.500 9.500l2-2M17 5c1-1.500 2.500-1.500 3.500 0M20 9l1.500.5M16 3l.5-1.500",
  other: "M12 21.500a9.500 9.500 0 1 0 0-19 9.500 9.500 0 0 0 0 19M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.300-1 .8-1 1.700M12 17v.1",
  client: "M4 20L15 9M17.500 6.500l1.500-1.500M14 3v3M20 9h-3M20.500 13.500l-1.500-1M9.500 3.500l1 1.500",
};

export function CategoryIcon({ category }: { category: Category }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[category]} />
    </svg>
  );
}
