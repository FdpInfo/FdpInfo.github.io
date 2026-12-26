import type { Messages } from "@/messages";

const hud: Messages["hud"] = {
  title: "HUD Designer",
  lead: "客户端里的 HUD 编辑器，在这里就能直接用。拖动元素可以移动它，点一下可以改大小、颜色和选项。",
  leadTouch: "客户端里的 HUD 编辑器，在这里就能直接用。拖动元素可以移动它，点一下可以改大小、颜色和选项。",
  bar: {
    layouts: "现成布局",
    standard: "默认",
    pvp: "PvP",
    minimal: "极简",
    full: "完整",
    undo: "撤销",
    redo: "重做",
    editor: "编辑器",
  },
  stage: {
    label: "带有 HUD 的游戏画面",
    keys: "Enter 打开选项，方向键移动元素，按住 Shift 移动更快，Delete 删除。",
  },
  tips: [
    { key: "鼠标滚轮", text: "调整选中元素的大小" },
    { key: "← ↑ ↓ →", text: "移动 1 px，按住 Shift 移动 10 px" },
    { key: "Alt", text: "拖动时不吸附" },
    { key: "Delete", text: "删除" },
    { key: "Ctrl + Z", text: "撤销" },
  ],
  panel: {
    back: "返回列表",
    move: "{name}。用方向键移动这个窗口",
    horizontal: "水平方向",
    vertical: "垂直方向",
    color: "选择颜色",
    follow: "跟随主题",
    opacity: "不透明度",
  },
  news: {
    added: "已添加 {name}",
    removed: "已删除 {name}",
    undo: "已撤销",
    redo: "已重做",
  },
};

export default hud;
