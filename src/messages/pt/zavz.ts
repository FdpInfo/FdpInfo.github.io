import type { Messages } from "@/messages";

const zavz: Messages["zavz"] = {
  title: "Carregue um mod com o jogo aberto.",
  lead:
    "O ZAVZ coloca o FDP Client ou o Julia em um Minecraft 1.8.9 que já está rodando. Sem pasta mods e sem perfil extra no launcher.",
  download: "Baixar ZAVZ",
  works: "Grátis e de código aberto · Só para Windows",
  video: "ZAVZ encontrando o Lunar Client, carregando o FDP Client Inject e terminando",
  featuresTitle: "Do .jar para o jogo",
  features: [
    {
      title: "Escolha o que carregar",
      text:
        "Selecione o .jar do FDP Client Inject ou do Julia. O ZAVZ confere qual é e guarda a escolha para a próxima vez.",
    },
    {
      title: "Ele acha o jogo",
      text:
        "A detecção automática procura Lunar Client, Badlion Client, CheatBreaker, CMCLIENT, Forge e o Minecraft 1.8.9 oficial. Os que estiverem abertos aparecem em uma lista para você escolher.",
    },
    {
      title: "Ou espera por ele",
      text:
        "Ligue o vigia, abra o Lunar Client quando quiser e o FDP Client é carregado assim que o jogo começar.",
    },
    {
      title: "Ajuste uma vez só",
      text:
        "Escolha o processo e o método de injeção do Julia, esconda o seu nick na live e deixe o app fechar sozinho no final.",
    },
  ],
  downloads: "Escolha o seu download",
  installer: {
    title: "Instalador",
    text: "Recomendado. Instala o ZAVZ como qualquer programa do Windows.",
    button: "Baixar instalador",
    copy: "Copiar o SHA-256 do instalador",
  },
  portable: {
    title: "Portátil",
    text: "Um único .exe que abre sem instalar nada.",
    button: "Baixar versão portátil",
    copy: "Copiar o SHA-256 da versão portátil",
  },
  beta: {
    title: "Beta mais recente",
    text: "Feito automaticamente com o código mais novo: sai antes da próxima versão e pode ter bugs. O .zip traz o instalador e o .exe portátil.",
    button: "Baixar beta mais recente",
    changes: "O que mudou desde a {version}",
    copy: "Copiar o SHA-256 do beta",
  },
  install: {
    title: "Como usar",
    fdp: "Com o FDP Client",
    fdpSteps: [
      "Baixe a build Inject do FDP Client.",
      "Abra o Lunar Client 1.8.9 e espere chegar ao menu principal.",
      "No ZAVZ, clique em JAR, escolha o .jar do FDP Client Inject e clique em Save selection.",
      "Clique em Inject e depois em Inject into running Lunar, selecione o jogo e clique em Inject.",
      "Aperte Ctrl direito para ver o menu.",
    ],
    julia: "Com o Julia",
    juliaSteps: [
      "Baixe o .jar do Julia.",
      "Abra o Lunar Client 1.8.9.",
      "No ZAVZ, clique em JAR, selecione Julia, escolha o .jar dele e clique em Save selection.",
      "Clique em Start e depois em Detect, selecione o jogo e clique em Inject.",
      "Entre em um mundo e aperte Ctrl direito, ou digite /zywl, para abrir o menu.",
    ],
    getFdp: "Baixar FDP Client",
    getJulia: "Baixar Julia",
  },
  demo: {
    lead: "Esta janela funciona como o app de verdade. Clique por ela toda: aqui nada é baixado, instalado nem injetado.",
    label: "Janela do ZAVZ para clicar",
    restart: "Recomeçar",
    progress: "Passo {step} de {total}",
    key: "Ctrl direito",
    menu: "O menu do Julia aberto no jogo",
    open: "Abrir",
    name: "Nome",
    size: "Tamanho",
    cancel: "Cancelar",
    jar: "Clique em JAR para escolher o que o ZAVZ carrega.",
    first: "Primeiro escolha um .jar: clique em JAR.",
    folder: "Clique na pasta aberta do {name}.",
    file: "Escolha o .jar que você baixou: {file}.",
    forge: "Esse vai na pasta mods do Forge. Clique na pasta de novo e escolha o .jar com “inject” no nome.",
    save: "O ZAVZ reconheceu o arquivo. Clique em Save selection.",
    launch: "O Lunar Client está aberto. Clique em {button}.",
    mode: "Clique em {button}.",
    scan: "O ZAVZ está procurando o jogo.",
    list: "O ZAVZ achou o jogo. Clique em Inject.",
    waitFdp: "No app de verdade, isto pode levar até cinco minutos.",
    waitJulia: "No app de verdade, isto pode levar até 30 segundos.",
    done: "Pronto. Clique em Close e volte para o jogo.",
  },
  help: {
    title: "Algo deu errado?",
    items: [
      {
        question: "Meu antivírus bloqueia o ZAVZ",
        answer:
          "Injetores costumam ser marcados porque programas maliciosos usam técnicas parecidas. O [código-fonte](zavz) é público e o SHA-256 de cada arquivo está nesta página, então dá para [conferir se o seu é o original](/zavz/#check).",
      },
      {
        question: "O jogo não aparece na lista",
        answer:
          "Abra o Minecraft 1.8.9 de verdade, não só o launcher, espere chegar ao menu principal e atualize a lista. Nesta versão, o FDP Client Inject só carrega no Lunar Client.",
      },
      {
        question: "Quero trocar para o outro mod",
        answer:
          "Feche o Minecraft e abra de novo antes de carregar outro projeto. O ZAVZ não carrega duas vezes no mesmo jogo.",
      },
      {
        question: "Uso macOS ou Linux",
        answer:
          "O ZAVZ precisa do Windows. Em outros sistemas, use a [build Forge do FDP Client](/download/#forge) ou [coloque o .jar do Julia](/julia/#install) na pasta mods.",
      },
      {
        question: "Posso ser banido?",
        answer:
          "Depende do que você carrega. A maioria dos servidores públicos proíbe hacked clients como o FDP Client e pode banir a sua conta.",
      },
    ],
    bug: "Reportar um bug",
    community: "Perguntar no Discord",
    source: "Código-fonte",
    official: "Página oficial",
  },
  legal:
    "O ZAVZ não é um produto oficial do Minecraft e não tem ligação com a Mojang, a Microsoft ou os clients que ele detecta.",
};

export default zavz;
