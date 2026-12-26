import type { Messages } from "@/messages";

const modules: Messages["modules"] = {
  title: "Módulos",
  lead: "Os {count} módulos do FDP Client e o que cada um faz. Abra qualquer um para ver as opções dele: são {options} no total.",
  search: "Buscar módulos e opções",
  options: "Opções: {count}",
  found: "{count} de {total}",
  none: "Nenhum módulo com “{query}”.",
  clear: "Limpar busca",
  categories: "Categorias",
  use: "Usar {name}",
  source: "Esta lista vem do código-fonte do cliente, no commit {commit}.",
  download: "Baixar FDP Client",
};

export default modules;
