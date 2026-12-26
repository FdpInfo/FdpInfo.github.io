import type { Messages } from "@/messages";

const community: Messages["community"] = {
  title: "Comunidad",
  lead: "Pide ayuda, comparte una config, reporta un bug o envía código. Aquí es donde se hace FDP Client.",
  discord: {
    title: "Discord",
    text: "Ayuda con la instalación, configs, novedades de cada build y gente con quien jugar.",
    button: "Únete al Discord",
  },
  github: {
    title: "GitHub",
    text: "Todo el código fuente, cada lanzamiento y la lista de problemas abiertos.",
    button: "Abrir el repositorio",
    stars: "estrellas",
    forks: "forks",
    commits: "commits",
    downloads: "descargas",
  },
  bug: {
    title: "¿Encontraste un bug?",
    text: "Di qué build usas, en qué servidor estabas y qué esperabas que pasara. Las capturas de pantalla ayudan.",
    button: "Repórtalo en GitHub",
    issues: "Ver los bugs conocidos y corregidos",
  },
  team: {
    title: "Quiénes lo hacen",
    text: "{count} personas han escrito código para FDP Client. Este es el equipo que lo mantiene.",
    owner: "Dueño",
    developer: "Desarrollador",
    all: "Todos los que han contribuido",
  },
  players: {
    title: "Qué dicen los jugadores",
    quotes: [
      "fdp is honestly one of if not the best client out right now, it has amazing bypasses, frequent updates and great visuals. if you have not used the client yet you are making a big mistake.",
      "Best bypasses, this is definitely the BEST client open source, also the visuals are AMAZING, it even has an extremely fast speed (WITH A LONGJUMP).",
      "my favorite client, very frequent updates and great support team. very friendly community and overall great bypasses and blatant cheating",
    ],
  },
  support: {
    title: "¿Quieres ayudar?",
    text: "FDP Client es gratis. El código, las traducciones y los reportes de bugs son la mejor forma de dar algo a cambio.",
    code: "Cómo contribuir",
    donate: "Sobre las donaciones",
  },
};

export default community;
