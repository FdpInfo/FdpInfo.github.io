"use client";

import { asset } from "@/lib/asset";
import { useT } from "@/lib/i18n/client";
import styles from "./Servers.module.css";

const SERVERS = [
  { file: "hypixel", name: "Hypixel", width: 336 },
  { file: "cubecraft", name: "CubeCraft", width: 160 },
  { file: "minemen", name: "Minemen Club", width: 152 },
  { file: "blocksmc", name: "BlocksMC", width: 166 },
  { file: "invadedlands", name: "InvadedLands", width: 184 },
];
const COPIES = [0, 1, 2, 3];

export function Servers() {
  const { servers } = useT("home");
  return (
    <section className={styles.servers} aria-label={servers}>
      <div className={styles.track}>
        {COPIES.map((copy) => (
          <ul key={copy} role="list" aria-hidden={copy > 0 || undefined}>
            {SERVERS.map(({ file, name, width }) => (
              <li key={file} data-name={name}>
                <img src={asset(`/media/servers/${file}.webp`)} width={width} height={184} alt={copy ? "" : name} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
