import type { Messages } from "@/messages";

const zavz: Messages["zavz"] = {
  title: "Carga un mod con el juego abierto.",
  lead:
    "ZAVZ mete FDP Client o Julia en un Minecraft 1.8.9 que ya está en marcha. Sin carpeta mods y sin perfiles extra en el launcher.",
  download: "Descargar ZAVZ",
  works: "Gratis y de código abierto · Solo para Windows",
  video: "ZAVZ encontrando Lunar Client, cargando FDP Client Inject y terminando",
  featuresTitle: "Del .jar al juego",
  features: [
    {
      title: "Elige qué cargar",
      text:
        "Selecciona el .jar de FDP Client Inject o el de Julia. ZAVZ comprueba cuál es y lo recuerda para la próxima vez.",
    },
    {
      title: "Encuentra el juego",
      text:
        "La detección automática busca Lunar Client, Badlion Client, CheatBreaker, CMCLIENT, Forge y el Minecraft 1.8.9 oficial. Los que estén abiertos aparecen en una lista para que elijas.",
    },
    {
      title: "O lo espera",
      text:
        "Activa la vigilancia, abre Lunar Client cuando quieras y FDP Client se cargará en cuanto empiece el juego.",
    },
    {
      title: "Ajústalo una vez",
      text:
        "Elige el proceso y el método de inyección para Julia, oculta tu nick mientras transmites y deja que la app se cierre sola al terminar.",
    },
  ],
  downloads: "Elige tu descarga",
  installer: {
    title: "Instalador",
    text: "Recomendado. Instala ZAVZ como cualquier programa de Windows.",
    button: "Descargar instalador",
    copy: "Copiar el SHA-256 del instalador",
  },
  portable: {
    title: "Portátil",
    text: "Un solo .exe que se abre sin instalar nada.",
    button: "Descargar versión portátil",
    copy: "Copiar el SHA-256 de la versión portátil",
  },
  beta: {
    title: "Última beta",
    text: "Se crea automáticamente con el código más nuevo: sale antes que la próxima versión y puede tener errores. El .zip trae el instalador y el .exe portátil.",
    button: "Descargar última beta",
    changes: "Qué cambió desde la {version}",
    copy: "Copiar el SHA-256 de la beta",
  },
  install: {
    title: "Cómo se usa",
    fdp: "Con FDP Client",
    fdpSteps: [
      "Descarga la build Inject de FDP Client.",
      "Abre Lunar Client 1.8.9 y espera a que aparezca el menú principal.",
      "En ZAVZ, pulsa JAR, elige el .jar de FDP Client Inject y pulsa Save selection.",
      "Pulsa Inject y luego Inject into running Lunar, selecciona el juego y pulsa Inject.",
      "Pulsa Ctrl derecho para ver el menú.",
    ],
    julia: "Con Julia",
    juliaSteps: [
      "Descarga el .jar de Julia.",
      "Abre Lunar Client 1.8.9.",
      "En ZAVZ, pulsa JAR, selecciona Julia, elige su .jar y pulsa Save selection.",
      "Pulsa Start y luego Detect, selecciona el juego y pulsa Inject.",
      "Entra en un mundo y pulsa Ctrl derecho, o escribe /zywl, para abrir el menú.",
    ],
    getFdp: "Descargar FDP Client",
    getJulia: "Descargar Julia",
  },
  demo: {
    lead: "Esta ventana funciona como la app real. Haz clic por toda ella: aquí no se descarga, instala ni inyecta nada.",
    label: "Ventana de ZAVZ para hacer clic",
    restart: "Empezar de nuevo",
    progress: "Paso {step} de {total}",
    key: "Ctrl derecho",
    menu: "El menú de Julia abierto en el juego",
    open: "Abrir",
    name: "Nombre",
    size: "Tamaño",
    cancel: "Cancelar",
    jar: "Pulsa JAR para elegir qué carga ZAVZ.",
    first: "Primero elige un .jar: pulsa JAR.",
    folder: "Pulsa la carpeta abierta de {name}.",
    file: "Elige el .jar que descargaste: {file}.",
    forge: "Ese va en la carpeta mods de Forge. Pulsa la carpeta otra vez y elige el .jar con “inject” en el nombre.",
    save: "ZAVZ reconoció el archivo. Pulsa Save selection.",
    launch: "Lunar Client está abierto. Pulsa {button}.",
    mode: "Pulsa {button}.",
    scan: "ZAVZ está buscando el juego.",
    list: "ZAVZ encontró el juego. Pulsa Inject.",
    waitFdp: "En la app real, esto puede tardar hasta cinco minutos.",
    waitJulia: "En la app real, esto puede tardar hasta 30 segundos.",
    done: "Listo. Pulsa Close y vuelve al juego.",
  },
  help: {
    title: "¿Algo salió mal?",
    items: [
      {
        question: "Mi antivirus bloquea ZAVZ",
        answer:
          "Los inyectores suelen marcarse porque el malware usa técnicas parecidas. El [código fuente](zavz) es público y el SHA-256 de cada archivo está en esta página, así que puedes [comprobar que el tuyo es el original](/zavz/#check).",
      },
      {
        question: "El juego no aparece en la lista",
        answer:
          "Abre el propio Minecraft 1.8.9, no solo el launcher, espera al menú principal y actualiza la lista. En esta versión, FDP Client Inject solo se carga en Lunar Client.",
      },
      {
        question: "Quiero cambiar al otro mod",
        answer:
          "Cierra Minecraft y ábrelo de nuevo antes de cargar otro proyecto. ZAVZ no carga dos veces en el mismo juego.",
      },
      {
        question: "Uso macOS o Linux",
        answer:
          "ZAVZ necesita Windows. En otros sistemas, usa la [build de Forge de FDP Client](/download/#forge) o [pon el .jar de Julia](/julia/#install) en la carpeta mods.",
      },
      {
        question: "¿Pueden banearme?",
        answer:
          "Depende de lo que cargues. La mayoría de los servidores públicos prohíbe los clientes de hacks como FDP Client y puede banear tu cuenta.",
      },
    ],
    bug: "Reportar un bug",
    community: "Preguntar en Discord",
    source: "Código fuente",
    official: "Página oficial",
  },
  legal:
    "ZAVZ no es un producto oficial de Minecraft y no está asociado con Mojang, Microsoft ni con los clientes que detecta.",
};

export default zavz;
