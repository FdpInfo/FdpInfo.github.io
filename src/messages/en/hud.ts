const hud = {
  title: "HUD Designer",
  lead: "The client's HUD editor, working right here. Drag an element to move it, or click it to change its size, colors and options.",
  leadTouch: "The client's HUD editor, working right here. Drag an element to move it, or tap it to change its size, colors and options.",
  bar: {
    layouts: "Ready layouts",
    standard: "Default",
    pvp: "PvP",
    minimal: "Minimal",
    full: "Full",
    undo: "Undo",
    redo: "Redo",
    editor: "Editor",
  },
  stage: {
    label: "Game screen with your HUD",
    keys: "Enter opens the options, the arrow keys move the element, Shift makes them faster and Delete removes it.",
  },
  tips: [
    { key: "Mouse wheel", text: "size of the selected element" },
    { key: "← ↑ ↓ →", text: "1 px, with Shift 10 px" },
    { key: "Alt", text: "drag without snapping" },
    { key: "Delete", text: "remove" },
    { key: "Ctrl + Z", text: "undo" },
  ],
  panel: {
    back: "Back to the list",
    move: "{name}. Move this window with the arrow keys",
    horizontal: "Horizontal side",
    vertical: "Vertical side",
    color: "Pick a color",
    follow: "Follow the theme",
    opacity: "Opacity",
  },
  news: {
    added: "{name} added",
    removed: "{name} removed",
    undo: "Change undone",
    redo: "Change redone",
  },
};

export default hud;
