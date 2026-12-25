import type { ReactNode } from "react";
import { BuildChecksum } from "@/components/BuildChecksum";
import { DownloadIcon } from "@/components/DownloadIcons";
import { asset } from "@/lib/asset";
import { JULIA_RELEASES } from "@/lib/community-constants";
import type { BuildState } from "@/lib/useBuilds";

type Props = {
  title: string;
  subtitle: string;
  chips: (string | null)[];
  href: string;
  label: string;
  secondary: ReactNode;
  state: BuildState;
  copyLabel: string;
};

export function JuliaCard({
  title,
  subtitle,
  chips,
  href,
  label,
  secondary,
  state,
  copyLabel,
}: Props) {
  return (
    <article className="dl-card">
      <div className="dl-head">
        <img
          className="dl-logo"
          src={asset("/src/resources/png/julia/icon.webp")}
          width="52"
          height="52"
          alt=""
          style={{ borderRadius: ".85rem" }}
        />
        <div>
          <h3 className="dl-title">{title}</h3>
          <p className="dl-sub">{subtitle}</p>
        </div>
      </div>
      <div className="dl-chips">
        {chips.map((chip) =>
          chip ? (
            <span className="dl-chip" key={chip}>
              {chip}
            </span>
          ) : null
        )}
      </div>
      <div className="dl-actions">
        <a
          className="button-primary largura-100porcento bg-linear-gradient gradient-from-white gradient-to-white gradient-to-white-0-8 text-color-gray-900 transition-all transition-duration-150ms transition-ease-in-out hover-bg-white paredes dl-btn"
          href={href}
          rel="nofollow"
        >
          <DownloadIcon />
          {label}
        </a>
        {secondary}
      </div>
      <BuildChecksum
        state={state}
        copyLabel={copyLabel}
        releases={JULIA_RELEASES}
      />
    </article>
  );
}
