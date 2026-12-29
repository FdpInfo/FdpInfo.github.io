import type { Messages } from "@/messages";

const home: Messages["home"] = {
  hero: {
    lead: "El cliente de hacks gratis y de código abierto para Minecraft 1.8.9.",
    download: "Descargar",
    gui: "Este menú funciona. Activa un módulo y mira la página.",
  },
  servers: "Servidores de Minecraft",
  stats: {
    title: "FDP Client en cifras",
    downloads: "Descargas",
    stars: "Estrellas",
    commits: "Commits",
    contributors: "Colaboradores",
  },
  numbers:
    "{downloads}\u00a0descargas, {stars}\u00a0estrellas y {commits}\u00a0commits de {people}\u00a0personas. Todo a la vista.",
  install: {
    title: "Dos caminos",
    lead: "El mismo cliente, los mismos módulos. Elige el camino que vaya con tu forma de jugar.",
    forge: {
      title: "Forge",
      text: "Un solo .jar en la carpeta mods.",
      steps: [
        "Instala Java 8 y Forge 1.8.9, abre el juego una vez y ciérralo.",
        "Pon el .jar en la carpeta mods, dentro de %appdata%\\.minecraft. Si se descargó un .zip, descomprímelo antes.",
        "Abre Forge otra vez y pulsa Shift derecho.",
      ],
      button: "Descargar para Forge",
    },
    inject: {
      title: "Inject",
      text: "Se carga en Lunar Client con el juego abierto. Solo para Windows.",
      steps: [
        "Abre Lunar Client 1.8.9 y espera a que aparezca el menú principal.",
        "En ZAVZ, pulsa JAR, elige el .jar de FDP Client Inject y pulsa Save selection.",
        "Pulsa Inject y luego Inject into running Lunar, selecciona el juego, pulsa Inject y abre el menú con Ctrl derecho.",
      ],
      button: "Descargar Inject",
      zavz: "Descargar ZAVZ",
    },
    guide: "Guía completa",
  },
  themes: {
    title: "{count} temas",
    lead: "Cada par de colores de esta ruleta viene del cliente. El sitio va pasando por algunos hasta que elijas el tuyo.",
    label: "Temas del cliente",
    current: "Llevas puesto",
    random: "Girar la ruleta",
  },
  modules: {
    title: "{count} módulos",
    lead: "Pasa el cursor sobre un nombre para ver qué hace. Los que resaltan también funcionan aquí mismo: haz clic en ellos.",
    leadTouch: "Toca un nombre para ver qué hace. Los que resaltan también funcionan aquí mismo.",
    all: "Ver la lista completa",
  },
  capes: {
    title: "{count} capas",
    lead: "Todas vienen en el Cape Manager. Arrastra al jugador para girarlo.",
    label: "Elige una capa",
    turn: "Girar al jugador con la capa {name}",
    own: {
      title: "Pruébalas con tu propia skin",
      name: "Tu nombre en Minecraft",
      wear: "Ponérsela",
      loading: "Buscando a {name}…",
      missing: "No hay ninguna skin para {name}. Revisa el nombre e inténtalo otra vez.",
      worn: "Llevas la skin de {name}.",
      reset: "Volver a la primera skin",
      note: "La skin viene de mc-heads.net.",
    },
  },
  video: {
    title: "Un minuto de SkyWars",
    lead: "Grabado dentro del juego con FDP Client.",
    play: "Reproducir el video",
    label: "Partida de SkyWars grabada con FDP Client",
    failed: "El video no cargó. Inténtalo de nuevo.",
    controls: "Controles del video",
    pause: "Pausar",
    resume: "Reproducir",
    mute: "Quitar el sonido",
    sound: "Activar el sonido",
    volume: "Volumen",
    full: "Pantalla completa",
    small: "Salir de pantalla completa",
    position: "Posición en el video",
    time: "{at} de {length}",
  },
  changes: {
    title: "Lo nuevo de la {version}",
    lead: "{count} cambios hasta ahora y {total} desde la B4.",
    count: "{count} cambios",
    all: "Ver el changelog",
    get: "Descargar esta build",
  },
  julia: {
    title: "¿Solo vienes por lo visual?",
    lead: "Julia es un mod visual para el mismo Minecraft 1.8.9: cielos animados, armas 3D, estelas y un HUD a tu gusto.",
    button: "Conoce a Julia",
    label: "Julia cambiando el cielo y el arma en Minecraft 1.8.9",
  },
  zavz: {
    title: "¿Ya tienes el juego abierto?",
    lead: "ZAVZ carga FDP Client o Julia en un Minecraft 1.8.9 que ya está en marcha. Gratis, de código abierto y solo para Windows.",
    button: "Conoce ZAVZ",
    label: "ZAVZ cargando FDP Client Inject en Lunar Client",
  },
  questions: {
    title: "Preguntas",
    items: [
      {
        question: "¿Qué es FDP Client?",
        answer:
          "Un cliente de hacks gratis y de código abierto para Minecraft 1.8.9. Nació a partir de LiquidBounce, cuando ese proyecto dejó la 1.8.9, y ahora se desarrolla por su cuenta con licencia GPL-3.0.",
      },
      {
        question: "¿En qué versiones funciona?",
        answer:
          "En Minecraft 1.8.9. Usa la [build de Forge](/download/#forge) con Forge 1.8.9, o la [build de Inject](/download/#inject) con [ZAVZ](/zavz/) en Lunar Client 1.8.9.",
      },
      {
        question: "¿De verdad es gratis?",
        answer:
          "Sí. No hay versión de pago y todo el código fuente está [en GitHub](fdp).",
      },
      {
        question: "¿Me pueden banear por usarlo?",
        answer:
          "Sí. La mayoría de los servidores de Minecraft prohíben los hacks y pueden banear tu cuenta. Úsalo donde esté permitido o con una cuenta que no te importe perder.",
      },
      {
        question: "Mi antivirus se queja de ZAVZ. ¿Es normal?",
        answer:
          "Los antivirus suelen marcar los inyectores como virus porque el malware usa técnicas parecidas. El código fuente de ZAVZ y de FDP Client es público, y cada build de este sitio trae su SHA-256 para que puedas [comprobar el archivo que descargaste](/download/#check).",
      },
      {
        question: "¿Cómo abro el menú en el juego?",
        answer:
          "Con Shift derecho en Forge y con Ctrl derecho en la build de Inject. Puedes cambiar la tecla dentro del cliente.",
      },
      {
        question: "¿Qué idiomas habla el cliente?",
        answer:
          "La interfaz está en inglés, portugués de Brasil y de Portugal, ruso, búlgaro y chino simplificado y tradicional.",
      },
    ],
    more: "¿Tienes más preguntas? Pregunta en",
  },
};

export default home;
