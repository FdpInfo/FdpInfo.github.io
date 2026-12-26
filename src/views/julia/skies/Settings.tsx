"use client";

import { useId, type CSSProperties } from "react";
import { Select } from "@/components/fields/Select";
import { useT } from "@/lib/i18n/client";
import { isChanged, type Option, type Sky, type Values } from "./catalog";
import styles from "./Settings.module.css";

type Props = {
  sky: Sky;
  values?: Values;
  still: boolean;
  dyed: boolean;
  onDye: (dyed: boolean) => void;
  onChange: (values: Values) => void;
};

const FEW = 6;

const written = (value: number, { step, unit }: NonNullable<Option["range"]>) =>
  value.toFixed(step < 1 ? 2 : 0) + unit;

function Switch({ name, on, onChange }: { name: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button type="button" role="switch" className={styles.switch} aria-checked={on} onClick={() => onChange(!on)}>
      <span>{name}</span>
      <i />
    </button>
  );
}

function Control({ option, value, onChange }: { option: Option; value: number; onChange: (value: number) => void }) {
  const id = useId();
  const { name, range, choices } = option;
  if (range) {
    const { min, max, step } = range;
    return (
      <div className={styles.slider}>
        <label htmlFor={id}>{name}</label>
        <span aria-hidden="true">{written(value, range)}</span>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-valuetext={written(value, range)}
          style={{ "--part": (value - min) / (max - min) } as CSSProperties}
          onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
        />
      </div>
    );
  }
  if (choices) {
    const names = choices.map((choice) => choice.name);
    return (
      <div className={styles.choice}>
        <span>{name}</span>
        <Select label={name} value={names[value]} choices={names} onChange={(next) => onChange(names.indexOf(next))} />
      </div>
    );
  }
  return <Switch name={name} on={value === 1} onChange={(on) => onChange(Number(on))} />;
}

export function Settings({ sky, values = {}, still, dyed, onDye, onChange }: Props) {
  const text = useT("skies");
  const valueOf = ({ id, value }: Option) => values[id] ?? value;
  const changed = isChanged(sky, values);
  const shown = sky.options.filter(({ only }) => {
    if (!only) return true;
    return valueOf(sky.options.find(({ id }) => id === only.id)!) === only.value;
  });

  if (still) {
    return (
      <div className={styles.set}>
        <p className={styles.still}>{text.still}</p>
      </div>
    );
  }
  return (
    <div className={styles.set}>
      <div className={styles.bar}>
        <h4>{text.settings}</h4>
        <Switch name={text.colors} on={dyed} onChange={onDye} />
        <button
          type="button"
          className={styles.reset}
          aria-disabled={!changed}
          onClick={() => changed && onChange({})}
        >
          {text.reset}
        </button>
      </div>
      <div className={styles.options} data-few={shown.length <= FEW || undefined} translate="no">
        {shown.map((option) => (
          <Control
            key={option.id}
            option={option}
            value={valueOf(option)}
            onChange={(value) => onChange({ ...values, [option.id]: value })}
          />
        ))}
      </div>
    </div>
  );
}
