import type { Messages } from "@/messages";

const changelogs: Messages["changelogs"] = {
  title: "Changelog",
  lead: "{changes} mudanças em {versions} versões, da mais nova para a mais antiga.",
  leadOf: "Tudo que mudou no {name}, da versão mais nova para a mais antiga.",
  products: "Projeto",
  search: "Buscar no changelog",
  filter: "Mostrar",
  types: {
    all: "Tudo",
    added: "Adicionado",
    fixed: "Corrigido",
    changed: "Alterado",
    removed: "Removido",
  },
  versions: "Versões",
  count: "Mudanças: {count}",
  found: "Resultados: {count}",
  none: "Nenhum resultado para “{query}”.",
  clear: "Limpar busca",
  issues: {
    title: "Bugs conhecidos e já corrigidos",
    text: "Registrados desde a {version}. Muitos já foram corrigidos nas versões desta página. Achou outro? Reporte no GitHub.",
    report: "Reportar um bug",
  },
  releases: "Releases no GitHub",
  download: "Baixar esta versão",
  github: "Ver no GitHub",
  original: "As notas são publicadas em inglês, do jeito que a equipe escreve.",
};

export default changelogs;
