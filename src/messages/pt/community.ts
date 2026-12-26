import type { Messages } from "@/messages";

const community: Messages["community"] = {
  title: "Comunidade",
  lead: "Peça ajuda, compartilhe uma config, reporte um bug ou mande código. É aqui que o FDP Client é feito.",
  discord: {
    title: "Discord",
    text: "Ajuda com a instalação, configs, novidades de cada build e gente para jogar junto.",
    button: "Entrar no Discord",
  },
  github: {
    title: "GitHub",
    text: "O código-fonte completo, todas as releases e a lista de problemas em aberto.",
    button: "Abrir o repositório",
    stars: "estrelas",
    forks: "forks",
    commits: "commits",
    downloads: "downloads",
  },
  team: {
    title: "Quem faz",
    text: "{count} pessoas já escreveram código para o FDP Client. A equipe abaixo cuida dele.",
    owner: "Dono",
    developer: "Desenvolvedor",
    all: "Todo mundo que contribuiu",
  },
  players: {
    title: "O que os jogadores dizem",
    quotes: [
      "fdp is honestly one of if not the best client out right now, it has amazing bypasses, frequent updates and great visuals. if you have not used the client yet you are making a big mistake.",
      "Best bypasses, this is definitely the BEST client open source, also the visuals are AMAZING, it even has an extremely fast speed (WITH A LONGJUMP).",
      "my favorite client, very frequent updates and great support team. very friendly community and overall great bypasses and blatant cheating",
    ],
  },
};

export default community;
