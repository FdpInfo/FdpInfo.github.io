const SLOW = 1 / 40;
const REST = 20;
const WINDOW = 24;

export function createPace(worst: number, change: (level: number) => void) {
  let level = 1;
  let best = 1;
  let locked = false;
  let patience = 4;
  let good = 0;
  let before = 0;
  let sum = 0;
  let count = 0;
  let rest = REST;

  const go = (next: number) => {
    level = next;
    rest = REST;
    change(level);
  };

  return {
    get level() {
      return level;
    },
    start(from: number) {
      best = from;
      go(from ? Math.max(from, level) : 0);
    },
    rest() {
      rest = REST;
    },
    watch(dt: number) {
      if (rest > 0) {
        rest--;
        sum = count = 0;
        return;
      }
      sum += dt;
      if (++count < WINDOW) return;
      const mean = sum / count;
      const useless = before > 0 && mean > before * 0.9;
      sum = count = before = 0;
      if (mean < SLOW) locked = false;
      if (useless) locked = true;
      if (mean > SLOW && !locked && level < worst) {
        before = mean;
        patience *= 2;
        good = 0;
        go(level + 1);
      } else if (useless || (mean < SLOW && level > best && ++good >= patience)) {
        good = 0;
        go(Math.max(best, level - 1));
      }
    },
  };
}
