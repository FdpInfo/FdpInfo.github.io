import type { Messages } from "@/messages";

const modules: Messages["modules"] = {
  title: "Módulos",
  lead: "Los {count} módulos de FDP Client y lo que hace cada uno.",
  search: "Buscar por nombre o por lo que hace",
  found: "{count} de {total}",
  none: "Ningún módulo coincide con “{query}”.",
  clear: "Borrar la búsqueda",
  categories: "Categorías",
  live: "Funciona en esta página",
  turnOn: "Activar {name}",
  turnOff: "Desactivar {name}",
  use: "Usar {name}",
  source: "Esta lista sale del código fuente del cliente, en el commit {commit}.",
  download: "Descargar FDP Client",
};

export default modules;
