"use client";

import { useEffect } from "react";
import { RUNNERS, startClicks } from "./runners";
import { Spammer } from "./Spammer";
import { useGui } from "./store";
import { TargetHud } from "./TargetHud";

function Runner({ name }: { name: string }) {
  useEffect(() => RUNNERS[name](), [name]);
  return null;
}

export function Effects() {
  const on = useGui((state) => state.on);
  useEffect(() => startClicks(), []);

  return (
    <>
      <div id="effects" className="fx" aria-hidden="true" />
      {Object.keys(RUNNERS)
        .filter((name) => on.has(name))
        .map((name) => (
          <Runner key={name} name={name} />
        ))}
      {on.has("KillAura") ? <TargetHud /> : null}
      {on.has("Spammer") ? <Spammer /> : null}
    </>
  );
}
