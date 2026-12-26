const ART = {
  star: [
    "................",
    ".......aa.......",
    ".......aa.......",
    "......abba......",
    "......abba......",
    ".aaaaaabbaaaaaa.",
    ".abbbbbbbbbbbba.",
    "..abbbbbbbbbba..",
    "...abbbbbbbba...",
    "....abbbbbba....",
    "....abbccbba....",
    "...abbc..cbba...",
    "...abc....cba...",
    "..abc......cba..",
    "..aa........aa..",
    "................",
  ],
  idea: [
    "................",
    "......dddd......",
    ".....daaaad.....",
    ".....abbbba.....",
    ".....abccba.....",
    ".....daaaad.....",
    "......eeee......",
    "......effg......",
    "......effg......",
    "......effg......",
    "......effg......",
    "......effg......",
    "......effg......",
    "......effg......",
    "......gggg......",
    "................",
  ],
  bug: [
    "...h........h...",
    "....h......h....",
    "....hhhhhhhh....",
    "...hiihhhhiih...",
    ".h.hiihhhhiih.h.",
    "..hhhhhhhhhhhh..",
    "....hjjhhjjh....",
    ".hhhhjjhhjjhhhh.",
    "....hhhhhhhh....",
    "..hhhjjhhjjhhh..",
    ".h..hjjhhjjh..h.",
    "....hhhhhhhh....",
    "..hhhhjjjjhhhh..",
    ".h...hhhhhh...h.",
    "......hhhh......",
    "................",
  ],
  code: [
    "................",
    ".....kkkkkk.....",
    "....klllllmk....",
    ".....kkkkllmk...",
    ".........eelmk..",
    "........effklm..",
    ".......effgkllk.",
    "......effg..klk.",
    ".....effg...klk.",
    "....effg....klk.",
    "...effg.....kmk.",
    "..effg.......k..",
    ".effg...........",
    ".efg............",
    "..g.............",
    "................",
  ],
  file: [
    "................",
    "..nnnnnnnnn.....",
    "..nooooooonn....",
    "..nooooooonpn...",
    "..nooooooonnnn..",
    "..noooooooooon..",
    "..noqqqqqqooon..",
    "..noooooooooon..",
    "..noqqqqqqqqon..",
    "..noooooooooon..",
    "..noqqqqqqqoon..",
    "..noooooooooon..",
    "..noqqqqoooopn..",
    "..nppppppppppn..",
    "..nnnnnnnnnnnn..",
    "................",
  ],
} as const;

const INK: Record<string, string> = {
  a: "#fff3a6",
  b: "#ffd23d",
  c: "#e08a1e",
  d: "#ff9d2e",
  e: "#a9804f",
  f: "#7d5a34",
  g: "#4c351d",
  h: "#2f7d33",
  i: "#ff3b30",
  j: "#66c96b",
  k: "#1d6f77",
  l: "#4ae3d8",
  m: "#b9fff8",
  n: "#33303a",
  o: "#f6f3f7",
  p: "#c5becb",
  q: "#8b8494",
};

const PATHS = Object.fromEntries(
  Object.entries(ART).map(([name, rows]) => {
    const inks: Record<string, string> = {};
    rows.forEach((row, y) => {
      for (const { 0: run, index: x } of row.matchAll(/([a-z])\1*/g)) {
        inks[run[0]] = `${inks[run[0]] ?? ""}M${x} ${y}h${run.length}v1h-${run.length}z`;
      }
    });
    return [name, inks];
  })
);

export function PixelIcon({ name }: { name: keyof typeof ART }) {
  return (
    <svg viewBox="0 0 16 16" width={48} height={48} shapeRendering="crispEdges" aria-hidden="true">
      {Object.entries(PATHS[name]).map(([ink, path]) => (
        <path key={ink} fill={INK[ink]} d={path} />
      ))}
    </svg>
  );
}
