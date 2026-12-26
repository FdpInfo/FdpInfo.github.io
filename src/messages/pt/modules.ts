import type { Messages } from "@/messages";

const modules: Messages["modules"] = {
  title: "Módulos",
  lead: "Os {count} módulos do FDP Client e o que cada um faz.",
  search: "Buscar por nome ou função",
  found: "{count} de {total}",
  none: "Nenhum módulo com “{query}”.",
  clear: "Limpar busca",
  categories: "Categorias",
  live: "Funciona nesta página",
  turnOn: "Ligar {name}",
  turnOff: "Desligar {name}",
  use: "Usar {name}",
  source: "Esta lista vem do código-fonte do cliente, no commit {commit}.",
  download: "Baixar FDP Client",
};

export default modules;
