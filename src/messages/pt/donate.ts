import type { Messages } from "@/messages";

const donate: Messages["donate"] = {
  title: "Sem doações por enquanto",
  lead: "O FDP Client é grátis e não há nada para comprar aqui. Se você quiser retribuir, há jeitos melhores.",
  ways: [
    {
      title: "Dê uma estrela",
      text: "É só um clique, e ajuda outros jogadores a encontrar o projeto.",
      button: "Abrir o GitHub",
    },
    {
      title: "Reporte um bug",
      text: "Um relato claro vale mais que dinheiro. Diga o que aconteceu e em qual build.",
      button: "Reportar um bug",
    },
    {
      title: "Traduza ou programe",
      text: "O cliente é de código aberto. Escolha algo que incomoda você e mande um pull request.",
      button: "Como contribuir",
    },
  ],
  contact: "Precisa falar com o dono?",
  contactLink: "Está tudo em lucas-lima.xyz",
};

export default donate;
