import type { Messages } from "@/messages";

const julia: Messages["julia"] = {
  title: "Um visual novo para o seu Minecraft.",
  lead:
    "Céus animados, armas 3D, rastros e um HUD do seu jeito. Só a sua tela muda, então o servidor não precisa do mod.",
  download: "Baixar Julia",
  works: "Para PC · Forge, ou Lunar Client no Windows",
  demo:
    "O céu, a arma na mão e o menu do Julia mudando em um mundo do Minecraft 1.8.9",
  downloads: "Escolha o seu download",
  release: {
    title: "Release mais recente",
    text: "A recomendada. Um único .jar para Forge e Lunar Client.",
    copy: "Copiar o SHA-256 da release",
    github: "Ver no GitHub",
  },
  build: {
    title: "Build mais recente",
    text:
      "Feita automaticamente com o código mais novo, antes de virar release.",
    button: "Baixar build mais recente",
    all: "Ver todas as builds",
    same: "Mesmo arquivo da release",
    copy: "Copiar o SHA-256 da build mais recente",
  },
  changeTitle: "O que dá para mudar",
  changeText: "Cada seção é independente. Ligue só o que gostar.",
  features: [
    {
      title: "Céus",
      text:
        "35 céus animados, do mármore líquido à chuva de código, ou uma imagem sua.",
    },
    {
      title: "Armas",
      text:
        "36 armas, lisas ou em pixel art 3D, com animações de inspeção e a opção de usar uma em cada mão. Também dá para importar as suas.",
    },
    {
      title: "Cosméticos",
      text:
        "31 asas, 15 óculos, 14 auréolas e 13 capas que só você vê. Novidade: já está na build mais recente e chega no próximo release.",
    },
    {
      title: "Movimento",
      text: "24 rastros atrás de você e 24 efeitos onde você cai ou pula.",
    },
    {
      title: "Flechas e pérolas",
      text:
        "20 dos rastros também seguem o que você atira: flechas, pérolas, bolas de neve, ovos, poções e o anzol. Novidade: já está na build mais recente.",
    },
    {
      title: "Contorno do bloco",
      text:
        "24 visuais para o bloco que você mira, do neon ao mel escorrendo, que também mostram quanto falta para quebrar. Novidade: já está na build mais recente.",
    },
    {
      title: "Música",
      text:
        "A ilha mostra o que toca no Spotify, com a capa e barras que seguem o som. Sem login: ela lê os controles de mídia do Windows. Novidade: já está na build mais recente.",
    },
    {
      title: "HUD",
      text:
        "Mira, hotbar, placar, lista de jogadores, chat e nomes, mais uma ilha dinâmica com FPS, ping e hora.",
    },
    {
      title: "Menu",
      text:
        "Escolha um card, ajuste os detalhes e veja quase tudo em uma prévia ao vivo. Salve presets ou mande o seu para um amigo como um código. O menu é em inglês.",
    },
  ],
  changeMore:
    "Também há efeitos quando você acerta ou derrota alguém, brilho no item, partículas, motion blur e vento, neve ou vaga-lumes à sua volta.",
  install: {
    title: "Como instalar",
    text: "O mesmo .jar serve para os dois jeitos. Use só um de cada vez.",
    forge: "Com Forge",
    forgeSteps: [
      "Instale o Java 8 e o Forge 1.8.9. No launcher do Minecraft, escolha o Forge, abra o jogo uma vez e feche.",
      "Coloque o .jar do Julia na pasta mods, dentro de %appdata%\\.minecraft. Vai atualizar? Apague antes o .jar anterior do Julia.",
      "Abra o Forge de novo, entre em um mundo e aperte Shift direito (Ctrl direito se o FDP Client também estiver instalado), ou digite /zywl.",
    ],
    zavz: "No Lunar Client, com ZAVZ",
    zavzSteps: [
      "Baixe o ZAVZ e execute o instalador. Ele precisa do Windows.",
      "Abra o Lunar Client 1.8.9.",
      "No ZAVZ, clique em JAR, selecione Julia, escolha o .jar do Julia que você baixou e clique em Save selection.",
      "Clique em Start e depois em Detect, selecione o jogo e clique em Inject.",
      "Entre em um mundo e aperte Ctrl direito, ou digite /zywl, para abrir o menu.",
    ],
    note:
      "Na primeira vez, só a WaterMark vem ligada. Abra uma seção no menu e use a chave dela para ligar.",
    java: "Baixar Java 8",
    forgeLink: "Baixar Forge 1.8.9",
    zavzLink: "Baixar ZAVZ",
    guide: "Guia completo no GitHub, em inglês",
  },
  help: {
    title: "Se algo der errado",
    items: [
      {
        question: "O menu não abre",
        answer:
          "Entre em um mundo primeiro. A tecla é Shift direito no Forge, e Ctrl direito no Lunar Client ou com o FDP Client instalado. Você sempre pode digitar /zywl, e trocar a tecla em Opções > Controles.",
      },
      {
        question: "Nada mudou depois de atualizar",
        answer:
          "Feche o jogo antes de trocar o .jar, porque o jogo aberto continua com o antigo. No Lunar Client, abra também JAR no ZAVZ, escolha o arquivo novo e clique em Save selection.",
      },
      {
        question: "O Julia carregou duas vezes",
        answer: "Use a pasta mods ou o ZAVZ, nunca os dois.",
      },
      {
        question: "Um efeito não aparece",
        answer:
          "Confira a chave no topo da seção. Com shaders do OptiFine ligados, alguns efeitos não funcionam.",
      },
      {
        question: "O ZAVZ mostra um erro",
        answer:
          "Copie a mensagem exata e anote as versões do Lunar Client, do ZAVZ e do Julia. Envie tudo em um [bug do ZAVZ](zavzBug).",
      },
    ],
    bug: "Reportar um bug",
    community: "Perguntar no Discord",
    source: "Código-fonte",
    official: "Página oficial",
  },
};

export default julia;
