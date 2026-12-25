import type { Dict } from "./en";
import type { DeepPartial } from "../types";

// Portuguese (Brazil). Anything omitted falls back to English.
export const pt: DeepPartial<Dict> = {
  nav: {
    donateNow: "Doe Agora!",
    backHome: "Voltar ao início",
    search: "Buscar",
    searchAria: "Buscar no site (abra com Ctrl ou Command + K)",
    language: "Idioma",
  },
  search: {
    groupPages: "Páginas",
    groupSections: "Seções",
    groupLinks: "Links",
    items: {
      home: { label: "Início", hint: "Página" },
      download: { label: "Download", hint: "Página" },
      julia: { label: "Julia", hint: "Página" },
      community: { label: "Comunidade", hint: "Página" },
      changelogs: { label: "Changelogs", hint: "Página" },
      donate: { label: "Doação e planos", hint: "Página" },
      privacy: { label: "Política de privacidade", hint: "Jurídico" },
      tos: { label: "Termos de serviço", hint: "Jurídico" },
      terms: { label: "Termos e condições", hint: "Jurídico" },
      refund: { label: "Política de reembolso", hint: "Jurídico" },
      secZavz: { label: "ZAVZ · FDP Client Inject", hint: "Seção da home" },
      secFeatures: { label: "Recursos", hint: "Seção da home" },
      secWhatIs: { label: "O que é o FDP?", hint: "Seção da home" },
      secShowcase: { label: "Showcase", hint: "Seção da home" },
      secStatistics: { label: "Estatísticas", hint: "Seção da home" },
      secPricing: { label: "Preços", hint: "Seção da home" },
      secReviews: { label: "Avaliações", hint: "Seção da home" },
      linkReleases: { label: "Releases do GitHub", hint: "GitHub" },
      linkSource: { label: "Código-fonte", hint: "GitHub" },
      linkBug: { label: "Reportar um bug", hint: "GitHub" },
      linkDiscord: { label: "Servidor do Discord", hint: "Externo" },
    },
  },
  homeInject: {
    newLabel: "Novo",
    tryNow: "Testar agora",
    announcementHint: "Guia e downloads",
    tagline: "O executor de código aberto dos projetos Inject.",
    description: "Escolha seu projeto, carregue a build e entre no jogo.",
    buildGuide: "Guia da build atual",
    downloadZavz: "Baixar ZAVZ",
    downloadInject: "Baixar FDP Client Inject",
    sourceCode: "ZAVZ no GitHub",
    compatibilityTitle: "Clientes compatíveis com o ZAVZ",
    instructions: "Instruções",
    stepsTitle: "Como usar o FDP Client Inject",
    requirements:
      "O ZAVZ roda no Windows. Confira no guia da build atual qual cliente e versão do Minecraft são compatíveis com o FDP Client Inject.",
    steps: [
      {
        title: "Baixe os arquivos",
        description:
          "Execute o instalador do ZAVZ. Baixe o FDP Client Inject e salve o .jar em uma pasta fácil de encontrar. Se o download vier em ZIP, extraia o .jar primeiro.",
      },
      {
        title: "Abra o jogo e selecione o JAR",
        description:
          "Abra o jogo indicado no guia da build e espere chegar ao menu principal. No ZAVZ, abra JAR, escolha FDP Client Inject, selecione o arquivo baixado e clique em Save selection.",
      },
      {
        title: "Carregue o FDP Client",
        description:
          "Abra Inject e escolha a opção indicada no guia da build. Se a sua versão mostrar Start, clique em Start e depois em Detect. Selecione o jogo aberto e confirme em Inject.",
      },
      {
        title: "Confirme que carregou",
        description:
          "Espere o ZAVZ confirmar que o FDP Client foi carregado. No Minecraft, pressione o Ctrl direito para abrir a ClickGUI. Se você mudou o atalho, use a tecla que salvou.",
      },
    ],
    troubleshootingTitle: "Se algo der errado",
    troubleshooting: [
      {
        question: "O jogo não aparece na lista",
        answer:
          "Confira se o Minecraft está aberto e se já chegou ao menu principal. Verifique o cliente e a versão no guia da build atual e atualize a lista de jogos no ZAVZ.",
      },
      {
        question: "Mudei o JAR de pasta ou baixei outra build",
        answer:
          "Selecione novamente o .jar atual no ZAVZ e salve a seleção. Se o FDP Client já estiver carregado, reinicie o Minecraft antes de carregar outra build.",
      },
      {
        question: "O download mostra Em breve",
        answer:
          "A página de downloads indica quando uma build está disponível. Consulte a página novamente após o próximo lançamento do Inject.",
      },
      {
        question: "O ZAVZ continua mostrando um erro",
        answer:
          "Copie a mensagem exata do erro e anote as versões do Minecraft, do ZAVZ e do FDP Client Inject. Inclua essas informações ao pedir ajuda na comunidade.",
      },
    ],
    supportLink: "Pedir ajuda na comunidade do FDP",
  },
  hero: {
    scrollDown: "Rolar para baixo",
    badge: "Baixe a Última Beta Agora",
    title: "FDP Client. A melhor solução de cheating para Minecraft.",
    subtitle: "CLIENTE DE INJEÇÃO PARA MINECRAFT GRATUITO E DE CÓDIGO ABERTO.",
    download: "Baixar agora!",
    sourceCode: "Código-fonte",
  },
  whatIsFdp: {
    heading: "O que é o FDP?",
    intro:
      "O FDP é um cliente para Minecraft gratuito e de código aberto. Você pode carregar o FDP Client Inject pelo ZAVZ. O projeto nasceu a partir do LiquidBounce (legacy), que foi descontinuado, e hoje é mantido de forma independente.",
    cleanestGuiTitle: "A GUI mais limpa",
    cleanestGuiDesc:
      "Fácil de usar, permitindo que você faça bypass de forma ideal, não importa seu nível de habilidade.",
    downloadNow: "Baixar agora",
    guiAlt: "Interface do FDP Client",
    featureFilledTitle: "Cheio de recursos",
    featureFilledDesc:
      "Quer voar no seu servidor favorito? Tem um módulo pra isso. Quer dar Bhop em volta do seu oponente e destruí-lo antes que ele perceba o que aconteceu? Tem um módulo pra isso.",
    featuresAlt: "Recursos do FDP Client",
    customizableTitle: "Personalizável",
    customizableDesc:
      "Nosso sistema de temas revolucionário deixa você personalizar o FDP facilmente, do seu jeito.",
    logoAlt: "Logo do FDP Client",
    features: [
      {
        title: "Personalizável",
        desc: "Nosso cheat pode ser personalizado conforme as suas necessidades.",
      },
      {
        title: "Configurável",
        desc: "O FDP é altamente configurável e fácil de usar, permitindo que você faça bypass em qualquer anticheat. ",
      },
      {
        title: "Adaptável",
        desc: "Você pode usar o FDP em qualquer versão do Minecraft que quiser, da 1.8 à 1.19.4. ",
      },
      {
        title: "Disponibilidade",
        desc: "Garantimos 99,9% de uptime.",
      },
    ],
    securityTitle: "Segurança",
    securityBefore:
      "Suas informações estão seguras conosco. Leia a política de privacidade",
    securityLink: "aqui",
    securityAfter: ". Estamos em conformidade com a LGPD/GDPR. ",
    translationTitle: "Tradução",
    translationDesc:
      "Não sabe inglês? No hablo Inglés? O FDP tem suporte a 9 idiomas.",
  },
  features: {
    eyebrow: "O melhor cheat de Minecraft",
    title: "Domine seus oponentes com o FDP",
    desc: "Desenvolvimento ativo, bypass nos servidores populares, altamente personalizável, download grátis. Tudo impecável com o FDP.",
    tab1: "Atualizações constantes",
    tab2: "Suporta todas as versões do Minecraft",
    tab3: "Bypasses de última geração",
  },
  stats: {
    eyebrow: "FDP Client",
    title: "Nossas estatísticas",
    subtitle: "O FDP Client está no mercado desde 2019.",
    previous: "Anterior",
    next: "Próximo",
    s1Title: "100.000+ usuários",
    s1Desc: "100.000+ clientes satisfeitos ao longo de 4 anos. ",
    s1Link: "Comunidade e suporte ",
    s2Title: "99,9% de uptime",
    s2Desc: "A plataforma do client oferece 99,9% de uptime.",
    s2Link: "Ver commits ",
    s3Title: "90% de feedback positivo",
    s3Desc: "Temos mais de 100.000 clientes felizes. Quando você vai entrar pro time?",
    s3Link: "Doar agora ",
    s4Title: "Entre na comunidade",
    s4DescBefore: "Temos comunidade nos nossos servidores do Discord. Entre nela ",
    s4Link: "Clique para entrar",
  },
  showcase: {
    title: "Quer dar uma olhada?",
    subtitle: "Isso é o FDP ->",
  },
  pricing: {
    eyebrow: "Doação",
    title: "Todos os produtos são grátis, mas você pode nos apoiar ",
    subtitle:
      "Não pesa no seu bolso e ainda te dá tudo o que você poderia querer em um cheat de Minecraft.",
    monthly: "Mensal",
    lifetime: "Vitalício",
    suggested: "(sugerido)",
    payLifetime: "Pagar vitalício",
    perLifetime: "/vitalício",
    perDonate: "/doação",
    injectName: "FDP - Inject",
    injectDesc:
      "feito especificamente para ghost cheating, com uma grande variedade de módulos modernos e avançados criados para esse propósito.",
    commingSoon: "Em breve",
    forgeName: "Forge 1.8.9",
    forgeDesc: "Por apenas $5.0 você ganha uma CAPE exclusiva para sempre.",
    donateNow: "Doar agora",
    moreName: "Com mais novidades em breve. ",
    moreDesc: "Em breve.",
    comingSoon: "Em breve",
    rowVisuals: "Vários métodos de visuais",
    rowBypass: "Vários métodos de bypass",
    rowUpdates: "Atualizações frequentes",
    creditCards: "Cartões de crédito",
    paymentMethods: "Vários métodos de pagamento",
    sota: "Bypasses de última geração",
    crypto: "Cripto",
    support247: "Suporte 24/7",
    otherPayments: "8+ outros métodos de pagamento",
  },
  testimonials: {
    role: "Cliente",
    quotes: [
      "o fdp é sinceramente um dos, se não o melhor client disponível hoje, tem bypasses incríveis, atualizações frequentes e visuais ótimos. se você ainda não usou o client, está cometendo um grande erro.",
      "Os melhores bypasses, esse é definitivamente o MELHOR client open source, e os visuais são INCRÍVEIS, ele até tem uma velocidade extremamente rápida (COM UM LONGJUMP).",
      "meu client favorito, atualizações muito frequentes e ótima equipe de suporte. comunidade muito amigável e, no geral, ótimos bypasses e cheating na cara dura,",
    ],
  },
  footer: {
    logoAriaLabel: "FDP",
    logoAlt: "fdp",
    copyright: "lucas-lima.xyz. Todos os direitos reservados. Projetado e desenvolvido por",
    author: "lucsp.lima (aka Zywl)",
    products: "Produtos",
    download: "Download",
    donatePlans: "Doação e planos",
    changelog: "Changelog",
    resources: "Recursos",
    community: "Comunidade",
    tos: "Termos de serviço",
    reportBug: "Reportar um bug",
    legals: "Jurídico",
    refund: "Política de reembolso",
    terms: "Termos e condições",
    privacy: "Política de privacidade",
  },
  buyModal: {
    informationHeading: "Informações do produto",
    price: "$24.99",
    tagsHeading: "Tags",
    tag: "Minecraft",
    tagsCount: "1 tag",
    optionsHeading: "Cupom do produto",
    descriptionHeading: "Descrição",
    description:
      "Suporta Windows, MacOS, Linux. Você receberá atualizações vitalícias.",
    choosePaymentMethod: "Escolha um método de pagamento",
    resellerBefore:
      "Também aceitamos Apple Pay, Bancontact, Transferência bancária (US), Débito, Crédito, Pré-pago, Cashapp, Giropay, GPay, iDeal, Klarna, Prezelewy24, SEPA Direct, Sofort, Venmo, QIWI/Тинькофф/Альфа банк/ВТБ/Почта банк no nosso revendedor",
    resellerAfter: "com 10 por cento de desconto.",
  },
  clients: {
    alt: ["Cliente 01", "Cliente 03", "Cliente 03", "Cliente 03", "Cliente 03"],
  },
  comingSoon: {
    ctaLabel: "Ir para lucas-lima.xyz",
  },
  communityCards: {
    discord: {
      title: "Entre no nosso Discord",
      desc: "Converse com a comunidade, peça ajuda e fale com os devs em tempo real.",
      cta: "Abrir o Discord",
    },
    changelog: {
      title: "Changelog e releases",
      desc: "Abre o changelog completo no site e os releases do GitHub em uma nova aba.",
      cta: "Ver changelog e GitHub",
    },
    bug: {
      title: "Reportar um bug",
      desc: "Encontrou um problema? Abra um ticket no GitHub pra gente rastrear e resolver rápido.",
      cta: "Abrir uma issue no GitHub",
    },
    support: {
      title: "Apoie o projeto",
      desc: "O FDP é grátis — doações mantêm ele vivo e liberam capes exclusivas.",
      cta: "Doar",
    },
  },
  palette: {
    dialogAriaLabel: "Busca no site",
    resultsAriaLabel: "Resultados",
    placeholder: "Buscar páginas, seções…",
    esc: "esc",
    emptyPrefix: "Nenhum resultado para “",
    emptySuffix: "”.",
    footer: {
      navigate: "navegar",
      open: "abrir",
      close: "fechar",
    },
  },
  redirectToast: {
    title: "Redirecionando para a página de downloads",
    sub: "Levando você ao nosso site oficial…",
    stoppedTitle: "Redirecionamento interrompido",
    stoppedSub: "Veja as builds nesta página.",
    goNow: "Ir agora",
    stop: "Parar",
  },
  downloadPage: {
    eyebrow: "Download · Beta mais recente",
    title: "Baixe o FDP Client.",
    subtitle:
      "Baixe a beta mais recente do FDP Client ou o FDP Client Inject para o ZAVZ. Ambos são gratuitos e de código aberto.",
    cardTitle: "FDP Client — Beta mais recente",
    cardSub: "Cliente de injeção Forge · Windows, macOS e Linux",
    chipBuild: "Build",
    chipInjector: "Injetor",
    chipMinecraft: "Minecraft 1.8 – 1.20.1",
    chipOnline: "● Online",
    downloads: "downloads",
    downloadBtn: "Baixar FDP Client",
    githubBtn: "Ver no GitHub",
    sourceBefore: "O código-fonte está disponível no",
    sourceLink: "GitHub",
    sourceAfter:
      ". Você será redirecionado automaticamente para os downloads oficiais — clique em ",
    stop: "Parar",
    sourceEnd: " para ficar por aqui.",
    aboutTitle: "O que é o FDP Client?",
    aboutBody:
      "O FDP Client é um cliente para Minecraft gratuito e de código aberto que surgiu quando o LiquidBounce encerrou o suporte à versão 1.8.9. O FDP Client Inject é carregado pelo ZAVZ. Para conhecer os novos módulos, correções e melhorias de desempenho,",
    aboutChangelog: "veja tudo o que mudou nos changelogs",
    howTitle: "Como instalar",
    step1: "Baixe a build mais recente pelo botão acima.",
    step2: "Abra o Minecraft (1.8 – 1.20.1) e execute o injetor do FDP.",
    step3:
      "Escolha a instância do jogo e injete — o FDP Client carrega direto no jogo aberto.",
    injectTitle: "FDP Client — Inject",
    injectSub: "Carrega com o injetor ZAVZ",
    chipZavz: "ZAVZ",
    chipAvailable: "● Disponível",
    chipSoon: "Em breve",
    injectBtn: "Baixar Inject mais recente",
    injectSoonBtn: "Inject em breve",
    injectGuideBtn: "Instalar com ZAVZ",
    injectInstallTitle: "FDP Client Inject com ZAVZ",
    sumLabel: "SHA-256",
    sumLoading: "Carregando checksum…",
    sumError: "Checksum indisponível no momento.",
    sumErrorLink: "Veja a página oficial",
    sumNone: "Nenhum checksum publicado para esta build ainda.",
    sumNoneLink: "Veja as releases no GitHub",
    sumPending: "Publicado junto com a primeira build do Inject.",
    sumCommit: "commit",
    scopeActionsZip: "ZIP do GitHub Actions",
    scopeActionsJar: "JAR do GitHub Actions",
    scopeReleaseJar: "JAR da release",
    copy: "Copiar",
    copied: "Copiado",
    copyFailed: "Falha ao copiar",
    copyAriaForge: "Copiar o SHA-256 do Forge",
    copyAriaInject: "Copiar o SHA-256 do Inject",
  },
  juliaPage: {
    eyebrow: "Mod visual · Minecraft 1.8.9",
    title: "Um visual novo para o seu Minecraft.",
    subtitle:
      "Céus animados, armas 3D, rastros e um HUD do seu jeito. Só a sua tela muda, então o servidor não precisa do mod.",
    downloadBtn: "Baixar Julia",
    works: "Para PC · Forge, ou Lunar Client no Windows",
    demoLabel:
      "O céu, a arma na mão e o menu do Julia mudando em um mundo do Minecraft 1.8.9",
    playClip: "Reproduzir prévia",
    pauseClip: "Pausar prévia",
    downloadsTitle: "Escolha o seu download",
    releaseTitle: "Release mais recente",
    releaseSub: "A recomendada. Um único .jar para Forge e Lunar Client.",
    buildTitle: "Build mais recente",
    buildSub:
      "Feita automaticamente com o código mais novo, antes de virar release.",
    buildBtn: "Baixar build mais recente",
    buildsBtn: "Ver todas as builds",
    chipSame: "Mesmo arquivo da release",
    copyAriaRelease: "Copiar o SHA-256 da release",
    copyAriaBuild: "Copiar o SHA-256 da build mais recente",
    featuresTitle: "O que dá para mudar",
    featuresText: "Cada seção é independente. Ligue só o que gostar.",
    features: [
      {
        title: "Céus",
        description:
          "35 céus animados, do mármore líquido à chuva de código, ou uma imagem sua.",
      },
      {
        title: "Armas",
        description:
          "36 armas, lisas ou em pixel art 3D, com animações de inspeção e a opção de usar uma em cada mão. Também dá para importar as suas.",
      },
      {
        title: "Movimento",
        description:
          "24 rastros atrás de você e 24 efeitos onde você cai ou pula.",
      },
      {
        title: "HUD",
        description:
          "Mira, hotbar, placar, lista de jogadores, chat e nomes, mais uma ilha dinâmica com FPS, ping e hora.",
      },
      {
        title: "Menu",
        description:
          "Escolha um card, ajuste os detalhes e veja quase tudo em uma prévia ao vivo. Salve presets ou mande o seu para um amigo como um código. O menu é em inglês.",
      },
    ],
    featuresMore:
      "Também há efeitos quando você acerta ou derrota alguém, brilho no item, partículas, motion blur e vento, neve ou vaga-lumes à sua volta.",
    installText:
      "O mesmo .jar serve para os dois jeitos. Use só um de cada vez.",
    forgeTitle: "Com Forge",
    forgeSteps: [
      "Instale o Java 8 e o Forge 1.8.9. No launcher do Minecraft, escolha o Forge, abra o jogo uma vez e feche.",
      "Coloque o .jar do Julia na pasta mods, dentro de %appdata%\\.minecraft. Vai atualizar? Apague antes o .jar anterior do Julia.",
      "Abra o Forge de novo, entre em um mundo e aperte Shift direito (Ctrl direito se o FDP Client também estiver instalado), ou digite /zywl.",
    ],
    zavzTitle: "No Lunar Client, com ZAVZ",
    zavzSteps: [
      "Baixe o ZAVZ e execute o instalador. Ele precisa do Windows.",
      "Abra o Lunar Client 1.8.9.",
      "No ZAVZ, clique em JAR, selecione Julia, escolha o .jar do Julia que você baixou e clique em Save selection.",
      "Clique em Start e depois em Detect, selecione o jogo e clique em Inject.",
      "Entre em um mundo e aperte Ctrl direito, ou digite /zywl, para abrir o menu.",
    ],
    installNote:
      "Na primeira vez, só a WaterMark vem ligada. Abra uma seção no menu e use a chave dela para ligar.",
    javaLink: "Baixar Java 8",
    forgeLink: "Baixar Forge 1.8.9",
    fullGuide: "Guia completo no GitHub, em inglês",
    troubleshooting: [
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
        answer:
          "Use a pasta mods ou o ZAVZ, nunca os dois.",
      },
      {
        question: "Um efeito não aparece",
        answer:
          "Confira a chave no topo da seção. Com shaders do OptiFine ligados, alguns efeitos não funcionam.",
      },
      {
        question: "O ZAVZ mostra um erro",
        answer:
          "Copie a mensagem exata e anote as versões do Lunar Client, do ZAVZ e do Julia. Envie tudo junto ao reportar o bug.",
      },
    ],
    officialLink: "Página oficial",
    legal:
      "O Julia não é um produto oficial do Minecraft e não tem vínculo com a Mojang, a Microsoft nem o Lunar Client.",
  },
  communityPage: {
    badge: "Comunidade",
    heroTitle: "Onde a comunidade FDP vive.",
    heroSub:
      "Junte-se a milhares de jogadores no Discord, acompanhe cada lançamento e ajude a moldar a melhor solução de cheats para Minecraft.",
    joinDiscord: "Entrar no Discord",
    visitSite: "Visitar lucas-lima.xyz",
    statMembers: "Membros da comunidade",
    statUptime: "Tempo de atividade do client",
    statFeedback: "Feedback positivo",
    statSince: "Firme e forte desde",
    hubTitle: "Tudo da FDP, em um só lugar",
    hubSub: "Converse, fique por dentro das novidades e apoie o projeto.",
  },
  changelogsPage: {
    badge: "Changelog",
    heroTitle: "Cada atualização, lançamento e nota.",
    heroSubtitle:
      "O changelog completo do FDP Client e os problemas conhecidos, os mais recentes primeiro. Quer as builds para download? Confira os releases no GitHub.",
    viewOnGithub: "Ver no GitHub",
    changes: "alterações",
    changelogTitle: "Changelog",
    changelogSub: "Cada lançamento do FDP Client, os mais recentes primeiro.",
    issuesTitle: "Problemas conhecidos e correções recentes",
    issuesSubBefore: "Monitorado para",
    issuesSubAfter: "— encontrou outra coisa? Reporte no Discord.",
    tags: {
      added: "Adicionado",
      fixed: "Corrigido",
      changed: "Alterado",
      removed: "Removido",
    },
    stats: {
      latestBuild: "Build mais recente",
      versionsTracked: "Versões monitoradas",
      changesLogged: "Alterações registradas",
      trackedIssues: "Problemas monitorados",
    },
  },
  donatePage: {
    badge: "Doações e Planos",
    title: "As doações estão desativadas por enquanto.",
    description:
      "Planos e doações estão temporariamente desativados enquanto as coisas são reconstruídas. Quer apoiar o projeto ou entrar em contato? Está tudo em lucas-lima.xyz.",
    ctaLabel: "Ir para lucas-lima.xyz",
  },
  notFound: {
    error404: "Erro 404",
    title: "Página não encontrada.",
    description:
      "A página que você procura não existe ou foi movida. Vamos te colocar de volta no caminho certo.",
    community: "Comunidade",
  },
  legalPrivacy: {
    title: "Política de Privacidade do FDP Client ",
    effective: "Data de vigência: 05/08/2024",
    h1: "1. Introdução",
    p1_0: "Bem-vindo ao FDP Client (\"a Plataforma\", \"nós\", \"nos\" ou \"nosso\"). Valorizamos a sua confiança e respeitamos a sua privacidade. Esta Política de Privacidade descreve os tipos de informação que coletamos dos usuários (\"você\" ou \"seu\") da Plataforma e como usamos, compartilhamos e protegemos essa informação. Ao usar a nossa Plataforma, você consente com as práticas descritas nesta Política de Privacidade.",
    h2: "2. Informações Que Coletamos",
    p2_0: "1.0. Cookies: Nosso site utiliza cookies para melhorar a experiência do usuário e acompanhar as interações dos usuários. Cookies são pequenos arquivos armazenados no seu dispositivo que contêm dados sobre o seu comportamento de navegação. Usamos cookies para finalidades como lembrar as preferências do usuário, analisar o tráfego do site e exibir anúncios direcionados. Você pode controlar o uso de cookies através das configurações do seu navegador.",
    p2_1: "1.1. Google AdSense: Nosso site contém anúncios exibidos pelo Google AdSense. O Google AdSense pode coletar informações sobre as suas interações com esses anúncios para oferecer experiências publicitárias personalizadas. Consulte a Política de Privacidade do Google para obter mais informações sobre como eles coletam e usam dados.",
    p2_2: "1.2. Google Analytics: Usamos o Google Analytics para analisar o tráfego do site e reunir informações sobre o comportamento dos usuários. O Google Analytics coleta dados como o seu endereço IP, tipo de navegador, sistema operacional e páginas visitadas no nosso site. Essas informações nos ajudam a entender como os usuários interagem com o nosso site e a melhorar a sua funcionalidade. A Política de Privacidade do Google rege a coleta e o uso de dados pelo Google Analytics.",
    p2_3: "1.3. Monetag: Nosso site contém anúncios exibidos pela Monetag. A Monetag pode coletar informações sobre as suas interações com esses anúncios para oferecer experiências publicitárias personalizadas. Consulte a Política de Privacidade da Monetag para obter mais informações sobre como eles coletam e usam dados.",
    p2_4: "1.4. Cloudflare: Utilizamos os serviços da Cloudflare para melhorar o desempenho, a segurança e a confiabilidade do site. A Cloudflare pode coletar dados sobre as suas interações com o nosso site, como endereços IP e identificadores de dispositivo, para fornecer esses serviços. A Política de Privacidade da Cloudflare rege a coleta e o uso de dados pelos serviços da Cloudflare.",
    p2_5: "1.5. Logs de Servidor: Nossos servidores podem coletar automaticamente determinadas informações quando você acessa o nosso site ou mod, incluindo, entre outros: tipos e versões de navegador, sistemas operacionais, URLs de referência (o site a partir do qual você acessou o nosso site), subsites acessados, data e hora de acesso, endereços de Protocolo de Internet (IP), Provedores de Serviços de Internet (ISPs) e outros dados e informações semelhantes usados para fins de segurança, como detectar e prevenir acessos não autorizados ou ataques aos nossos sistemas de tecnologia da informação.",
    p2_6: "1.6. Doações: Se você optar por fazer uma doação para apoiar o nosso projeto, podemos coletar informações pessoais adicionais suas, como o seu nome, endereço, endereço de e-mail e detalhes de pagamento. Usamos essas informações para processar a sua doação e nos comunicar com você sobre a sua contribuição. Os provedores de pagamento também podem coletar e processar as suas informações de acordo com as suas próprias políticas de privacidade.",
    h3: "3. Conformidade com o GDPR",
    p3_0: "Estamos comprometidos em cumprir o Regulamento Geral sobre a Proteção de Dados (GDPR) e respeitamos os seus direitos em relação aos seus dados pessoais. Nos termos do GDPR, você possui os seguintes direitos:",
    p3_1: "Direito de acesso: Você tem o direito de solicitar acesso aos dados pessoais que mantemos sobre você.",
    p3_2: "Direito de retificação: Você tem o direito de solicitar que corrijamos quaisquer imprecisões nos seus dados pessoais.",
    p3_3: "Direito ao apagamento: Você tem o direito de solicitar a exclusão dos seus dados pessoais em determinadas circunstâncias.",
    p3_4: "Direito de restringir o tratamento: Você tem o direito de solicitar que limitemos o tratamento dos seus dados pessoais em determinadas circunstâncias.",
    p3_5: "Direito à portabilidade dos dados: Você tem o direito de solicitar uma cópia dos seus dados pessoais em um formato estruturado e legível por máquina.",
    p3_6: "Direito de oposição: Você tem o direito de se opor ao tratamento dos seus dados pessoais em determinadas circunstâncias.",
    p3_7: "Se você desejar exercer qualquer um desses direitos ou tiver alguma dúvida sobre como tratamos os seus dados pessoais, entre em contato conosco pelo e-mail support@liquidbounce.net. Responderemos à sua solicitação dentro de um prazo razoável e em conformidade com as leis de proteção de dados aplicáveis.",
    h4: "4. Segurança das Informações",
    p4_0: "Levamos a segurança das suas informações a sério e implementamos medidas técnicas e organizacionais adequadas para protegê-las contra acesso não autorizado, divulgação, alteração ou destruição. No entanto, esteja ciente de que nenhum método de transmissão pela internet ou de armazenamento eletrônico é 100% seguro, e não podemos garantir a segurança absoluta das suas informações.",
    h5: "5. Alterações a Esta Política de Privacidade",
    p5_0: "Reservamo-nos o direito de atualizar ou modificar esta Política de Privacidade a qualquer momento, sem aviso prévio. Quaisquer alterações a esta Política de Privacidade serão publicadas nesta página, e a data de vigência será atualizada de acordo. Recomendamos que você revise esta Política de Privacidade periodicamente para se manter informado sobre como coletamos, usamos e protegemos as suas informações.",
    contactUs: "Fale Conosco",
    p5_1: "Se você tiver alguma dúvida ou preocupação sobre esta Política de Privacidade ou sobre as nossas práticas de dados, entre em contato conosco pelo e-mail support@liquidbounce.net. Estamos comprometidos em atender a quaisquer dúvidas ou preocupações que você possa ter em relação aos seus direitos de privacidade e proteção de dados.",
    p5_2: "Ao usar o site ou o mod do FDP, você reconhece que leu e compreendeu esta Política de Privacidade e consente com a coleta, o uso e a divulgação das suas informações conforme aqui descrito.",
    lastUpdated: "Última atualização: 03/16/2024",
  },
  legalTos: {
    title: "Termos de Serviço do FDP",
    section1Heading: "1. Termos",
    section1Body:
      "Ao acessar este site, você concorda em ficar vinculado a estes Termos e Condições de Uso do site, a todas as leis e regulamentos aplicáveis, e concorda que é responsável pelo cumprimento de quaisquer leis locais aplicáveis. Se você não concordar com algum destes termos, está proibido de usar ou acessar este site. Os materiais contidos neste site são protegidos pelas leis de direitos autorais e de marcas registradas aplicáveis.",
    section2Heading: "2. Isenção de Responsabilidade",
    section2Body:
      "Os materiais do site do FDP são fornecidos \"no estado em que se encontram\". Não oferecemos garantias, expressas ou implícitas, e por meio deste negamos e isentamo-nos de todas as demais garantias, incluindo, sem limitação, garantias implícitas ou condições de comercialização, adequação a um propósito específico, ou não violação de propriedade intelectual ou outra violação de direitos. Além disso, o FDP não garante nem faz quaisquer afirmações a respeito da exatidão, dos resultados prováveis ou da confiabilidade do uso dos materiais em seu site na Internet ou de outra forma relacionados a tais materiais ou a quaisquer sites vinculados a este site.",
    section3Heading: "3. Limitações",
    section3Body:
      "Em nenhuma hipótese o FDP e seus fornecedores serão responsáveis por quaisquer danos (incluindo, sem limitação, danos por perda de dados ou lucros, ou devido a interrupção de negócios) decorrentes do uso ou da incapacidade de usar os materiais no site do FDP na Internet, mesmo que o FDP ou um representante autorizado do FDP tenha sido notificado oralmente ou por escrito da possibilidade de tais danos. Como algumas jurisdições não permitem limitações de garantias implícitas, ou limitações de responsabilidade por danos consequenciais ou incidentais, essas limitações podem não se aplicar a você.",
    section4Heading: "4. Revisões e Erratas",
    section4Body:
      "Os materiais exibidos no site do FDP podem incluir erros técnicos, tipográficos ou fotográficos. O FDP não garante que qualquer um dos materiais em seu site seja exato, completo ou atual. O FDP pode fazer alterações nos materiais contidos em seu site a qualquer momento, sem aviso prévio. No entanto, o FDP não assume nenhum compromisso de atualizar os materiais.",
    section5Heading: "5. Links",
    section5Body:
      "O FDP não revisou todos os sites vinculados ao seu site na Internet e não é responsável pelo conteúdo de nenhum desses sites vinculados. A inclusão de qualquer link não implica endosso do site por parte do FDP. O uso de qualquer site vinculado é por conta e risco do próprio usuário.",
    section6Heading: "6. Modificações nos Termos de Uso do Site",
    section6Body:
      "Estamos cientes dos termos da CCBlueX e eles podem revisar estes termos de uso do nosso site a qualquer momento, sem aviso prévio. Ao usar este site, você concorda em ficar vinculado à versão então vigente destes Termos e Condições de Uso.",
  },
  legalTerms: {
    title: "Termos e Condições do FDP Client",
    effective: "Data de vigência: 05/08/2024",
    s1Heading: "1. Aceitação Destes Termos",
    s1Body:
      "Estes Termos e Condições (\"Termos\") constituem um acordo vinculativo entre você e o FDP Client (\"FDP\", \"nós\", \"nos\" ou \"nosso\") e regem o seu acesso e uso do site, software e recursos comunitários relacionados do FDP (em conjunto, o \"Serviço\"). Ao baixar, instalar, acessar ou usar o Serviço, você confirma que leu, compreendeu e concorda em ficar vinculado a estes Termos. Se você não concordar, não deve usar o Serviço.",
    s2Heading: "2. Elegibilidade",
    s2Body:
      "Você deve ter idade legal para celebrar um contrato vinculativo em sua jurisdição, ou ter o consentimento de um dos pais ou responsável legal, para usar o Serviço. Se o Minecraft ou os termos próprios de um servidor de terceiros estabelecerem uma idade mínima, você concorda em cumpri-los também. Você é o único responsável por garantir que o seu uso do Serviço seja lícito no local onde você reside.",
    s3Heading: "3. Licença de Uso do Software",
    s3Body:
      "O FDP é um cliente de injeção Forge gratuito e de código aberto. Sujeito a estes Termos e à licença de código aberto aplicável, concedemos a você uma licença pessoal, mundial, isenta de royalties, não exclusiva e revogável para baixar e usar o Serviço para fins pessoais e não comerciais. Você não pode vender, sublicenciar, alugar ou de outra forma comercializar o Serviço, nem apresentá-lo como seu próprio produto pago. Onde o código-fonte for publicado, a licença que o acompanha rege a redistribuição e a modificação.",
    s4Heading: "4. Uso Aceitável e Suas Responsabilidades",
    s4Body:
      "O FDP é fornecido para uso educacional e pessoal. Você é única e inteiramente responsável por como escolhe usá-lo, inclusive em qualquer servidor de jogo de terceiros. Muitos servidores e plataformas (como Hypixel, CubeCraft e outros) proíbem clientes de terceiros, e usar o FDP neles pode resultar em advertências, suspensões ou banimentos permanentes das suas contas. Você aceita esse risco por completo. Você concorda em não usar o Serviço para prejudicar outras pessoas, violar qualquer lei ou infringir os direitos de terceiros.",
    s5Heading: "5. Propriedade Intelectual",
    s5Body:
      "O nome, o logotipo, os designs e os recursos originais do FDP são de propriedade de seus respectivos titulares e estão protegidos pelas leis de direitos autorais e marcas registradas aplicáveis. Exceto pelos direitos expressamente concedidos a você sob a licença de código aberto aplicável, nada nestes Termos transfere qualquer titularidade de propriedade intelectual a você. \"Minecraft\" é uma marca registrada da Mojang Studios; o FDP não é afiliado, endossado ou patrocinado pela Mojang Studios ou pela Microsoft.",
    s6Heading: "6. Serviços e Links de Terceiros",
    s6Body:
      "O Serviço pode referenciar ou conter links para sites, servidores ou serviços de terceiros que não controlamos (por exemplo, Discord, GitHub, processadores de pagamento ou plataformas de vídeo). Não somos responsáveis pelo conteúdo, pelas políticas ou pelas práticas de qualquer terceiro. O seu uso desses serviços é regido pelos termos próprios deles, e o acesso a eles é por sua conta e risco.",
    s7Heading: "7. Doações",
    s7Body:
      "Todos os produtos do FDP são gratuitos. As doações são inteiramente voluntárias e são usadas para apoiar o desenvolvimento contínuo; certas doações podem desbloquear vantagens cosméticas, como capas. As doações são processadas por processadores de pagamento de terceiros e estão sujeitas à nossa Política de Reembolso. Fazer uma doação não cria qualquer garantia adicional, garantia de nível de serviço ou direito de propriedade além do que está descrito aqui.",
    s8Heading: "8. Isenção de Garantias",
    s8Body:
      "O Serviço é fornecido \"no estado em que se encontra\" e \"conforme disponível\", sem garantias de qualquer tipo, sejam expressas ou implícitas, incluindo, entre outras, garantias implícitas de comercialização, adequação a uma finalidade específica e não violação. Não garantimos que o Serviço será ininterrupto, livre de erros, seguro, nem que contornará qualquer anticheat específico ou funcionará em qualquer servidor ou versão específica.",
    s9Heading: "9. Limitação de Responsabilidade",
    s9Body:
      "Na máxima extensão permitida por lei, o FDP e seus colaboradores não serão responsáveis por quaisquer danos indiretos, incidentais, especiais, consequenciais ou punitivos, nem por qualquer perda de dados, contas, lucros ou reputação, decorrentes de ou relacionados ao seu uso (ou incapacidade de uso) do Serviço — incluindo banimentos de conta impostos por servidores de terceiros — mesmo que avisados sobre a possibilidade de tais danos.",
    s10Heading: "10. Indenização",
    s10Body:
      "Você concorda em indenizar e isentar o FDP e seus colaboradores de quaisquer reivindicações, danos, responsabilidades e despesas (incluindo honorários advocatícios razoáveis) decorrentes do seu uso do Serviço, da sua violação destes Termos ou da sua violação de quaisquer direitos de terceiros.",
    s11Heading: "11. Alterações Nestes Termos",
    s11Body:
      "Podemos atualizar ou modificar estes Termos a qualquer momento, sem aviso prévio. Quaisquer alterações entram em vigor quando publicadas nesta página, e a data de vigência será atualizada de acordo. O seu uso contínuo do Serviço após a publicação das alterações constitui aceitação dos Termos revisados.",
    s12Heading: "12. Lei Aplicável e Contato",
    s12Body:
      "Estes Termos são regidos pelas leis aplicáveis do seu local de residência, na medida exigida pelas normas obrigatórias de proteção ao consumidor, e, de outra forma, sem considerar os princípios de conflito de leis. Se você tiver qualquer dúvida sobre estes Termos, entre em contato conosco em support@liquidbounce.net ou por meio da nossa comunidade no Discord. Ao usar o site ou o software do FDP, você reconhece que leu e compreendeu estes Termos e Condições e concorda em ficar vinculado a eles.",
    lastUpdated: "Última atualização: 03/16/2024",
  },
  legalRefund: {
    title: "Política de Reembolso do FDP Client",
    effective: "Data de vigência: 05/08/2024",
    s1Heading: "1. Visão geral",
    s1a: "O FDP Client é totalmente gratuito para baixar e usar. Nunca cobramos pelo software em si. Os únicos pagamentos associados ao FDP são",
    s1Strong: "doações voluntárias",
    s1b: "feitas para apoiar o desenvolvimento contínuo, algumas das quais desbloqueiam vantagens cosméticas, como capas exclusivas. Esta Política de Reembolso explica quando e como uma doação pode ser reembolsada.",
    s2Heading: "2. Natureza dos bens digitais",
    s2a: "Doações e quaisquer vantagens cosméticas associadas são bens digitais entregues eletronicamente e, na maioria dos casos, concedidos à sua conta ou perfil imediatamente. Como esses itens são intangíveis e disponibilizados de imediato, eles geralmente são considerados consumidos no momento da entrega e, portanto, são",
    s2Strong: "não reembolsáveis",
    s2b: ", exceto quando exigido pela legislação aplicável ou conforme expressamente indicado abaixo.",
    s3Heading: "3. Elegibilidade para reembolso",
    s3: "Você pode solicitar o reembolso de uma doação se todas as condições a seguir forem atendidas: (a) você envia a solicitação dentro de quatorze (14) dias da transação; (b) a vantagem ou benefício cosmético associado ainda não foi entregue, resgatado ou utilizado; e (c) a solicitação não decorre de uma violação dos nossos Termos e Condições. Reembolsos fora dessas condições são concedidos apenas a nosso exclusivo critério.",
    s4Heading: "4. Situações não reembolsáveis",
    s4: "Reembolsos não serão concedidos quando: a vantagem já tiver sido entregue ou utilizada; a solicitação for feita após o prazo de 14 dias; a doação tiver sido feita conscientemente como presente ou puro apoio, sem qualquer item entregável associado; a solicitação decorrer de um banimento ou penalidade de conta imposta por um servidor de terceiros (o que está fora do nosso controle); ou quando a concessão de um reembolso violar os termos do nosso provedor de pagamento.",
    s5Heading: "5. Como solicitar um reembolso",
    s5: "Para solicitar um reembolso, entre em contato conosco pelo support@liquidbounce.net ou abra um ticket em nossa comunidade no Discord. Por favor, inclua o e-mail usado na doação, a data e o valor aproximados, o método de pagamento e o ID da transação ou do pedido, se disponível. Fornecer informações precisas nos ajuda a verificar e processar sua solicitação rapidamente.",
    s6Heading: "6. Tempo de processamento",
    s6: "Reembolsos aprovados são processados de volta para o método de pagamento original. Dependendo do seu provedor de pagamento e do seu banco, pode levar de 5 a 10 dias úteis para que o valor reembolsado apareça no seu extrato. Não somos responsáveis por atrasos no processamento causados pelo provedor de pagamento ou pela sua instituição financeira.",
    s7Heading: "7. Estornos (chargebacks)",
    s7: "Por favor, entre em contato conosco antes de iniciar um estorno ou disputa de pagamento. Abrir um estorno sem antes nos contatar pode resultar na revogação de quaisquer vantagens concedidas e na suspensão do acesso aos serviços da comunidade. Estamos comprometidos em resolver solicitações legítimas de reembolso de forma justa e ágil.",
    s8Heading: "8. Exceções e direitos do consumidor",
    s8: "Nada nesta política pretende limitar quaisquer direitos legais que você possa ter sob as leis de proteção ao consumidor aplicáveis. Quando tais leis lhe concederem um direito a reembolso mais amplo do que esta política, essas leis prevalecem.",
    s9Heading: "9. Alterações nesta política",
    s9: "Podemos atualizar esta Política de Reembolso a qualquer momento, sem aviso prévio. As alterações entram em vigor quando publicadas nesta página, e a data de vigência será atualizada conforme necessário. Recomendamos que você revise esta política periodicamente.",
    s10Heading: "10. Contato",
    s10: "Se você tiver alguma dúvida sobre esta Política de Reembolso, entre em contato conosco pelo support@liquidbounce.net ou por meio da nossa comunidade no Discord. Ao fazer uma doação, você reconhece que leu e compreendeu esta Política de Reembolso.",
    lastUpdated: "Última atualização: 03/16/2024",
  },
};
