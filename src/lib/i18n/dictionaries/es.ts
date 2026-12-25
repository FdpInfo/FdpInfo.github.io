import type { Dict } from "./en";
import type { DeepPartial } from "../types";

// Spanish. Anything omitted falls back to English.
export const es: DeepPartial<Dict> = {
  nav: {
    discord: "Discord",
    donateNow: "¡Donar ahora!",
    backHome: "Volver al inicio",
    search: "Buscar",
    searchAria: "Buscar en el sitio (abrir con Ctrl o Command + K)",
    language: "Idioma",
  },
  homeInject: {
    newLabel: "Nuevo",
    tryNow: "Probar ahora",
    announcementHint: "Guía y descargas",
    tagline: "El ejecutor de código abierto para proyectos Inject.",
    description: "Elige tu proyecto, carga la build y entra al juego.",
    buildGuide: "Guía de la build actual",
    downloadZavz: "Descargar ZAVZ",
    downloadInject: "Descargar FDP Client Inject",
    sourceCode: "ZAVZ en GitHub",
    compatibilityTitle: "Clientes compatibles con ZAVZ",
    instructions: "Instrucciones",
    stepsTitle: "Cómo usar FDP Client Inject",
    requirements:
      "ZAVZ funciona en Windows. Consulta la guía de la build actual para saber qué cliente y versión de Minecraft son compatibles con FDP Client Inject.",
    steps: [
      {
        title: "Descarga los archivos",
        description:
          "Ejecuta el instalador de ZAVZ. Descarga FDP Client Inject y guarda el .jar en una carpeta fácil de encontrar. Si descargaste un ZIP, extrae primero el .jar.",
      },
      {
        title: "Abre el juego y selecciona el JAR",
        description:
          "Abre el juego indicado en la guía de la build y espera a que aparezca el menú principal. En ZAVZ, abre JAR, elige FDP Client Inject, selecciona el archivo descargado y pulsa Save selection.",
      },
      {
        title: "Carga FDP Client",
        description:
          "Abre Inject y elige la opción indicada en la guía de la build. Si tu versión muestra Start, pulsa Start y luego Detect. Selecciona el juego abierto y confirma con Inject.",
      },
      {
        title: "Comprueba que se ha cargado",
        description:
          "Espera a que ZAVZ confirme que FDP Client se ha cargado. En Minecraft, pulsa Ctrl derecho para abrir ClickGUI o usa la tecla que guardaste si cambiaste el atajo.",
      },
    ],
    troubleshootingTitle: "Solución de problemas",
    troubleshooting: [
      {
        question: "El juego no aparece en la lista",
        answer:
          "Comprueba que Minecraft está abierto y que ha llegado al menú principal. Revisa el cliente y la versión en la guía de la build actual y actualiza la lista de juegos en ZAVZ.",
      },
      {
        question: "Moví el JAR o descargué otra build",
        answer:
          "Vuelve a seleccionar el .jar actual en ZAVZ y guarda la selección. Si FDP Client ya está cargado, reinicia Minecraft antes de cargar otra build.",
      },
      {
        question: "La descarga indica Próximamente",
        answer:
          "La página de descargas indica cuándo hay una build disponible. Vuelve a consultarla después del próximo lanzamiento de Inject.",
      },
      {
        question: "ZAVZ sigue mostrando un error",
        answer:
          "Copia el mensaje exacto del error y anota las versiones de Minecraft, ZAVZ y FDP Client Inject. Incluye esos datos al pedir ayuda en la comunidad.",
      },
    ],
    supportLink: "Pedir ayuda en la comunidad de FDP",
  },
  hero: {
    scrollDown: "Desplazar hacia abajo",
    badge: "Descarga la última beta ahora",
    title: "FDP Client. La mejor solución de cheating para Minecraft.",
    subtitle: "CLIENTE DE INYECCIÓN PARA MINECRAFT GRATIS Y DE CÓDIGO ABIERTO.",
    download: "¡Descargar ahora!",
    sourceCode: "Código fuente",
  },
  whatIsFdp: {
    heading: "¿Qué es FDP?",
    intro:
      "FDP es un cliente gratuito y de código abierto para Minecraft. Puedes cargar FDP Client Inject con ZAVZ. El proyecto se basó en LiquidBounce (legacy), que dejó de desarrollarse, y hoy se mantiene de forma independiente.",
    cleanestGuiTitle: "La GUI más limpia",
    cleanestGuiDesc:
      "Fácil de usar, permitiéndote hacer bypass de forma óptima sin importar tu nivel de habilidad.",
    downloadNow: "Descargar ahora",
    guiAlt: "Interfaz de FDP Client",
    featureFilledTitle: "Lleno de funciones",
    featureFilledDesc:
      "¿Quieres volar en tu servidor favorito? Hay un módulo para eso. ¿Quieres hacer Bhop alrededor de tu oponente y destruirlo antes de que sepa qué lo golpeó? Hay un módulo para eso.",
    featuresAlt: "Funciones de FDP Client",
    customizableTitle: "Personalizable",
    customizableDesc:
      "Nuestro revolucionario sistema de temas te permite personalizar FDP fácilmente para que se adapte a tu estilo.",
    logoAlt: "Logo de FDP Client",
    features: [
      {
        title: "Personalizable",
        desc: "Nuestro cheat se puede personalizar según tus necesidades.",
      },
      {
        title: "Configurable",
        desc: "FDP es altamente configurable y fácil de usar, permitiéndote hacer bypass de cualquier anticheat. ",
      },
      {
        title: "Adaptable",
        desc: "Puedes usar FDP en cualquier versión de Minecraft que quieras, desde la 1.8 hasta la 1.19.4. ",
      },
      {
        title: "Uptime",
        desc: "Te garantizamos un 99.9% de uptime.",
      },
    ],
    securityTitle: "Seguridad",
    securityBefore:
      "Tu información está segura con nosotros. Lee la política de privacidad",
    securityLink: "aquí",
    securityAfter: ". Cumplimos con el GDPR. ",
    translationTitle: "Traducción",
    translationDesc: "¿No sabes inglés? No hablo Inglis? FDP soporta 9 idiomas.",
  },
  features: {
    eyebrow: "El mejor cheat de Minecraft",
    title: "Domina a tus oponentes con FDP",
    desc: "Desarrollo activo, bypass de servidores populares, altamente personalizable, descarga gratis. Sin fallos con FDP.",
    tab1: "Actualizaciones constantes",
    tab2: "Compatible con todas las versiones de Minecraft",
    tab3: "Bypasses de última generación",
  },
  stats: {
    eyebrow: "FDP Client",
    title: "Nuestras estadísticas",
    subtitle: "FDP Client está en el mercado desde 2019.",
    previous: "Anterior",
    next: "Siguiente",
    s1Title: "Más de 100.000 usuarios",
    s1Desc: "Más de 100.000 clientes satisfechos a lo largo de 4 años. ",
    s1Link: "Comunidad y soporte ",
    s2Title: "99,9% de uptime",
    s2Desc: "La plataforma del client ofrece un 99,9% de uptime.",
    s2Link: "Ver commits ",
    s3Title: "90% de opiniones positivas",
    s3Desc: "Tenemos más de 100.000 clientes felices. ¿Cuándo te unes a nosotros?",
    s3Link: "Dona ahora ",
    s4Title: "Únete a la comunidad",
    s4DescBefore: "Tenemos comunidad en nuestros servidores de Discord. Únete ",
    s4Link: "Haz clic para unirte",
  },
  showcase: {
    title: "¿Quieres echar un vistazo?",
    subtitle: "Esto es FDP ->",
  },
  pricing: {
    eyebrow: "Donar",
    title: "Todos los productos son gratis, pero puedes apoyarnos ",
    subtitle:
      "No daña tu bolsillo y te ofrece todo lo que podrías querer en un cheat de Minecraft.",
    monthly: "Mensual",
    lifetime: "De por vida",
    suggested: "(sugerido)",
    payLifetime: "Pagar de por vida",
    perLifetime: "/de por vida",
    perDonate: "/donar",
    injectName: "FDP - Inject",
    injectDesc:
      "diseñado específicamente para ghost cheating, con una gran variedad de módulos modernos y avanzados creados para ese propósito.",
    commingSoon: "Próximamente",
    forgeName: "Forge 1.8.9",
    forgeDesc: "Por solo $5.0 puedes conseguir un CAPE exclusivo para siempre.",
    donateNow: "Donar ahora",
    moreName: "Con más próximamente. ",
    moreDesc: "Próximamente.",
    comingSoon: "Próximamente",
    rowVisuals: "Varios métodos de visuals",
    rowBypass: "Varios métodos de bypass",
    rowUpdates: "Actualizaciones frecuentes",
    creditCards: "Tarjetas de crédito",
    paymentMethods: "Varios métodos de pago",
    sota: "Bypasses de última generación",
    crypto: "Crypto",
    support247: "Soporte 24/7",
    otherPayments: "8+ otros métodos de pago",
  },
  testimonials: {
    role: "Cliente",
    quotes: [
      "fdp es honestamente uno de los mejores clientes que hay ahora mismo, si no el mejor; tiene bypasses increíbles, actualizaciones frecuentes y unos visuals geniales. si todavía no has usado el client estás cometiendo un gran error.",
      "Los mejores bypasses, este es sin duda el MEJOR client open source, además los visuals son INCREÍBLES, incluso tiene una velocidad extremadamente rápida (CON UN LONGJUMP).",
      "mi client favorito, actualizaciones muy frecuentes y un gran equipo de soporte. una comunidad muy amigable y, en general, excelentes bypasses y cheating descarado,",
    ],
  },
  footer: {
    logoAriaLabel: "FDP",
    logoAlt: "fdp",
    copyright:
      "lucas-lima.xyz. Todos los derechos reservados. Diseñado y desarrollado por",
    author: "lucsp.lima (aka Zywl)",
    products: "Productos",
    download: "Descargar",
    donatePlans: "Donar y planes",
    changelog: "Changelog",
    resources: "Recursos",
    community: "Comunidad",
    tos: "Términos de servicio",
    reportBug: "Reportar un bug",
    legals: "Legales",
    refund: "Política de reembolsos",
    terms: "Términos y condiciones",
    privacy: "Política de privacidad",
  },
  buyModal: {
    informationHeading: "Información del producto",
    price: "$24.99",
    tagsHeading: "Etiquetas",
    tag: "Minecraft",
    tagsCount: "1 etiquetas",
    optionsHeading: "Cupón del producto",
    descriptionHeading: "Descripción",
    description:
      "Compatible con Windows, MacOS, Linux. Recibirás actualizaciones de por vida.",
    choosePaymentMethod: "Elige un método de pago",
    resellerBefore:
      "También aceptamos Apple Pay, Bancontact, Transferencia bancaria (US), Débito, Crédito, Prepago, Cashapp, Giropay, GPay, iDeal, Klarna, Prezelewy24, SEPA Direct, Sofort, Venmo, QIWI/Тинькофф/Альфа банк/ВТБ/Почта банк en nuestro reseller",
    resellerAfter: "con un 10 por ciento de descuento.",
  },
  clients: {
    alt: ["Client 01", "Client 03", "Client 03", "Client 03", "Client 03"],
  },
  comingSoon: {
    ctaLabel: "Visita lucas-lima.xyz",
  },
  communityCards: {
    discord: {
      title: "Únete a nuestro Discord",
      desc: "Chatea con la comunidad, recibe ayuda y habla con los devs en tiempo real.",
      cta: "Abrir Discord",
    },
    changelog: {
      title: "Changelog y lanzamientos",
      desc: "Abre el changelog completo del sitio y los releases de GitHub en una pestaña nueva.",
      cta: "Ver changelog y GitHub",
    },
    bug: {
      title: "Reportar un bug",
      desc: "¿Encontraste un problema? Abre un ticket en GitHub para que podamos rastrearlo y arreglarlo rápido.",
      cta: "Abrir un issue en GitHub",
    },
    support: {
      title: "Apoya el proyecto",
      desc: "FDP es gratis — las donaciones lo mantienen vivo y desbloquean capes exclusivas.",
      cta: "Donar",
    },
  },
  palette: {
    dialogAriaLabel: "Búsqueda en el sitio",
    resultsAriaLabel: "Resultados",
    placeholder: "Buscar páginas, secciones…",
    esc: "esc",
    emptyPrefix: "Sin resultados para “",
    emptySuffix: "”.",
    footer: {
      navigate: "navegar",
      open: "abrir",
      close: "cerrar",
    },
  },
  redirectToast: {
    title: "Redirigiendo a la página de descargas",
    sub: "Te llevamos a nuestro sitio oficial…",
    stoppedTitle: "Redirección detenida",
    stoppedSub: "Explora las builds en esta página.",
    goNow: "Ir ahora",
    stop: "Detener",
  },
  search: {
    groupPages: "Páginas",
    groupSections: "Secciones",
    groupLinks: "Enlaces",
    items: {
      home: { label: "Inicio", hint: "Página" },
      download: { label: "Descargar", hint: "Página" },
      julia: { label: "Julia", hint: "Página" },
      community: { label: "Comunidad", hint: "Página" },
      changelogs: { label: "Changelogs", hint: "Página" },
      donate: { label: "Donar y planes", hint: "Página" },
      privacy: { label: "Política de privacidad", hint: "Legal" },
      tos: { label: "Términos del Servicio", hint: "Legal" },
      terms: { label: "Términos y Condiciones", hint: "Legal" },
      refund: { label: "Política de reembolsos", hint: "Legal" },
      secZavz: { label: "ZAVZ · FDP Client Inject", hint: "Sección de inicio" },
      secFeatures: { label: "Características", hint: "Sección de inicio" },
      secWhatIs: { label: "¿Qué es FDP?", hint: "Sección de inicio" },
      secShowcase: { label: "Galería", hint: "Sección de inicio" },
      secStatistics: { label: "Estadísticas", hint: "Sección de inicio" },
      secPricing: { label: "Precios", hint: "Sección de inicio" },
      secReviews: { label: "Reseñas", hint: "Sección de inicio" },
      linkReleases: { label: "Lanzamientos de GitHub", hint: "GitHub" },
      linkSource: { label: "Código fuente", hint: "GitHub" },
      linkBug: { label: "Reportar un error", hint: "GitHub" },
      linkDiscord: { label: "Servidor de Discord", hint: "Externo" },
    },
  },
  notFound: {
    error404: "Error 404",
    title: "Página no encontrada.",
    description:
      "La página que buscas no existe o se ha movido. Vamos a ponerte de nuevo en el buen camino.",
    community: "Comunidad",
  },
  downloadPage: {
    eyebrow: "Descarga · Última beta",
    title: "Descarga FDP Client.",
    subtitle:
      "Descarga la última beta de FDP Client o consigue FDP Client Inject para ZAVZ. Ambos son gratuitos y de código abierto.",
    cardTitle: "FDP Client — Última beta",
    cardSub: "Client de inyección de Forge · Windows, macOS y Linux",
    chipBuild: "Build",
    chipInjector: "Inyector",
    chipMinecraft: "Minecraft 1.8 – 1.20.1",
    chipOnline: "● En línea",
    downloads: "descargas",
    downloadBtn: "Descargar FDP Client",
    githubBtn: "Ver en GitHub",
    sourceBefore: "El código fuente está disponible en",
    sourceLink: "GitHub",
    sourceAfter:
      ". Serás redirigido a las descargas oficiales automáticamente — pulsa ",
    stop: "Detener",
    sourceEnd: " para quedarte aquí.",
    aboutTitle: "¿Qué es FDP Client?",
    aboutBody:
      "FDP Client es un cliente gratuito y de código abierto para Minecraft que nació cuando LiquidBounce dejó de ser compatible con la versión 1.8.9. FDP Client Inject se carga con ZAVZ. Para conocer los nuevos módulos, correcciones y mejoras de rendimiento,",
    aboutChangelog: "mira todo lo que cambió en los changelogs",
    howTitle: "Cómo instalar",
    step1: "Descarga la última build con el botón de arriba.",
    step2: "Abre Minecraft (1.8 – 1.20.1) y ejecuta el inyector de FDP.",
    step3:
      "Elige la instancia del juego e inyecta — FDP Client se carga directamente en la partida.",
    injectTitle: "FDP Client — Inject",
    injectSub: "Se carga con el inyector ZAVZ",
    chipZavz: "ZAVZ",
    chipAvailable: "● Disponible",
    chipSoon: "Próximamente",
    injectBtn: "Descargar último Inject",
    injectSoonBtn: "Inject próximamente",
    injectGuideBtn: "Instalar con ZAVZ",
    injectInstallTitle: "FDP Client Inject con ZAVZ",
    sumLabel: "SHA-256",
    sumLoading: "Cargando checksum…",
    sumError: "Checksum no disponible en este momento.",
    sumErrorLink: "Ver la página oficial",
    sumNone: "Aún no hay checksum publicado para esta build.",
    sumNoneLink: "Ver lanzamientos en GitHub",
    sumPending: "Se publicará con la primera build del Inject.",
    sumCommit: "commit",
    scopeActionsZip: "ZIP de GitHub Actions",
    scopeActionsJar: "JAR de GitHub Actions",
    scopeReleaseJar: "JAR del lanzamiento",
    copy: "Copiar",
    copied: "Copiado",
    copyFailed: "Error al copiar",
    copyAriaForge: "Copiar el SHA-256 de Forge",
    copyAriaInject: "Copiar el SHA-256 de Inject",
  },
  juliaPage: {
    eyebrow: "Mod visual · Minecraft 1.8.9",
    title: "Un nuevo aspecto para tu Minecraft.",
    subtitle:
      "Cielos animados, armas 3D, estelas y un HUD a tu gusto. Solo cambia tu pantalla, así que el servidor no necesita el mod.",
    downloadBtn: "Descargar Julia",
    works: "Para PC · Forge, o Lunar Client en Windows",
    demoLabel:
      "El cielo, el arma en la mano y el menú de Julia cambiando en un mundo de Minecraft 1.8.9",
    playClip: "Reproducir vista previa",
    pauseClip: "Pausar vista previa",
    downloadsTitle: "Elige tu descarga",
    releaseTitle: "Último lanzamiento",
    releaseSub: "El recomendado. Un solo .jar para Forge y Lunar Client.",
    buildTitle: "Última build",
    buildSub:
      "Se crea automáticamente con el código más nuevo, antes de publicarse como lanzamiento.",
    buildBtn: "Descargar última build",
    buildsBtn: "Ver todas las builds",
    chipSame: "Mismo archivo que el lanzamiento",
    copyAriaRelease: "Copiar el SHA-256 del lanzamiento",
    copyAriaBuild: "Copiar el SHA-256 de la última build",
    featuresTitle: "Qué puedes cambiar",
    featuresText:
      "Cada sección es independiente. Activa solo las que te gusten.",
    features: [
      {
        title: "Cielos",
        description:
          "35 cielos animados, del mármol líquido a la lluvia de código, o una imagen tuya.",
      },
      {
        title: "Armas",
        description:
          "36 armas, lisas o en pixel art 3D, con animaciones de inspección y la opción de llevar una en cada mano. También puedes importar las tuyas.",
      },
      {
        title: "Movimiento",
        description:
          "24 estelas detrás de ti y 24 efectos donde caes o saltas.",
      },
      {
        title: "HUD",
        description:
          "Mira, hotbar, marcador, lista de jugadores, chat y nombres, además de una isla dinámica con FPS, ping y hora.",
      },
      {
        title: "Menú",
        description:
          "Elige una tarjeta, ajusta los detalles y mira casi todo en una vista previa en vivo. Guarda presets o envía el tuyo a un amigo como un código. El menú está en inglés.",
      },
    ],
    featuresMore:
      "También hay efectos cuando golpeas o derrotas a alguien, brillo en el objeto, partículas y desenfoque de movimiento, además de viento, nieve o luciérnagas a tu alrededor.",
    installText:
      "El mismo .jar sirve para las dos formas. Usa solo una a la vez.",
    forgeTitle: "Con Forge",
    forgeSteps: [
      "Instala Java 8 y Forge 1.8.9. En el launcher de Minecraft, elige Forge, abre el juego una vez y ciérralo.",
      "Pon el .jar de Julia en la carpeta mods, dentro de %appdata%\\.minecraft. Si vas a actualizar, borra antes el .jar anterior de Julia.",
      "Abre Forge otra vez, entra en un mundo y pulsa Shift derecho (Ctrl derecho si también tienes FDP Client), o escribe /zywl.",
    ],
    zavzTitle: "En Lunar Client, con ZAVZ",
    zavzSteps: [
      "Descarga ZAVZ y ejecuta el instalador. Necesita Windows.",
      "Abre Lunar Client 1.8.9.",
      "En ZAVZ, pulsa JAR, selecciona Julia, elige el .jar de Julia que descargaste y pulsa Save selection.",
      "Pulsa Start y luego Detect, selecciona el juego y pulsa Inject.",
      "Entra en un mundo y pulsa Ctrl derecho, o escribe /zywl, para abrir el menú.",
    ],
    installNote:
      "La primera vez solo está activada la WaterMark. Abre una sección en el menú y usa su interruptor para activarla.",
    javaLink: "Descargar Java 8",
    forgeLink: "Descargar Forge 1.8.9",
    fullGuide: "Guía completa en GitHub, en inglés",
    troubleshooting: [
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
        answer:
          "Usa la carpeta mods o ZAVZ, nunca los dos.",
      },
      {
        question: "Un efecto no aparece",
        answer:
          "Revisa el interruptor en la parte superior de la sección. Con los shaders de OptiFine activados, algunos efectos pueden no aparecer.",
      },
      {
        question: "ZAVZ muestra un error",
        answer:
          "Copia el mensaje exacto y anota las versiones de Lunar Client, ZAVZ y Julia. Envíalo todo al reportar el bug.",
      },
    ],
    officialLink: "Página oficial",
    legal:
      "Julia no es un producto oficial de Minecraft y no tiene relación con Mojang, Microsoft ni Lunar Client.",
  },
  communityPage: {
    badge: "Comunidad",
    heroTitle: "Donde vive la comunidad de FDP.",
    heroSub:
      "Únete a miles de jugadores en Discord, sigue cada lanzamiento y ayuda a dar forma a la mejor solución de cheating para Minecraft.",
    joinDiscord: "Únete al Discord",
    visitSite: "Visita lucas-lima.xyz",
    statMembers: "Miembros de la comunidad",
    statUptime: "Uptime del client",
    statFeedback: "Opiniones positivas",
    statSince: "Activos desde",
    hubTitle: "Todo lo de FDP, en un solo lugar",
    hubSub: "Pasa el rato, mantente al día y apoya el proyecto.",
  },
  changelogsPage: {
    badge: "Changelog",
    heroTitle: "Cada actualización, lanzamiento y nota.",
    heroSubtitle:
      "El changelog completo de FDP Client y los problemas conocidos, lo más nuevo primero. ¿Quieres las builds descargables? Revisa los releases en GitHub.",
    viewOnGithub: "Ver en GitHub",
    changes: "cambios",
    changelogTitle: "Changelog",
    changelogSub: "Cada release de FDP Client, lo más nuevo primero.",
    issuesTitle: "Problemas conocidos y correcciones recientes",
    issuesSubBefore: "Registrados para",
    issuesSubAfter: "— ¿encontraste algo más? Repórtalo en Discord.",
    tags: {
      added: "Añadido",
      fixed: "Corregido",
      changed: "Cambiado",
      removed: "Eliminado",
    },
    stats: {
      latestBuild: "Última build",
      versionsTracked: "Versiones registradas",
      changesLogged: "Cambios registrados",
      trackedIssues: "Problemas registrados",
    },
  },
  donatePage: {
    badge: "Donaciones y planes",
    title: "Las donaciones están desactivadas por ahora.",
    description:
      "Los planes y las donaciones están temporalmente desactivados mientras se reconstruye todo. ¿Quieres apoyar el proyecto o ponerte en contacto? Todo está en lucas-lima.xyz.",
    ctaLabel: "Ir a lucas-lima.xyz",
  },
  legalPrivacy: {
    title: "Política de Privacidad de FDP Client ",
    effective: "Fecha de entrada en vigor: 05/08/2024",
    h1: "1. Introducción",
    p1_0: 'Bienvenido a FDP Client ("la Plataforma", "nosotros" o "nuestro"). Valoramos tu confianza y respetamos tu privacidad. Esta Política de Privacidad describe los tipos de información que recopilamos de los usuarios ("tú" o "tu") de la Plataforma y cómo usamos, compartimos y protegemos esa información. Al usar nuestra Plataforma, aceptas las prácticas descritas en esta Política de Privacidad.',
    h2: "2. Información que Recopilamos",
    p2_0: "1.0. Cookies: Nuestro sitio web utiliza cookies para mejorar la experiencia del usuario y rastrear sus interacciones. Las cookies son pequeños archivos almacenados en tu dispositivo que contienen datos sobre tu comportamiento de navegación. Usamos cookies con fines como recordar las preferencias del usuario, analizar el tráfico del sitio web y mostrar anuncios dirigidos. Puedes controlar el uso de cookies a través de la configuración de tu navegador.",
    p2_1: "1.1. Google AdSense: Nuestro sitio web contiene anuncios publicados por Google AdSense. Google AdSense puede recopilar información sobre tus interacciones con estos anuncios para ofrecer experiencias publicitarias personalizadas. Consulta la Política de Privacidad de Google para obtener más información sobre cómo recopilan y usan los datos.",
    p2_2: "1.2. Google Analytics: Usamos Google Analytics para analizar el tráfico del sitio web y recopilar información sobre el comportamiento de los usuarios. Google Analytics recopila datos como tu dirección IP, tipo de navegador, sistema operativo y páginas visitadas en nuestro sitio web. Esta información nos ayuda a comprender cómo interactúan los usuarios con nuestro sitio web y a mejorar su funcionalidad. La Política de Privacidad de Google rige la recopilación y el uso de datos por parte de Google Analytics.",
    p2_3: "1.3. Monetag: Nuestro sitio web contiene anuncios publicados por Monetag. Monetag puede recopilar información sobre tus interacciones con estos anuncios para ofrecer experiencias publicitarias personalizadas. Consulta la Política de Privacidad de Monetag para obtener más información sobre cómo recopilan y usan los datos.",
    p2_4: "1.4. Cloudflare: Utilizamos los servicios de Cloudflare para mejorar el rendimiento, la seguridad y la fiabilidad del sitio web. Cloudflare puede recopilar datos sobre tus interacciones con nuestro sitio web, como direcciones IP e identificadores de dispositivos, para prestar estos servicios. La Política de Privacidad de Cloudflare rige la recopilación y el uso de datos por parte de los servicios de Cloudflare.",
    p2_5: "1.5. Registros del servidor: Nuestros servidores pueden recopilar automáticamente cierta información cuando accedes a nuestro sitio web o mod, incluyendo, entre otros: tipos y versiones de navegador, sistemas operativos, URLs de referencia (el sitio web desde el que accediste a nuestro sitio), subsitios visitados, fecha y hora de acceso, direcciones de Protocolo de Internet (IP), proveedores de servicios de Internet (ISP) y otros datos e información similares utilizados con fines de seguridad, como detectar y prevenir accesos no autorizados o ataques a nuestros sistemas de tecnología de la información.",
    p2_6: "1.6. Donaciones: Si decides hacer una donación para apoyar nuestro proyecto, podemos recopilar información personal adicional, como tu nombre, dirección, correo electrónico y datos de pago. Usamos esta información para procesar tu donación y comunicarnos contigo sobre tu contribución. Los proveedores de pago también pueden recopilar y procesar tu información de acuerdo con sus propias políticas de privacidad.",
    h3: "3. Cumplimiento del GDPR",
    p3_0: "Nos comprometemos a cumplir con el Reglamento General de Protección de Datos (GDPR) y a respetar tus derechos relativos a tus datos personales. En virtud del GDPR, tienes los siguientes derechos:",
    p3_1: "Derecho de acceso: Tienes derecho a solicitar el acceso a los datos personales que tenemos sobre ti.",
    p3_2: "Derecho de rectificación: Tienes derecho a solicitar que corrijamos cualquier inexactitud en tus datos personales.",
    p3_3: "Derecho de supresión: Tienes derecho a solicitar la eliminación de tus datos personales en determinadas circunstancias.",
    p3_4: "Derecho a restringir el tratamiento: Tienes derecho a solicitar que limitemos el tratamiento de tus datos personales en determinadas circunstancias.",
    p3_5: "Derecho a la portabilidad de los datos: Tienes derecho a solicitar una copia de tus datos personales en un formato estructurado y legible por máquina.",
    p3_6: "Derecho de oposición: Tienes derecho a oponerte al tratamiento de tus datos personales en determinadas circunstancias.",
    p3_7: "Si deseas ejercer alguno de estos derechos o tienes preguntas sobre cómo tratamos tus datos personales, contáctanos en support@liquidbounce.net. Responderemos a tu solicitud dentro de un plazo razonable y de conformidad con las leyes de protección de datos aplicables.",
    h4: "4. Seguridad de la Información",
    p4_0: "Nos tomamos en serio la seguridad de tu información e implementamos medidas técnicas y organizativas adecuadas para protegerla contra el acceso, la divulgación, la alteración o la destrucción no autorizados. Sin embargo, ten en cuenta que ningún método de transmisión por Internet o de almacenamiento electrónico es 100% seguro, y no podemos garantizar la seguridad absoluta de tu información.",
    h5: "5. Cambios en Esta Política de Privacidad",
    p5_0: "Nos reservamos el derecho de actualizar o modificar esta Política de Privacidad en cualquier momento sin previo aviso. Cualquier cambio en esta Política de Privacidad se publicará en esta página y la fecha de entrada en vigor se actualizará en consecuencia. Te animamos a revisar esta Política de Privacidad periódicamente para mantenerte informado sobre cómo recopilamos, usamos y protegemos tu información.",
    contactUs: "Contáctanos",
    p5_1: "Si tienes alguna pregunta o inquietud sobre esta Política de Privacidad o nuestras prácticas de datos, contáctanos en support@liquidbounce.net. Nos comprometemos a atender cualquier consulta o inquietud que puedas tener respecto a tus derechos de privacidad y protección de datos.",
    p5_2: "Al usar el sitio web o el mod de FDP, reconoces que has leído y comprendido esta Política de Privacidad y consientes la recopilación, el uso y la divulgación de tu información tal como se describe en el presente documento.",
    lastUpdated: "Última actualización: 03/16/2024",
  },
  legalTos: {
    title: "Términos de servicio de FDP",
    section1Heading: "1. Términos",
    section1Body:
      "Al acceder a este sitio, aceptas quedar obligado por estos Términos y Condiciones de uso del sitio, por todas las leyes y reglamentos aplicables, y reconoces que eres responsable del cumplimiento de cualquier ley local aplicable. Si no estás de acuerdo con alguno de estos términos, tienes prohibido usar o acceder a este sitio. Los materiales contenidos en este sitio están protegidos por las leyes de derechos de autor y de marcas registradas aplicables.",
    section2Heading: "2. Exención de responsabilidad",
    section2Body:
      'Los materiales del sitio de FDP se proporcionan "tal cual". No ofrecemos garantías, expresas o implícitas, y por la presente negamos y rechazamos todas las demás garantías, incluidas, sin limitación, las garantías o condiciones implícitas de comerciabilidad, idoneidad para un fin determinado, o no infracción de la propiedad intelectual u otra vulneración de derechos. Además, FDP no garantiza ni hace ninguna declaración respecto a la exactitud, los resultados probables o la fiabilidad del uso de los materiales en su sitio de Internet, o de cualquier otro modo relacionado con dichos materiales o con cualquier sitio enlazado a este sitio.',
    section3Heading: "3. Limitaciones",
    section3Body:
      "En ningún caso FDP ni sus proveedores serán responsables de daño alguno (incluidos, sin limitación, daños por pérdida de datos o de beneficios, o por interrupción de la actividad) que se derive del uso o de la imposibilidad de usar los materiales del sitio de Internet de FDP, incluso si FDP o un representante autorizado de FDP ha sido notificado oral o por escrito de la posibilidad de tal daño. Dado que algunas jurisdicciones no permiten limitaciones sobre las garantías implícitas, ni limitaciones de responsabilidad por daños consecuentes o incidentales, es posible que estas limitaciones no se apliquen a tu caso.",
    section4Heading: "4. Revisiones y erratas",
    section4Body:
      "Los materiales mostrados en el sitio de FDP pueden incluir errores técnicos, tipográficos o fotográficos. FDP no garantiza que ninguno de los materiales de su sitio sea exacto, completo o actual. FDP puede realizar cambios en los materiales contenidos en su sitio en cualquier momento y sin previo aviso. Sin embargo, FDP no asume compromiso alguno de actualizar los materiales.",
    section5Heading: "5. Enlaces",
    section5Body:
      "FDP no ha revisado todos los sitios enlazados a su sitio de Internet y no es responsable del contenido de ninguno de dichos sitios enlazados. La inclusión de cualquier enlace no implica el respaldo de FDP al sitio. El uso de cualquier sitio web enlazado de este tipo corre por cuenta y riesgo del usuario.",
    section6Heading: "6. Modificaciones de los Términos de uso del sitio",
    section6Body:
      "Conocemos los términos de CCBlueX y estos pueden revisar estos términos de uso de nuestro sitio en cualquier momento y sin previo aviso. Al usar este sitio, aceptas quedar obligado por la versión vigente en ese momento de estos Términos y Condiciones de uso.",
  },
  legalTerms: {
    title: "Términos y Condiciones de FDP Client",
    effective: "Fecha de entrada en vigor: 05/08/2024",
    s1Heading: "1. Aceptación de Estos Términos",
    s1Body:
      'Estos Términos y Condiciones ("Términos") constituyen un acuerdo vinculante entre tú y FDP Client ("FDP", "nosotros" o "nuestro") y rigen tu acceso y uso del sitio web, el software y los recursos comunitarios relacionados de FDP (en conjunto, el "Servicio"). Al descargar, instalar, acceder o usar el Servicio, confirmas que has leído, entendido y aceptado quedar vinculado por estos Términos. Si no estás de acuerdo, no debes usar el Servicio.',
    s2Heading: "2. Elegibilidad",
    s2Body:
      "Debes tener la edad legal para celebrar un contrato vinculante en tu jurisdicción, o contar con el consentimiento de un padre o tutor legal, para usar el Servicio. Si Minecraft o los términos propios de un servidor de terceros establecen una edad mínima, aceptas cumplirlos también. Eres el único responsable de garantizar que tu uso del Servicio sea legal en el lugar donde vives.",
    s3Heading: "3. Licencia de Uso del Software",
    s3Body:
      "FDP es un client de inyección de Forge gratuito y de código abierto. Sujeto a estos Términos y a la licencia de código abierto aplicable, te otorgamos una licencia personal, mundial, libre de regalías, no exclusiva y revocable para descargar y usar el Servicio con fines personales y no comerciales. No puedes vender, sublicenciar, alquilar ni comercializar de ningún otro modo el Servicio, ni presentarlo como tu propio producto de pago. Cuando el código fuente esté publicado, la licencia que lo acompaña rige su redistribución y modificación.",
    s4Heading: "4. Uso Aceptable y Tus Responsabilidades",
    s4Body:
      "FDP se ofrece para uso educativo y personal. Eres única y enteramente responsable de cómo decidas usarlo, incluso en cualquier servidor de juego de terceros. Muchos servidores y plataformas (como Hypixel, CubeCraft y otros) prohíben los clients de terceros, y usar FDP en ellos puede resultar en advertencias, suspensiones o baneos permanentes de tus cuentas. Aceptas ese riesgo por completo. Aceptas no usar el Servicio para perjudicar a terceros, infringir ninguna ley ni vulnerar los derechos de ningún tercero.",
    s5Heading: "5. Propiedad Intelectual",
    s5Body:
      'El nombre, el logotipo, los diseños y los recursos originales de FDP son propiedad de sus respectivos dueños y están protegidos por las leyes aplicables de derechos de autor y marcas registradas. Salvo por los derechos que se te otorgan expresamente bajo la licencia de código abierto aplicable, nada en estos Términos te transfiere la titularidad de propiedad intelectual alguna. "Minecraft" es una marca registrada de Mojang Studios; FDP no está afiliado, respaldado ni patrocinado por Mojang Studios ni por Microsoft.',
    s6Heading: "6. Servicios y Enlaces de Terceros",
    s6Body:
      "El Servicio puede hacer referencia o enlazar a sitios web, servidores o servicios de terceros que no controlamos (por ejemplo, Discord, GitHub, proveedores de pago o plataformas de video). No somos responsables del contenido, las políticas ni las prácticas de ningún tercero. Tu uso de esos servicios se rige por sus propios términos, y accedes a ellos bajo tu propio riesgo.",
    s7Heading: "7. Donaciones",
    s7Body:
      "Todos los productos de FDP son gratuitos. Las donaciones son completamente voluntarias y se utilizan para apoyar el desarrollo continuo; ciertas donaciones pueden desbloquear ventajas cosméticas como las capes. Las donaciones son gestionadas por proveedores de pago de terceros y están sujetas a nuestra Política de Reembolsos. Hacer una donación no genera ninguna garantía adicional, garantía de nivel de servicio ni derecho de propiedad más allá de lo aquí descrito.",
    s8Heading: "8. Renuncia de Garantías",
    s8Body:
      'El Servicio se ofrece "tal cual" y "según disponibilidad", sin garantías de ningún tipo, ya sean expresas o implícitas, incluidas, entre otras, las garantías implícitas de comerciabilidad, idoneidad para un fin determinado y no infracción. No garantizamos que el Servicio sea ininterrumpido, esté libre de errores, sea seguro, ni que vaya a hacer bypass de ningún anti-cheat en particular ni funcionar en ningún servidor o versión concretos.',
    s9Heading: "9. Limitación de Responsabilidad",
    s9Body:
      "En la máxima medida permitida por la ley, FDP y sus colaboradores no serán responsables de ningún daño indirecto, incidental, especial, consecuente o punitivo, ni de ninguna pérdida de datos, cuentas, beneficios o reputación, que surja de o se relacione con tu uso (o incapacidad de uso) del Servicio —incluidos los baneos de cuentas impuestos por servidores de terceros— incluso si se nos hubiera advertido de la posibilidad de tales daños.",
    s10Heading: "10. Indemnización",
    s10Body:
      "Aceptas indemnizar y eximir de responsabilidad a FDP y a sus colaboradores frente a cualquier reclamación, daño, responsabilidad y gasto (incluidos honorarios legales razonables) que surja de tu uso del Servicio, de tu incumplimiento de estos Términos o de tu vulneración de los derechos de cualquier tercero.",
    s11Heading: "11. Cambios en Estos Términos",
    s11Body:
      "Podemos actualizar o modificar estos Términos en cualquier momento sin previo aviso. Cualquier cambio entra en vigor al publicarse en esta página, y la fecha de entrada en vigor se actualizará en consecuencia. El uso continuado del Servicio después de que se publiquen los cambios constituye la aceptación de los Términos revisados.",
    s12Heading: "12. Legislación Aplicable y Contacto",
    s12Body:
      "Estos Términos se rigen por las leyes aplicables de tu lugar de residencia en la medida exigida por las normas imperativas de protección al consumidor, y por lo demás sin atender a los principios de conflicto de leyes. Si tienes alguna pregunta sobre estos Términos, contáctanos en support@liquidbounce.net o a través de nuestra comunidad en Discord. Al usar el sitio web o el software de FDP, reconoces que has leído y entendido estos Términos y Condiciones y aceptas quedar vinculado por ellos.",
    lastUpdated: "Última actualización: 03/16/2024",
  },
  legalRefund: {
    title: "Política de Reembolsos de FDP Client",
    effective: "Fecha de entrada en vigor: 05/08/2024",
    s1Heading: "1. Descripción general",
    s1a: "FDP Client es completamente gratis de descargar y usar. Nunca cobramos por el software en sí. Los únicos pagos asociados a FDP son",
    s1Strong: "donaciones voluntarias",
    s1b: "realizadas para apoyar el desarrollo continuo, algunas de las cuales desbloquean ventajas cosméticas como capes exclusivos. Esta Política de Reembolsos explica cuándo y cómo se puede reembolsar una donación.",
    s2Heading: "2. Naturaleza de los bienes digitales",
    s2a: "Las donaciones y cualquier ventaja cosmética asociada son bienes digitales que se entregan de forma electrónica y, en la mayoría de los casos, se conceden a tu cuenta o perfil de inmediato. Como estos artículos son intangibles y se ponen a disposición al instante, generalmente se consideran consumidos en el momento de la entrega y, por lo tanto, son",
    s2Strong: "no reembolsables",
    s2b: ", salvo cuando lo exija la ley aplicable o como se indique expresamente a continuación.",
    s3Heading: "3. Requisitos para un reembolso",
    s3: "Puedes solicitar el reembolso de una donación si se cumplen todas las siguientes condiciones: (a) presentas la solicitud dentro de los catorce (14) días posteriores a la transacción; (b) la ventaja o beneficio cosmético asociado aún no ha sido entregado, canjeado ni utilizado; y (c) la solicitud no es consecuencia de una infracción de nuestros Términos y Condiciones. Los reembolsos fuera de estas condiciones se conceden únicamente a nuestra entera discreción.",
    s4Heading: "4. Situaciones no reembolsables",
    s4: "No se emitirán reembolsos cuando: la ventaja ya haya sido entregada o utilizada; la solicitud se realice después del plazo de 14 días; la donación se haya hecho a sabiendas como regalo o como apoyo puro sin ningún entregable asociado; la solicitud sea consecuencia de un baneo de cuenta o sanción impuesta por un servidor de terceros (lo cual está fuera de nuestro control); o cuando conceder un reembolso infringiría los términos de nuestro proveedor de pagos.",
    s5Heading: "5. Cómo solicitar un reembolso",
    s5: "Para solicitar un reembolso, contáctanos en support@liquidbounce.net o abre un ticket en nuestra comunidad de Discord. Incluye el correo electrónico utilizado para la donación, la fecha y el importe aproximados, el método de pago y el ID de transacción u orden si está disponible. Proporcionar información precisa nos ayuda a verificar y procesar tu solicitud con rapidez.",
    s6Heading: "6. Tiempo de procesamiento",
    s6: "Los reembolsos aprobados se procesan al método de pago original. Según tu proveedor de pagos y tu banco, el importe reembolsado puede tardar hasta 5–10 días hábiles en aparecer en tu estado de cuenta. No nos hacemos responsables de los retrasos en el procesamiento causados por el proveedor de pagos o tu institución financiera.",
    s7Heading: "7. Contracargos",
    s7: "Por favor, contáctanos antes de iniciar un contracargo o una disputa de pago. Presentar un contracargo sin comunicarte primero con nosotros puede dar lugar a la revocación de cualquier ventaja concedida y a la suspensión del acceso a los servicios de la comunidad. Estamos comprometidos a resolver las solicitudes de reembolso legítimas de forma justa y rápida.",
    s8Heading: "8. Excepciones y derechos del consumidor",
    s8: "Nada en esta política pretende limitar los derechos legales que puedas tener bajo las leyes de protección al consumidor aplicables. Cuando dichas leyes te otorguen un derecho a reembolso más amplio que esta política, prevalecerán esas leyes.",
    s9Heading: "9. Cambios en esta política",
    s9: "Podemos actualizar esta Política de Reembolsos en cualquier momento sin previo aviso. Los cambios entran en vigor cuando se publican en esta página, y la fecha de entrada en vigor se actualizará en consecuencia. Te recomendamos revisar esta política periódicamente.",
    s10Heading: "10. Contacto",
    s10: "Si tienes alguna pregunta sobre esta Política de Reembolsos, contáctanos en support@liquidbounce.net o a través de nuestra comunidad de Discord. Al realizar una donación, reconoces que has leído y comprendido esta Política de Reembolsos.",
    lastUpdated: "Última actualización: 03/16/2024",
  },
};
