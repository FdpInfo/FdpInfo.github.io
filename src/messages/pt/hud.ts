import type { Messages } from "@/messages";

const hud: Messages["hud"] = {
  title: "HUD Designer",
  lead: "O editor de HUD do cliente, funcionando aqui mesmo. Arraste um elemento para mover ou clique nele para mudar tamanho, cores e opções.",
  leadTouch: "O editor de HUD do cliente, funcionando aqui mesmo. Arraste um elemento para mover ou toque nele para mudar tamanho, cores e opções.",
  bar: {
    layouts: "Layouts prontos",
    standard: "Padrão",
    pvp: "PvP",
    minimal: "Mínimo",
    full: "Completo",
    undo: "Desfazer",
    redo: "Refazer",
    editor: "Editor",
  },
  stage: {
    label: "Tela do jogo com o seu HUD",
    keys: "Enter abre as opções, as setas movem o elemento, Shift acelera e Delete remove.",
  },
  tips: [
    { key: "Roda do mouse", text: "tamanho do elemento selecionado" },
    { key: "← ↑ ↓ →", text: "1 px, com Shift 10 px" },
    { key: "Alt", text: "arrasta sem encaixar" },
    { key: "Delete", text: "remove" },
    { key: "Ctrl + Z", text: "desfaz" },
  ],
  panel: {
    back: "Voltar para a lista",
    move: "{name}. Mova esta janela com as setas",
    horizontal: "Lado horizontal",
    vertical: "Lado vertical",
    color: "Escolher uma cor",
    follow: "Seguir o tema",
    opacity: "Opacidade",
  },
  news: {
    added: "{name} adicionado",
    removed: "{name} removido",
    undo: "Mudança desfeita",
    redo: "Mudança refeita",
  },
};

export default hud;
