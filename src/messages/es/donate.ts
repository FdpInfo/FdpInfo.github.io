import type { Messages } from "@/messages";

const donate: Messages["donate"] = {
  title: "Donaciones en pausa",
  lead: "FDP Client es gratis y aquí no hay nada que comprar. Si quieres dar algo a cambio, hay formas mejores.",
  ways: [
    {
      title: "Dale una estrella",
      text: "Es un solo clic y ayuda a que otros jugadores encuentren el proyecto.",
      button: "Abrir GitHub",
    },
    {
      title: "Reporta un bug",
      text: "Un reporte claro vale más que el dinero. Cuenta qué pasó y en qué build.",
      button: "Reportar un bug",
    },
    {
      title: "Traduce o programa",
      text: "El cliente es de código abierto. Elige algo que te moleste y envía un pull request.",
      button: "Cómo contribuir",
    },
  ],
  contact: "¿Necesitas hablar con el dueño?",
  contactLink: "Todo está en lucas-lima.xyz",
};

export default donate;
