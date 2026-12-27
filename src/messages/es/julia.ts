import type { Messages } from "@/messages";

const julia: Messages["julia"] = {
  title: "Un nuevo aspecto para tu Minecraft.",
  lead:
    "Cielos animados, armas 3D, estelas y un HUD a tu gusto. Solo cambia tu pantalla, así que el servidor no necesita el mod.",
  download: "Descargar Julia",
  works: "Para PC · Forge, o Lunar Client en Windows",
  demo:
    "El cielo, el arma en la mano y el menú de Julia cambiando en un mundo de Minecraft 1.8.9",
  downloads: "Elige tu descarga",
  release: {
    title: "Último lanzamiento",
    text: "El recomendado. Un solo .jar para Forge y Lunar Client.",
    copy: "Copiar el SHA-256 del lanzamiento",
    github: "Ver en GitHub",
  },
  build: {
    title: "Última build",
    text:
      "Se crea automáticamente con el código más nuevo, antes de publicarse como lanzamiento.",
    button: "Descargar última build",
    all: "Ver todas las builds",
    same: "Mismo archivo que el lanzamiento",
    copy: "Copiar el SHA-256 de la última build",
  },
  changeTitle: "Qué puedes cambiar",
  changeText: "Cada sección es independiente. Activa solo las que te gusten.",
  features: [
    {
      title: "Cielos",
      text:
        "35 cielos animados, del mármol líquido a la lluvia de código, o una imagen tuya.",
    },
    {
      title: "Armas",
      text:
        "36 armas, lisas o en pixel art 3D, con animaciones de inspección y la opción de llevar una en cada mano. También puedes importar las tuyas.",
    },
    {
      title: "Cosméticos",
      text:
        "31 alas, 15 gafas, 14 aureolas y 13 capas que solo tú ves. Novedad: ya está en la última build y llegará en el próximo lanzamiento.",
    },
    {
      title: "Movimiento",
      text: "24 estelas detrás de ti y 24 efectos donde caes o saltas.",
    },
    {
      title: "Flechas y perlas",
      text:
        "20 de las estelas también siguen lo que lanzas: flechas, perlas, bolas de nieve, huevos, pociones y el anzuelo. Novedad: ya está en la última build.",
    },
    {
      title: "Contorno del bloque",
      text:
        "24 estilos para el bloque al que apuntas, del neón a la miel que gotea, que también muestran cuánto falta para romperlo. Novedad: ya está en la última build.",
    },
    {
      title: "Música",
      text:
        "La isla muestra lo que suena en Spotify, con la portada y barras que siguen el sonido. Sin iniciar sesión: lee los controles multimedia de Windows. Novedad: ya está en la última build.",
    },
    {
      title: "HUD",
      text:
        "Punto de mira, hotbar, marcador, lista de jugadores, chat y nombres, además de una isla dinámica con FPS, ping y hora.",
    },
    {
      title: "Menú",
      text:
        "Elige una tarjeta, ajusta los detalles y mira casi todo en una vista previa en vivo. Guarda presets o envía el tuyo a un amigo como un código. El menú está en inglés.",
    },
  ],
  changeMore:
    "También hay efectos cuando golpeas o derrotas a alguien, brillo en el objeto, partículas y desenfoque de movimiento, además de viento, nieve o luciérnagas a tu alrededor.",
  install: {
    title: "Cómo instalar",
    text: "El mismo .jar sirve para las dos formas. Usa solo una a la vez.",
    forge: "Con Forge",
    forgeSteps: [
      "Instala Java 8 y Forge 1.8.9. En el launcher de Minecraft, elige Forge, abre el juego una vez y ciérralo.",
      "Pon el .jar de Julia en la carpeta mods, dentro de %appdata%\\.minecraft. Si vas a actualizar, borra antes el .jar anterior de Julia.",
      "Abre Forge otra vez, entra en un mundo y pulsa Shift derecho (Ctrl derecho si también tienes FDP Client), o escribe /zywl.",
    ],
    zavz: "En Lunar Client, con ZAVZ",
    zavzSteps: [
      "Descarga ZAVZ y ejecuta el instalador. Necesita Windows.",
      "Abre Lunar Client 1.8.9.",
      "En ZAVZ, pulsa JAR, selecciona Julia, elige el .jar de Julia que descargaste y pulsa Save selection.",
      "Pulsa Start y luego Detect, selecciona el juego y pulsa Inject.",
      "Entra en un mundo y pulsa Ctrl derecho, o escribe /zywl, para abrir el menú.",
    ],
    note:
      "La primera vez solo está activada la WaterMark. Abre una sección en el menú y usa su interruptor para activarla.",
    java: "Descargar Java 8",
    forgeLink: "Descargar Forge 1.8.9",
    zavzLink: "Descargar ZAVZ",
    guide: "Guía completa en GitHub, en inglés",
  },
  help: {
    title: "Solución de problemas",
    items: [
      {
        question: "El menú no se abre",
        answer:
          "Primero entra en un mundo. La tecla es Shift derecho en Forge, y Ctrl derecho en Lunar Client o si también tienes FDP Client. Siempre puedes escribir /zywl, y cambiar la tecla en Opciones > Controles.",
      },
      {
        question: "Nada cambió después de actualizar",
        answer:
          "Cierra el juego antes de reemplazar el .jar, porque el juego abierto sigue usando el anterior. En Lunar Client, abre también JAR en ZAVZ, elige el archivo nuevo y pulsa Save selection.",
      },
      {
        question: "Julia se cargó dos veces",
        answer: "Usa la carpeta mods o ZAVZ, nunca los dos.",
      },
      {
        question: "Un efecto no aparece",
        answer:
          "Revisa el interruptor en la parte superior de la sección. Con los shaders de OptiFine activados, algunos efectos pueden no aparecer.",
      },
      {
        question: "ZAVZ muestra un error",
        answer:
          "Copia el mensaje exacto y anota las versiones de Lunar Client, ZAVZ y Julia. Envíalo todo en un [reporte de bug de ZAVZ](zavzBug).",
      },
    ],
    bug: "Reportar un bug",
    community: "Preguntar en Discord",
    source: "Código fuente",
    official: "Página oficial",
  },
};

export default julia;
