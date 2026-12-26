"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import type { Pair, Sky, Values } from "./catalog";
import { canPack, presetCode, presetOf } from "./preset";
import styles from "./Take.module.css";

const PAUSE = 90;

export function Take({ sky, values, colors }: { sky: Sky; values?: Values; colors: Pair | null }) {
  const { take } = useT("skies");
  const [code, setCode] = useState<string | null>("");
  const preset = presetOf(sky, values ?? {}, colors);

  useEffect(() => {
    if (!canPack()) return setCode(null);
    let latest = true;
    const timer = window.setTimeout(() => {
      presetCode(preset).then((made) => latest && setCode(made));
    }, PAUSE);
    return () => {
      latest = false;
      window.clearTimeout(timer);
    };
  }, [preset]);

  if (code === null) return null;
  return (
    <div className={styles.take}>
      <h3>{take.title}</h3>
      <p>{take.text}</p>
      <div className={styles.code}>
        <code translate="no">{code}</code>
        <CopyButton text={code} label={fill(take.copy, { name: sky.name })} />
      </div>
      <p>{take.keep}</p>
    </div>
  );
}
