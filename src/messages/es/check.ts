import type { Messages } from "@/messages";

const check: Messages["check"] = {
  title: "Revisa tu archivo",
  lead: "Suelta aquí cualquier archivo de FDP Client, Julia o ZAVZ y mira qué versión es. Lo lee tu propio ordenador y no se sube nada.",
  slot: "Elegir un archivo para revisar",
  idle: {
    name: "Casilla vacía",
    text: "Arrastra un archivo a cualquier parte de esta página o haz clic en la casilla para elegir uno.",
    touch: "Toca la casilla para elegir un archivo.",
  },
  reading: {
    name: "Leyendo {name}",
    text: "Calculando su SHA-256.",
  },
  release: {
    name: "{product} {version}",
    text: "Publicado en GitHub el {date}. Es el mismo archivo, byte a byte.",
  },
  build: {
    name: "{product}, última build",
    text: "Hecha por GitHub Actions el {date}. Es el mismo archivo, byte a byte.",
  },
  unknown: {
    name: "Archivo desconocido",
    text: "No coincide con ninguno de los {count} archivos publicados hasta hoy. Bórralo y descárgalo de nuevo desde esta web.",
  },
  zip: "Si este .jar salió de un .zip, suelta el .zip.",
  offline: {
    name: "No se pudo terminar la revisión",
    text: "Una parte de la lista de versiones no cargó. Este es el SHA-256 de {name}: inténtalo de nuevo en un momento o compáralo tú mismo.",
  },
  big: {
    name: "Demasiado grande",
    text: "Ningún archivo nuestro pasa de {size}.",
  },
  broken: {
    name: "No se pudo leer {name}",
    text: "Suelta un solo archivo a la vez, no una carpeta.",
  },
  open: "Ver en GitHub",
};

export default check;
