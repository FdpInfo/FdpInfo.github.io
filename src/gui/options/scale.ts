export type Scale = {
  last: number;
  at: (value: number) => number;
  value: (position: number) => number;
};

const SLACK = 1e-9;

export function scaleOf(min: number, max: number, whole: boolean): Scale {
  const rough = (max - min) / 100;
  const power = 10 ** Math.floor(Math.log10(rough) + SLACK);
  const nice = [10, 5, 2, 1].find((part) => part * power <= rough * 1.1)! * power;
  const step = whole ? (max - min < 260 ? 1 : Math.max(1, nice)) : nice;
  const digits = Math.max(0, -Math.floor(Math.log10(step) + SLACK));
  const first = Math.floor(min / step + SLACK) + 1;
  const inside = Math.max(0, Math.ceil(max / step - SLACK) - first);
  const last = inside + 1;
  return {
    last,
    at(value) {
      if (value <= min) return 0;
      if (value >= max) return last;
      return Math.min(last, Math.max(0, Math.round(value / step) - first + 1));
    },
    value(position) {
      if (position <= 0) return min;
      if (position >= last) return max;
      return Number(((first + position - 1) * step).toFixed(digits));
    },
  };
}
