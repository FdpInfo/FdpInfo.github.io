"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function JuliaNavLink() {
  const current = usePathname()?.startsWith("/julia");

  return (
    <Link
      className={`font-size-0-875rem font-weight-500 transition-all transition-duration-150ms transition-ease-in-out hover-text-white ${
        current ? "text-color-gray-50" : "text-color-gray-200"
      }`}
      href="/julia"
      aria-current={current ? "page" : undefined}
    >
      Julia
    </Link>
  );
}
