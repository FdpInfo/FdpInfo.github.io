import type { Messages } from "@/messages";

const changelogs: Messages["changelogs"] = {
  title: "Changelog",
  lead: "{changes} cambios en {versions} versiones, con lo más nuevo primero.",
  leadOf: "Todo lo que cambió en {name}, de la versión más nueva a la más antigua.",
  products: "Proyecto",
  search: "Buscar en el changelog",
  filter: "Mostrar",
  types: {
    all: "Todo",
    added: "Agregado",
    fixed: "Corregido",
    changed: "Cambiado",
    removed: "Eliminado",
  },
  versions: "Versiones",
  count: "Cambios: {count}",
  found: "Resultados: {count}",
  none: "Nada coincide con “{query}”.",
  clear: "Borrar la búsqueda",
  issues: {
    title: "Bugs conocidos y ya corregidos",
    text: "En seguimiento desde la {version}. Muchos ya se corrigieron en las versiones de esta página. ¿Encontraste otro? Repórtalo en GitHub.",
    report: "Reportar un bug",
  },
  releases: "Lanzamientos en GitHub",
  download: "Descargar esta versión",
  github: "Ver en GitHub",
  original: "Las entradas se publican en inglés, tal como las escribe el equipo.",
};

export default changelogs;
