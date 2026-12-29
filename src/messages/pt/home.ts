import type { Messages } from "@/messages";

const home: Messages["home"] = {
  hero: {
    lead: "O hacked client grátis e de código aberto para Minecraft 1.8.9.",
    download: "Baixar",
    gui: "Este menu funciona. Ligue um módulo e veja a página mudar.",
  },
  servers: "Servidores de Minecraft",
  stats: {
    title: "FDP Client em números",
    downloads: "Downloads",
    stars: "Estrelas",
    commits: "Commits",
    contributors: "Colaboradores",
  },
  numbers:
    "{downloads}\u00a0downloads, {stars}\u00a0estrelas e {commits}\u00a0commits de {people}\u00a0pessoas. Tudo em código aberto.",
  install: {
    title: "Dois caminhos",
    lead: "Mesmo cliente, mesmos módulos. Escolha o que combina com o seu jeito de jogar.",
    forge: {
      title: "Forge",
      text: "Um .jar na pasta mods.",
      steps: [
        "Instale o Java 8 e o Forge 1.8.9, abra o jogo uma vez e feche.",
        "Coloque o .jar na pasta mods, dentro de %appdata%\\.minecraft. Se veio um .zip, extraia antes.",
        "Abra o Forge de novo e aperte Shift direito.",
      ],
      button: "Baixar build Forge",
    },
    inject: {
      title: "Inject",
      text: "Carrega no Lunar Client com o jogo aberto. Só no Windows.",
      steps: [
        "Abra o Lunar Client 1.8.9 e espere chegar ao menu principal.",
        "No ZAVZ, clique em JAR, escolha o .jar do FDP Client Inject e clique em Save selection.",
        "Clique em Inject e depois em Inject into running Lunar, selecione o jogo, clique em Inject e aperte Ctrl direito.",
      ],
      button: "Baixar build Inject",
      zavz: "Baixar ZAVZ",
    },
    guide: "Guia completo",
  },
  themes: {
    title: "{count} temas",
    lead: "Todos os pares de cores desta roleta vêm do FDP Client. O site passa por alguns sozinho, até você escolher o seu.",
    label: "Temas do FDP Client",
    current: "Você está usando",
    random: "Girar a roleta",
  },
  modules: {
    title: "{count} módulos",
    lead: "Passe o mouse sobre um nome para ver o que ele faz. Os destacados também funcionam aqui mesmo: é só clicar.",
    leadTouch: "Toque em um nome para ver o que ele faz. Os destacados também funcionam aqui mesmo.",
    all: "Ver a lista completa",
  },
  capes: {
    title: "{count} capas",
    lead: "Todas vêm no Cape Manager. Arraste o jogador para girar.",
    label: "Escolha uma capa",
    turn: "Girar o jogador com a capa {name}",
    own: {
      title: "Experimente na sua skin",
      name: "Seu nick no Minecraft",
      wear: "Vestir",
      loading: "Procurando {name}…",
      missing: "Nenhuma skin encontrada para {name}. Confira o nick e tente de novo.",
      worn: "Usando a skin de {name}.",
      reset: "Voltar à primeira skin",
      note: "A skin vem do mc-heads.net.",
    },
  },
  video: {
    title: "Um minuto de SkyWars",
    lead: "Gravado no jogo, com o FDP Client.",
    play: "Reproduzir o vídeo",
    label: "Gameplay de SkyWars gravada com o FDP Client",
    failed: "O vídeo não carregou. Tente de novo.",
    controls: "Controles do vídeo",
    pause: "Pausar",
    resume: "Reproduzir",
    mute: "Tirar o som",
    sound: "Ligar o som",
    volume: "Volume",
    full: "Tela cheia",
    small: "Sair da tela cheia",
    position: "Posição no vídeo",
    time: "{at} de {length}",
  },
  changes: {
    title: "Novidades da {version}",
    lead: "{count} mudanças até agora e {total} desde a B4.",
    count: "{count} mudanças",
    all: "Ler o changelog",
    get: "Baixar esta build",
  },
  julia: {
    title: "Só veio pelo visual?",
    lead: "O Julia é um mod visual para o mesmo Minecraft 1.8.9: céus animados, armas 3D, rastros e um HUD do seu jeito.",
    button: "Conhecer o Julia",
    label: "Julia mudando o céu e a arma no Minecraft 1.8.9",
  },
  zavz: {
    title: "O jogo já está aberto?",
    lead: "O ZAVZ carrega o FDP Client ou o Julia em um Minecraft 1.8.9 que já está rodando. Grátis, de código aberto e só para Windows.",
    button: "Conhecer o ZAVZ",
    label: "ZAVZ carregando o FDP Client Inject no Lunar Client",
  },
  questions: {
    title: "Dúvidas",
    items: [
      {
        question: "O que é o FDP Client?",
        answer:
          "Um hacked client grátis e de código aberto para Minecraft 1.8.9. Ele nasceu do LiquidBounce, quando esse projeto abandonou a 1.8.9, e hoje segue por conta própria, com a licença GPL-3.0.",
      },
      {
        question: "Em quais versões ele funciona?",
        answer:
          "Minecraft 1.8.9. Use a [build Forge](/download/#forge) com o Forge 1.8.9, ou a [build Inject](/download/#inject) com o [ZAVZ](/zavz/) no Lunar Client 1.8.9.",
      },
      {
        question: "É grátis mesmo?",
        answer:
          "Sim. Não existe versão paga, e o código-fonte completo está [no GitHub](fdp).",
      },
      {
        question: "Posso tomar ban por usar?",
        answer:
          "Sim. A maioria dos servidores de Minecraft proíbe hacked clients e pode banir a sua conta. Use onde for permitido, ou em uma conta que você possa perder.",
      },
      {
        question: "Meu antivírus reclama do ZAVZ. É normal?",
        answer:
          "Injetores costumam ser marcados como vírus porque malwares usam técnicas parecidas. O código-fonte do ZAVZ e do FDP Client é público, e toda build daqui vem com o SHA-256 para você [conferir o arquivo que baixou](/download/#check).",
      },
      {
        question: "Como abro o menu no jogo?",
        answer:
          "Shift direito no Forge, Ctrl direito na build Inject. Dá para trocar a tecla dentro do cliente.",
      },
      {
        question: "Quais idiomas o cliente tem?",
        answer:
          "A interface tem inglês, português do Brasil e de Portugal, russo, búlgaro e chinês simplificado e tradicional.",
      },
    ],
    more: "Tem mais perguntas? Pergunte no",
  },
};

export default home;
