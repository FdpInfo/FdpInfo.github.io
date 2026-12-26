"use client";

import { memo } from "react";
import { ColorField } from "@/components/fields/ColorField";
import { useGui } from "@/gui/store";
import { moveChoice } from "@/gui/ThemeStrip";
import { themeByName } from "@/lib/client-data";
import { useT } from "@/lib/i18n/client";
import { FONTS } from "./elements";
import { alphaOf, fontOf, LONGEST, shownOptions } from "./info";
import styles from "./Rows.module.css";
import type { Color, ElementType, Font, Option, Options, Value } from "./types";

type Change = (name: string, value: Value) => void;

const FONT_LABELS = FONTS.map(({ label }) => label);

const STEPS = [0.01, 0.05, 0.1, 0.5, 1, 5, 10];
const STOPS = 400;

function stepOf(min: number, max: number): number {
  return STEPS.find((step) => step >= (max - min) / STOPS) ?? 1;
}

export function Slider({
  name,
  text,
  value,
  min,
  max,
  step,
  onChange,
}: {
  name: string;
  text: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className={styles.slider}>
      <span>
        {name}: <b>{text}</b>
      </span>
      <input
        type="range"
        aria-label={name}
        aria-valuetext={text}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
      />
    </label>
  );
}

export function Choice<Name extends string>({
  name,
  hint,
  choices,
  value,
  inline,
  onPick,
}: {
  name: string;
  hint?: string;
  choices: readonly Name[];
  value: Name;
  inline?: boolean;
  onPick: (choice: Name) => void;
}) {
  return (
    <div
      className={inline ? styles.sides : styles.choice}
      role="radiogroup"
      aria-label={hint ?? name}
      onKeyDown={moveChoice}
    >
      <span aria-hidden="true">{name}</span>
      {choices.map((choice) => (
        <button
          key={choice}
          type="button"
          role="radio"
          aria-checked={choice === value}
          tabIndex={choice === value ? 0 : -1}
          onClick={() => onPick(choice)}
        >
          {inline ? null : <i aria-hidden="true">&gt; </i>}
          {choice}
        </button>
      ))}
    </div>
  );
}

function Switch({ name, on, onChange }: { name: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button type="button" role="switch" className={styles.switch} aria-checked={on} onClick={() => onChange(!on)}>
      {name}
    </button>
  );
}

function Paint({ name, value, onChange }: { name: string; value: Color; onChange: (color: Color) => void }) {
  const { panel } = useT("hud");
  const theme = useGui((state) => state.theme);
  const { hex, follow } = value;
  const [solid, opacity] = [hex.slice(0, 7), hex.slice(7)];
  const code = (follow ? themeByName(theme)!.from : solid).slice(1) + opacity;
  const own = (next: string) => onChange({ hex: next, follow: false });
  return (
    <div className={styles.paint} role="group" aria-label={name}>
      <span>
        {name}: <code>#{code.toUpperCase()}</code>
      </span>
      <button
        type="button"
        className={styles.follow}
        aria-pressed={follow}
        aria-label={panel.follow}
        data-tip={panel.follow}
        onClick={() => onChange({ hex, follow: true })}
      />
      <span className={styles.own} data-tip={panel.color} data-worn={!follow || undefined}>
        <ColorField label={panel.color} value={hex} bare onOpen={() => follow && own(hex)} onChange={own} />
      </span>
      <input
        type="range"
        aria-label={panel.opacity}
        aria-valuetext={`${Math.round(alphaOf(hex) / 2.55)}%`}
        min={0}
        max={255}
        value={alphaOf(hex)}
        onChange={(event) =>
          onChange({ follow, hex: solid + event.currentTarget.valueAsNumber.toString(16).padStart(2, "0") })
        }
      />
    </div>
  );
}

function Row({ option, value, onChange }: { option: Option; value: Value; onChange: Change }) {
  const { name, kind, min = 0, max = 0, choices = [] } = option;
  const change = (next: Value) => onChange(name, next);
  switch (kind) {
    case "switch":
      return <Switch name={name} on={value as boolean} onChange={change} />;
    case "whole":
    case "decimal":
      return (
        <Slider
          name={name}
          text={kind === "whole" ? String(value) : (value as number).toFixed(2)}
          value={value as number}
          min={min}
          max={max}
          step={kind === "whole" ? 1 : stepOf(min, max)}
          onChange={change}
        />
      );
    case "choice":
      return <Choice name={name} choices={choices} value={value as string} onPick={change} />;
    case "color":
      return <Paint name={name} value={value as Color} onChange={change} />;
    case "text":
      return (
        <label className={styles.text}>
          <span>{name}:</span>
          <input
            type="text"
            value={value as string}
            maxLength={LONGEST}
            autoComplete="off"
            spellCheck="false"
            onFocus={(event) => event.currentTarget.select()}
            onChange={(event) => change(event.currentTarget.value)}
          />
        </label>
      );
    case "font":
      return (
        <Choice
          name={name}
          choices={FONT_LABELS}
          value={fontOf(value as Font)!.label}
          onPick={(label) => change(FONTS.find((font) => font.label === label)!.value)}
        />
      );
  }
}

export const OptionRows = memo(function OptionRows({
  type,
  options,
  modules,
  onChange,
}: {
  type: ElementType;
  options: Options;
  modules: readonly string[];
  onChange: Change;
}) {
  return shownOptions(type, options, modules).map((option) => (
    <Row key={option.name} option={option} value={options[option.name]} onChange={onChange} />
  ));
});
