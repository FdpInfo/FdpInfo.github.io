import { asset } from "@/lib/asset";

export function Logo({ size = 34, className }: { size?: number; className?: string }) {
  return (
    <span className={`brand-logo ${className ?? ""}`}>
      <img
        className="spinner"
        src={asset("/media/fdp.svg")}
        width={size}
        height={size}
        alt=""
      />
      <svg className="hat" viewBox="0 0 40 16" aria-hidden="true">
        <path d="M20 0l20 14q-20 4-40 0z" fill="var(--c1)" />
        <path d="M20 0l20 14q-9 2-20 2z" fill="#000" opacity=".22" />
      </svg>
    </span>
  );
}
