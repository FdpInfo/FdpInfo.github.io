import type { Messages } from "@/messages";

const modules: Messages["modules"] = {
  title: "Módulos",
  lead: "Los {count} módulos de FDP Client y lo que hace cada uno. Abre cualquiera para ver sus opciones: son {options} en total.",
  search: "Buscar módulos y opciones",
  options: "Opciones: {count}",
  found: "{count} de {total}",
  none: "Ningún módulo coincide con “{query}”.",
  clear: "Borrar la búsqueda",
  categories: "Categorías",
  use: "Usar {name}",
  source: "Esta lista sale del código fuente del cliente, en el commit {commit}.",
  download: "Descargar FDP Client",
};

export default modules;
