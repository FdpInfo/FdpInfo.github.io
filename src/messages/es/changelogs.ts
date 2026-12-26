import type { Messages } from "@/messages";

const changelogs: Messages["changelogs"] = {
  title: "Changelog",
  lead: "{changes} cambios en {versions} versiones, con lo más nuevo primero.",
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
  more: "Mostrar los {count} cambios",
  issues: {
    title: "Bugs conocidos",
    text: "En seguimiento desde la {version}. ¿Encontraste otro? Repórtalo en GitHub.",
    report: "Reportar un bug",
  },
  releases: "Lanzamientos en GitHub",
  original: "Las entradas se publican en inglés, tal como las escribe el equipo.",
};

export default changelogs;
