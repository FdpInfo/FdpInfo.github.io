import type { Messages } from "@/messages";

const hud: Messages["hud"] = {
  title: "HUD Designer",
  lead: "El editor de HUD del cliente, funcionando aquí mismo. Arrastra un elemento para moverlo o haz clic en él para cambiar tamaño, colores y opciones.",
  leadTouch: "El editor de HUD del cliente, funcionando aquí mismo. Arrastra un elemento para moverlo o tócalo para cambiar tamaño, colores y opciones.",
  bar: {
    layouts: "Diseños listos",
    standard: "Inicial",
    pvp: "PvP",
    minimal: "Mínimo",
    full: "Completo",
    undo: "Deshacer",
    redo: "Rehacer",
    editor: "Editor",
  },
  stage: {
    label: "Pantalla del juego con tu HUD",
    keys: "Enter abre las opciones, las flechas mueven el elemento, Shift acelera y Supr lo quita.",
  },
  tips: [
    { key: "Rueda del mouse", text: "tamaño del elemento elegido" },
    { key: "← ↑ ↓ →", text: "1 px, con Shift 10 px" },
    { key: "Alt", text: "arrastra sin encajar" },
    { key: "Supr", text: "quita" },
    { key: "Ctrl + Z", text: "deshace" },
  ],
  panel: {
    back: "Volver a la lista",
    move: "{name}. Mueve esta ventana con las flechas",
    horizontal: "Lado horizontal",
    vertical: "Lado vertical",
    color: "Elegir un color",
    follow: "Seguir el tema",
    opacity: "Opacidad",
  },
  news: {
    added: "{name} agregado",
    removed: "{name} quitado",
    undo: "Cambio deshecho",
    redo: "Cambio rehecho",
  },
};

export default hud;
