"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { anchorInView } from "@/lib/anchors";
import { BASE_PATH } from "@/lib/asset";
import { knownPath } from "@/lib/paths";
import type { Messages } from "@/messages";
import {
  DEFAULT_LOCALE,
  LOCALE_KEY,
  barePath,
  htmlLang,
  localePath,
  parseLocale,
  type Locale,
} from "./config";
import { loadMessages } from "./load";

type Names = (keyof Messages)[];

type Root = {
  locale: Locale;
  swapped: Partial<Messages>;
  setLocale: (locale: Locale) => void;
  register: (names: Names) => void;
};

const RootContext = createContext<Root | null>(null);
const MessagesContext = createContext<Partial<Messages>>({});

function storedLocale(): string | null {
  try {
    return window.localStorage.getItem(LOCALE_KEY);
  } catch {
    return null;
  }
}

function savedLocale(): Locale | null {
  return (
    parseLocale(new URLSearchParams(window.location.search).get("lang")) ??
    parseLocale(storedLocale()) ??
    parseLocale(window.navigator.language)
  );
}

function keepLocale(locale: Locale) {
  try {
    window.localStorage.setItem(LOCALE_KEY, locale);
  } catch {}
}

function dropLanguageParameter() {
  const url = new URL(window.location.href);
  if (!url.searchParams.has("lang")) return;
  url.searchParams.delete("lang");
  window.history.replaceState(window.history.state, "", url);
}

export function I18nProvider({
  locale: routeLocale,
  messages,
  children,
}: {
  locale: Locale;
  messages: Partial<Messages>;
  children: ReactNode;
}) {
  const [locale, setCurrent] = useState(routeLocale);
  const [swapped, setSwapped] = useState<Partial<Messages>>({});
  const names = useRef(new Set(Object.keys(messages) as Names));

  const register = useCallback((more: Names) => {
    more.forEach((name) => names.current.add(name));
  }, []);

  const swap = useCallback(
    async (next: Locale) => {
      const loaded =
        next === routeLocale ? {} : await loadMessages(next, [...names.current]);
      setSwapped(loaded);
      setCurrent(next);
      document.documentElement.lang = htmlLang(next);
    },
    [routeLocale]
  );

  useEffect(() => {
    const show = () => delete document.documentElement.dataset.wait;
    const preferred = routeLocale === DEFAULT_LOCALE ? savedLocale() : null;
    if (!preferred || preferred === routeLocale) return void show();
    swap(preferred)
      .catch(() => {})
      .finally(() => requestAnimationFrame(show));
  }, [routeLocale, swap]);

  const setLocale = useCallback(
    (next: Locale) => {
      keepLocale(next);
      const path = window.location.pathname.slice(BASE_PATH.length) || "/";
      const page = barePath(path);
      const known = knownPath(page);
      const target = localePath(known, next);
      if (target === path || known !== page.replace(/\/?$/, "/")) {
        dropLanguageParameter();
        void swap(next);
      } else window.location.assign(BASE_PATH + target + anchorInView());
    },
    [swap]
  );

  const root = useMemo(
    () => ({ locale, swapped, setLocale, register }),
    [locale, swapped, setLocale, register]
  );

  return (
    <RootContext.Provider value={root}>
      <MessagesContext.Provider value={messages}>
        {children}
      </MessagesContext.Provider>
    </RootContext.Provider>
  );
}

export function PageMessages({
  messages,
  children,
}: {
  messages: Partial<Messages>;
  children: ReactNode;
}) {
  const parent = useContext(MessagesContext);
  const { register } = useRoot();
  useEffect(() => register(Object.keys(messages) as Names), [messages, register]);
  const merged = useMemo(() => ({ ...parent, ...messages }), [parent, messages]);
  return (
    <MessagesContext.Provider value={merged}>
      {children}
    </MessagesContext.Provider>
  );
}

function useRoot(): Root {
  const root = useContext(RootContext);
  if (!root) throw new Error("I18nProvider is missing");
  return root;
}

export function useT<Name extends keyof Messages>(name: Name): Messages[Name] {
  const { swapped } = useRoot();
  const messages = useContext(MessagesContext);
  const value = swapped[name] ?? messages[name];
  if (!value) throw new Error(`Messages for "${name}" were not passed to this page`);
  return value as Messages[Name];
}

export function useLocale() {
  const { locale, setLocale } = useRoot();
  const path = knownPath(barePath(usePathname() ?? "/"));
  return { locale, setLocale, keepLocale, path };
}

export function useHref() {
  const { locale } = useRoot();
  return useCallback((path: string) => localePath(path, locale), [locale]);
}
