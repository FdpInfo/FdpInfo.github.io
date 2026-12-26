import type { Draw, DrawProps, Drawing, ElementType, Options } from "../types";
import { armor } from "./Armor";
import { arraylist } from "./Arraylist";
import { cooldown } from "./Cooldown";
import { effects } from "./Effects";
import { hotKeys } from "./HotKeys";
import { inventory } from "./Inventory";
import { keystrokes } from "./Keystrokes";
import { blockCounter, text } from "./Labels";
import { model } from "./Model";
import { notifications } from "./Notifications";
import { performanceStats } from "./PerformanceStats";
import { image } from "./Picture";
import { radar } from "./Radar";
import { rearView } from "./RearView";
import { scoreboard } from "./Scoreboard";
import { spotifyDisplay } from "./SpotifyDisplay";
import { tabGui } from "./TabGUI";
import { targets } from "./Targets";
import { watermark } from "./Watermark";

export { FONTS, ready } from "./fonts";

const KEYS = ["horizontal", "vertical", "moving", "modules"] as const;

function kept(draw: Draw): Draw {
  const cache = new WeakMap<Options, { props: DrawProps; drawing: Drawing }>();
  return (props) => {
    const last = cache.get(props.options);
    if (last && KEYS.every((key) => last.props[key] === props[key])) return last.drawing;
    const drawing = draw(props);
    cache.set(props.options, { props, drawing });
    return drawing;
  };
}

export const ELEMENTS: Record<ElementType, Draw> = {
  Arraylist: kept(arraylist),
  Armor: kept(armor),
  BlockCounter: kept(blockCounter),
  Cooldown: kept(cooldown),
  Effects: kept(effects),
  HotKeys: kept(hotKeys),
  Image: kept(image),
  Inventory: kept(inventory),
  Keystrokes: kept(keystrokes),
  Model: kept(model),
  Notifications: kept(notifications),
  PerformanceStats: kept(performanceStats),
  Radar: kept(radar),
  RearView: kept(rearView),
  Scoreboard: kept(scoreboard),
  SpotifyDisplay: kept(spotifyDisplay),
  TabGUI: kept(tabGui),
  Targets: kept(targets),
  Text: kept(text),
  Watermark: kept(watermark),
};

export const SILENT: Record<string, readonly string[]> = {
  Arraylist: ["InactiveModulesStyle"],
  Armor: ["Alert Repair Reminder Threshold"],
  BlockCounter: ["ScaffoldOnly"],
  HotKeys: ["Font"],
  Image: ["Image"],
  Targets: [
    "Show When Chat",
    "Shadow",
    "Background-Color",
    "Fade",
    "Animation",
    "Animation Speed",
    "ResetBarWhenHiding",
  ],
  Text: ["ScaffoldOnly"],
};
