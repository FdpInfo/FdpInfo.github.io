import type { Messages } from "@/messages";

const download: Messages["download"] = {
  title: "Descargar",
  lead: "Dos builds del mismo cliente, hechas por GitHub Actions directamente desde el código fuente. Elige la que vaya con tu forma de jugar.",
  forge: {
    title: "Forge",
    text: "Para Minecraft Forge 1.8.9 en Windows, macOS y Linux.",
    button: "Descargar para Forge",
    copy: "Copiar el SHA-256 de la build de Forge",
  },
  inject: {
    title: "Inject",
    text: "Para Lunar Client 1.8.9 con el juego ya abierto. Solo para Windows, y necesita ZAVZ.",
    button: "Descargar para ZAVZ",
    soon: "Próximamente",
    zavz: "Descargar ZAVZ",
    copy: "Copiar el SHA-256 de la build de Inject",
  },
  steps: "Cómo instalarla",
  release: "Ver todos los lanzamientos",
  downloads: "{count} descargas en GitHub hasta ahora.",
  install: {
    title: "Cómo instalar",
    forge: "Con Forge",
    forgeSteps: [
      "Instala Java 8 y Forge 1.8.9. En el launcher de Minecraft, elige Forge, abre el juego una vez y ciérralo.",
      "¿Vas a actualizar? Borra antes el .jar anterior de FDP Client.",
      "Descomprime el archivo descargado y pon el .jar de FDP Client en la carpeta mods, dentro de %appdata%\\.minecraft.",
      "Abre Forge otra vez y pulsa Shift derecho para ver el menú.",
    ],
    inject: "Con ZAVZ, en Lunar Client",
    injectSteps: [
      "Descarga ZAVZ y ábrelo. Necesita Windows.",
      "Abre Lunar Client 1.8.9 y espera a que aparezca el menú principal.",
      "En ZAVZ, pulsa JAR, elige el .jar de FDP Client Inject y pulsa Save selection.",
      "Pulsa Inject y luego Inject into running Lunar, selecciona el juego y pulsa Inject.",
      "Pulsa Ctrl derecho para ver el menú.",
    ],
    java: "Descargar Java 8",
    forgeLink: "Descargar Forge 1.8.9",
    zavz: "Descargar ZAVZ",
    guide: "Guía completa para Lunar Client, en inglés",
  },
  check: {
    title: "Revisa tu archivo",
    text: "Cada build de esta página muestra su SHA-256. Ejecuta uno de estos comandos con el archivo que descargaste: el resultado tiene que ser el mismo.",
    windows: "Windows",
    unix: "macOS y Linux",
    copy: "Copiar el comando",
  },
  about: {
    title: "¿Qué es FDP Client?",
    text: "FDP Client es un cliente de hacks gratis y de código abierto para Minecraft 1.8.9. Nació a partir de LiquidBounce, cuando ese proyecto dejó la 1.8.9, y creció hasta convertirse en un cliente independiente, con {modules} módulos, {themes} temas y un menú que puedes arrastrar por la pantalla. Todo el código fuente está en GitHub con licencia GPL-3.0.",
    ban: "La mayoría de los servidores públicos prohíben los hacks y pueden banear tu cuenta. Úsalo donde esté permitido o con una cuenta que no te importe perder.",
    changes: "Ver las novedades",
    source: "Ver el código fuente",
  },
  toast: {
    title: "Abriendo la página oficial",
    text: "lucas-lima.xyz, en {seconds} s",
    stoppedTitle: "Te quedas aquí",
    stoppedText: "Los botones de descarga siguen funcionando.",
    stop: "Quedarme aquí",
    go: "Ir ahora",
  },
};

export default download;
