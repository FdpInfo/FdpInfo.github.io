"use client";

import { useCallback, useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import { CATEGORIES, MODULES, type Category } from "@/lib/client-data";
import { flat, type Entry } from "./types";

type File = Record<string, Entry[]>;

const CATEGORY = new Map(MODULES.map(({ name, category }) => [name, category]));
const ready = new Map<Category, File>();
const coming = new Map<Category, Promise<File>>();

function load(category: Category): Promise<File> {
  const known = coming.get(category);
  if (known) return known;
  const file = fetch(asset(`/options/${category}.json`)).then(async (answer) => {
    if (!answer.ok) throw new Error(String(answer.status));
    const data = (await answer.json()) as File;
    ready.set(category, data);
    return data;
  });
  file.catch(() => coming.delete(category));
  coming.set(category, file);
  return file;
}

type State = { entries?: Entry[]; failed?: boolean };

export function useModuleOptions(name: string) {
  const category = CATEGORY.get(name)!;
  const [state, setState] = useState<State>(() => ({ entries: ready.get(category)?.[name] }));

  const start = useCallback(() => {
    let current = true;
    setState((now) => (now.failed ? {} : now));
    load(category).then(
      (file) => current && setState({ entries: file[name] ?? [] }),
      () => current && setState({ failed: true })
    );
    return () => {
      current = false;
    };
  }, [category, name]);

  useEffect(() => (ready.has(category) ? undefined : start()), [category, start]);

  return { ...state, retry: start };
}

export type OptionNames = ReadonlyMap<string, readonly string[]>;

let everyName: OptionNames | null = null;

async function loadNames(): Promise<OptionNames> {
  const files = await Promise.all(CATEGORIES.map(load));
  return new Map(
    files.flatMap((file) =>
      Object.entries(file).map(([name, entries]) => [
        name,
        [...new Set(flat(entries).map((option) => option.name))],
      ])
    )
  );
}

export function useOptionNames(wanted: boolean): OptionNames | null {
  const [names, setNames] = useState(everyName);
  useEffect(() => {
    if (!wanted || names) return;
    let current = true;
    loadNames().then(
      (loaded) => {
        everyName = loaded;
        if (current) setNames(loaded);
      },
      () => {}
    );
    return () => {
      current = false;
    };
  }, [wanted, names]);
  return names;
}
