import type { Messages } from "@/messages";

const check: Messages["check"] = {
  title: "Confira o arquivo",
  lead: "Solte aqui qualquer arquivo do FDP Client, do Julia ou do ZAVZ e veja qual versão é. Quem lê o arquivo é o seu computador, e nada é enviado.",
  slot: "Escolher um arquivo para conferir",
  idle: {
    name: "Slot vazio",
    text: "Arraste um arquivo para qualquer lugar desta página ou clique no slot para escolher.",
    touch: "Toque no slot para escolher um arquivo.",
  },
  reading: {
    name: "Lendo {name}",
    text: "Calculando o SHA-256.",
  },
  release: {
    name: "{product} {version}",
    text: "Publicado no GitHub em {date}. É o mesmo arquivo, byte por byte.",
  },
  build: {
    name: "{product}, build mais nova",
    text: "Feita pelo GitHub Actions em {date}. É o mesmo arquivo, byte por byte.",
  },
  unknown: {
    name: "Arquivo desconhecido",
    text: "Não bate com nenhum dos {count} arquivos publicados até hoje. Apague e baixe de novo por este site.",
  },
  zip: "Se este .jar saiu de um .zip, solte o .zip.",
  offline: {
    name: "Não deu para terminar de conferir",
    text: "Parte da lista de versões não carregou. Este é o SHA-256 de {name}: tente de novo daqui a pouco ou compare você mesmo.",
  },
  big: {
    name: "Grande demais",
    text: "Nenhum arquivo nosso passa de {size}.",
  },
  broken: {
    name: "Não deu para ler {name}",
    text: "Solte um arquivo por vez, e não uma pasta.",
  },
  open: "Ver no GitHub",
};

export default check;
