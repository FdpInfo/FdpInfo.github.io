import type { Messages } from "@/messages";

const download: Messages["download"] = {
  title: "Download",
  lead: "Duas builds do mesmo cliente, feitas pelo GitHub Actions direto do código-fonte. Escolha a que combina com o seu jeito de jogar.",
  forge: {
    title: "Forge",
    text: "Para Minecraft Forge 1.8.9 no Windows, macOS e Linux.",
    button: "Baixar para Forge",
    copy: "Copiar o SHA-256 da build Forge",
  },
  inject: {
    title: "Inject",
    text: "Para Lunar Client 1.8.9 ou Forge 1.8.9 com o jogo já aberto. Só no Windows, e precisa do ZAVZ.",
    button: "Baixar para ZAVZ",
    soon: "Em breve",
    zavz: "Baixar ZAVZ",
    copy: "Copiar o SHA-256 da build Inject",
  },
  steps: "Como instalar",
  release: "Ver todas as releases no GitHub",
  downloads: "{count} downloads no GitHub até agora.",
  install: {
    title: "Como instalar",
    forge: "Com Forge",
    forgeSteps: [
      "Instale o Java 8 e o Forge 1.8.9. No launcher do Minecraft, escolha o Forge, abra o jogo uma vez e feche.",
      "Extraia o ZIP que você baixou e coloque o .jar do FDP Client na pasta mods, dentro de %appdata%\\.minecraft.",
      "Vai atualizar? Apague antes o .jar anterior do FDP Client.",
      "Abra o Forge de novo e aperte Shift direito para ver o menu.",
    ],
    inject: "Com ZAVZ, no Lunar Client ou no Forge",
    injectSteps: [
      "Instale o ZAVZ. Ele precisa do Windows.",
      "Abra o Lunar Client 1.8.9 ou o Forge 1.8.9 e espere chegar ao menu principal.",
      "No ZAVZ, clique em JAR, escolha o .jar do FDP Client Inject e clique em Save selection.",
      "Clique em Start e depois em Detect, selecione o jogo e clique em Inject.",
      "Aperte Ctrl direito para ver o menu.",
    ],
    java: "Baixar Java 8",
    forgeLink: "Baixar Forge 1.8.9",
    zavz: "Baixar ZAVZ",
    guide: "Guia completo do Lunar Client, em inglês",
  },
  check: {
    title: "Confira o arquivo",
    text: "Toda build daqui mostra o SHA-256. Rode um destes comandos no arquivo que você baixou: o resultado tem que ser igual.",
    windows: "Windows",
    unix: "macOS e Linux",
    copy: "Copiar o comando",
  },
  about: {
    title: "O que é o FDP Client?",
    text: "O FDP Client é um hacked client grátis e de código aberto para Minecraft 1.8.9. Ele nasceu do LiquidBounce, quando aquele projeto abandonou a 1.8.9, e virou um cliente próprio, com {modules} módulos, {themes} temas e um menu que dá para arrastar pela tela. O código-fonte completo está no GitHub, com a licença GPL-3.0.",
    ban: "A maioria dos servidores de Minecraft proíbe hacked clients e pode banir a sua conta. Use onde for permitido, ou em uma conta que você possa perder.",
    changes: "Ver as novidades",
    source: "Ver o código-fonte",
  },
  toast: {
    title: "Abrindo a página oficial",
    text: "lucas-lima.xyz, em {seconds} s",
    stoppedTitle: "Você ficou por aqui",
    stoppedText: "Os botões de download continuam funcionando.",
    stop: "Ficar aqui",
    go: "Ir agora",
  },
};

export default download;
