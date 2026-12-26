"use client";

import { useEffect, useRef } from "react";
import { useT } from "@/lib/i18n/client";
import { between, given, wasChanged } from "./options/values";
import { notify } from "./store";

const LETTERS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const LEET: Record<string, string> = { o: "0", l: "1", e: "3", a: "4", t: "7", s: "Z" };

const some = (low: number, high: number) => Math.floor(between([low, high]));
const word = (low: number, high: number) =>
  Array.from({ length: some(low, high) }, () => LETTERS[some(0, LETTERS.length)]).join("");

const CODES: Record<string, () => string> = {
  "%f": () => String(Math.random()),
  "%i": () => String(some(0, 10000)),
  "%ss": () => word(1, 6),
  "%s": () => word(1, 10),
  "%ls": () => word(1, 17),
  "%p": () => "FDPUser",
};

const CONVERTERS: Record<string, (text: string) => string> = {
  Leet: (text) => text.replace(/[oleats]/gi, (letter) => LEET[letter.toLowerCase()]),
  RandomCase: (text) =>
    text.replace(/./gu, (letter) =>
      Math.random() < 0.5 ? letter.toUpperCase() : letter.toLowerCase()
    ),
  RandomSpace: (text) => text.replace(/./gu, (letter) => (Math.random() < 0.5 ? `${letter} ` : letter)),
};

function write(phrase: string): string {
  let text = phrase;
  if (wasChanged("Spammer", "Message")) {
    const message = given("Spammer", "Message", "");
    text = given("Spammer", "Custom", false)
      ? message.replace(/%(?:ss|ls|[fisp])/g, (code) => CODES[code]())
      : `${message} >${word(5, 11)}<`;
  }
  return (CONVERTERS[given("Spammer", "Converter", "None")] ?? String)(text);
}

export function Spammer() {
  const { spam } = useT("common").notes;
  const phrases = useRef(spam);
  phrases.current = spam;

  useEffect(() => {
    let timer = 0;
    let sent = 0;
    const send = () => {
      const list = phrases.current;
      notify("spam", write(list[sent++ % list.length]));
      timer = window.setTimeout(send, Math.max(200, between(given("Spammer", "Delay", [500, 1000]))));
    };
    send();
    return () => window.clearTimeout(timer);
  }, []);

  return null;
}
