import { useEffect, useState } from "react";
import {
  buildKinds,
  loadBuilds,
  type Build,
  type BuildSource,
} from "@/lib/builds";

const TAG = /\/releases\/tag\/([^/?#]+)$/;
const IN_NAME = /-(b\d+|v\d[\d.]*\d)(?=[.-])/i;

export function releaseOf(state: BuildState): string | null {
  if (state.status !== "ready" || state.build.channel !== "release") return null;
  const { sourceUrl, name } = state.build;
  return sourceUrl?.match(TAG)?.[1] ?? name?.match(IN_NAME)?.[1] ?? null;
}

export type BuildState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; build: Build };

type BuildStates<Kind extends string> = Record<Kind, BuildState>;

const LOADING: BuildState = { status: "loading" };
const FAILED: BuildState = { status: "error" };

function eachKind<Kind extends string>(
  source: BuildSource<Kind>,
  state: (kind: Kind) => BuildState
): BuildStates<Kind> {
  return Object.fromEntries(
    buildKinds(source).map((kind) => [kind, state(kind)])
  ) as BuildStates<Kind>;
}

export function useBuilds<Kind extends string>(
  source: BuildSource<Kind>
): BuildStates<Kind> {
  const [states, setStates] = useState(() => eachKind(source, () => LOADING));

  useEffect(() => {
    let active = true;
    loadBuilds(source).then(
      (builds) => {
        if (!active) return;
        setStates(
          eachKind(source, (kind) => {
            const build = builds[kind];
            return build ? { status: "ready", build } : FAILED;
          })
        );
      },
      () => {
        if (active) setStates(eachKind(source, () => FAILED));
      }
    );
    return () => {
      active = false;
    };
  }, [source]);

  return states;
}
