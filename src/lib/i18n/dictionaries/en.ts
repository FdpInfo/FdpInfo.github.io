// English is the source of truth. Every other locale is a DeepPartial of this
// shape and falls back to English for any missing key, so the site never breaks
// while translations are being filled in. Keep keys grouped by section.
export const en = {
  nav: {
    discord: "Discord",
    donateNow: "Donate Now!",
    backHome: "Back to home",
    search: "Search",
    searchAria: "Search the site (open with Ctrl or Command + K)",
    language: "Language",
  },
  homeInject: {
    newLabel: "New",
    tryNow: "Try it now",
    announcementHint: "Guide and downloads",
    tagline: "The open-source executor for Inject projects.",
    description: "Choose a project, load the build and get in the game.",
    buildGuide: "Current build guide",
    downloadZavz: "Download ZAVZ",
    downloadInject: "Download FDP Client Inject",
    sourceCode: "ZAVZ on GitHub",
    compatibilityTitle: "Clients supported by ZAVZ",
    instructions: "Instructions",
    stepsTitle: "How to use FDP Client Inject",
    requirements:
      "ZAVZ runs on Windows. Check the current build guide for the Minecraft client and game version supported by FDP Client Inject.",
    steps: [
      {
        title: "Download the files",
        description:
          "Run the ZAVZ installer. Download FDP Client Inject and save the .jar in a folder you can find again. If you downloaded a ZIP, extract the .jar first.",
      },
      {
        title: "Open the game and select the JAR",
        description:
          "Launch the game listed in the build guide and wait for the main menu. In ZAVZ, open JAR, choose FDP Client Inject, select the downloaded file and click Save selection.",
      },
      {
        title: "Load FDP Client",
        description:
          "Open Inject and choose the option in the build guide. If your version shows Start, click Start and then Detect. Select the running game and confirm with Inject.",
      },
      {
        title: "Check that it loaded",
        description:
          "Wait for ZAVZ to confirm that FDP Client loaded. In Minecraft, press Right Ctrl to open ClickGUI, or use your saved shortcut if you changed it.",
      },
    ],
    troubleshootingTitle: "Troubleshooting",
    troubleshooting: [
      {
        question: "The game is missing from the list",
        answer:
          "Make sure the game itself is running and has reached its main menu. Check the client and version in the current build guide, then refresh the game list in ZAVZ.",
      },
      {
        question: "I moved the JAR or downloaded a new build",
        answer:
          "Select the current .jar again in ZAVZ and save the selection. If FDP Client is already loaded, restart Minecraft before loading another build.",
      },
      {
        question: "The download says Coming soon",
        answer:
          "The download page shows when a build is available. Check it again after the next Inject release.",
      },
      {
        question: "ZAVZ still shows an error",
        answer:
          "Copy the exact error message and note your Minecraft, ZAVZ and FDP Client Inject versions. Share those details when asking for help in the community.",
      },
    ],
    supportLink: "Get help from the FDP community",
  },
  hero: {
    scrollDown: "Scroll down",
    badge: "Download Latest Beta Now",
    title: "FDP Client.The best Minecraft cheating solution.",
    subtitle: "FREE & OPEN-SOURCE MINECRAFT INJECTION CLIENT.",
    download: "Download now!",
    sourceCode: "Source Code",
  },
  whatIsFdp: {
    heading: "What is FDP?",
    intro:
      "FDP is a free, open-source Minecraft client. You can load FDP Client Inject through ZAVZ. It was originally based on LiquidBounce (legacy), which has since been discontinued. Today, FDP is maintained as a standalone project.",
    cleanestGuiTitle: "Cleanest GUI",
    cleanestGuiDesc:
      "Easy to use, allowing you to bypass optimally no matter your skill level.",
    downloadNow: "Download now",
    guiAlt: "FDP Client interface",
    featureFilledTitle: "Feature filled",
    featureFilledDesc:
      "Want to fly on your favorite server? There's a module for that. Want to Bhop around your oponent and destroy them before they know what hit them? There's a module for that.",
    featuresAlt: "FDP Client features",
    customizableTitle: "Customizable",
    customizableDesc:
      "Our revolutionary theme system lets you easily customize FDP to fit your style.",
    logoAlt: "FDP Client logo",
    features: [
      {
        title: "Personalisable",
        desc: "Our cheat can be personailzed, based on your needs.",
      },
      {
        title: "Configurable",
        desc: "FDP is highly configurable and easy to use allowing you to bypass any anticheat. ",
      },
      {
        title: "Adaptable",
        desc: "You can use FDP on any Minecraft version you want, from 1.8 to 1.19.4. ",
      },
      {
        title: "Uptime",
        desc: "We guarantee you 99.9% uptime.",
      },
    ],
    securityTitle: "Security",
    securityBefore: "Your information is secure with us. Read privacy policy",
    securityLink: "here",
    securityAfter: ". We are GDPR compliant. ",
    translationTitle: "Translation",
    translationDesc:
      "Don't know English? No hablo Inglis? FDP supports have 9 languages.",
  },
  features: {
    eyebrow: "The best Minecraft cheat",
    title: "Dominate your opponents with FDP",
    desc: "Active Development, Bypass popular servers, Highly Customizable, Free Download. flawlessly with FDP.",
    tab1: "Constant Updates",
    tab2: "Supports all Minecraft versions",
    tab3: "State of the art bypasses",
  },
  stats: {
    eyebrow: "FDP Client",
    title: "Our statistics",
    subtitle: "FDP Client has been in the market from 2019.",
    previous: "Previous",
    next: "Next",
    s1Title: "100,000+ users",
    s1Desc: "100,000+ satisfied customers over the span of 4 years. ",
    s1Link: "Community & Support ",
    s2Title: "99.9% uptime",
    s2Desc: "The client's platform offers 99.9% uptime.",
    s2Link: "Check Commits ",
    s3Title: "90% positive feedback",
    s3Desc: "We have over 100,000 happy customers. When are you joining us?",
    s3Link: "Donate now ",
    s4Title: "Join Community",
    s4DescBefore: "We have community in our Discord servers. Join it ",
    s4Link: "Click to join",
  },
  showcase: {
    title: "Wanna take a look?",
    subtitle: "This is FDP ->",
  },
  pricing: {
    eyebrow: "Donate",
    title: "All products are free but you can support us ",
    subtitle:
      "Doesn't hurt your pocket but provides you with anything you'd ever want in a Minecraft cheat.",
    monthly: "Monthly",
    lifetime: "Lifetime",
    suggested: "(suggested)",
    payLifetime: "Pay Lifetime",
    perLifetime: "/lifetime",
    perDonate: "/donate",
    injectName: "FDP - Inject",
    injectDesc:
      "specifically designed for ghost cheating, with a wide variety of advanced modern modules created for that purpose.",
    commingSoon: "Comming soon",
    forgeName: "Forge 1.8.9",
    forgeDesc: "For just $5.0 you can get an exclusive forever CAPE.",
    donateNow: "Donate now",
    moreName: "With more coming soon. ",
    moreDesc: "Coming soon.",
    comingSoon: "Coming soon",
    rowVisuals: "Various Visuals Methods",
    rowBypass: "Various Bypass Methods",
    rowUpdates: "Updates Frequents",
    creditCards: "Credit Cards",
    paymentMethods: "Various Payment methods",
    sota: "State of the art bypasses",
    crypto: "Crypto",
    support247: "24/7 Support",
    otherPayments: "8+ other payment methods",
  },
  testimonials: {
    role: "Customer",
    quotes: [
      "fdp is honestly one of if not the best client out right now, it has amazing bypasses, frequent updates and great visuals. if you have not used the client yet you are making a big mistake.",
      "Best bypasses, this is definitely the BEST client open source, also the visuals are AMAZING, it even has an extremely fast speed (WITH A LONGJUMP).",
      "my  favorite client, very frequent updates and great support team. very friendly community and overall great bypasses and blatant cheating,",
    ],
  },
  footer: {
    logoAriaLabel: "FDP",
    logoAlt: "fdp",
    copyright: "lucas-lima.xyz. All rights reserved. Designed & developed by",
    author: "lucsp.lima (aka Zywl)",
    products: "Products",
    download: "Download",
    donatePlans: "Donate & Plans",
    changelog: "Changelog",
    resources: "Resources",
    community: "Community",
    tos: "Terms of service",
    reportBug: "Report a bug",
    legals: "Legals",
    refund: "Refund policy",
    terms: "Terms & Conditions",
    privacy: "Privacy policy",
  },
  buyModal: {
    informationHeading: "Product information",
    price: "$24.99",
    tagsHeading: "Tags",
    tag: "Minecraft",
    tagsCount: "1 tags",
    optionsHeading: "Product Coupon",
    descriptionHeading: "Description",
    description:
      "Supports Windows, MacOS, Linux. You'll receive lifetime updates.",
    choosePaymentMethod: "Choose a payment method",
    resellerBefore:
      "We also support Apple Pay, Bancontact, Bank Transfer (US), Debit, Credit, Pre-Paid, Cashapp, Giropay, GPay, iDeal, Klarna, Prezelewy24, SEPA Direct, Sofort, Venmo, QIWI/Тинькофф/Альфа банк/ВТБ/Почта банк at our reseller",
    resellerAfter: "with a 10 percent discount.",
  },
  clients: {
    alt: ["Client 01", "Client 03", "Client 03", "Client 03", "Client 03"],
  },
  comingSoon: {
    ctaLabel: "Visit lucas-lima.xyz",
  },
  communityCards: {
    discord: {
      title: "Join our Discord",
      desc: "Chat with the community, get help and talk to the devs in real time.",
      cta: "Open Discord",
    },
    changelog: {
      title: "Changelog & releases",
      desc: "Opens the full in-site changelog and the GitHub releases in a new tab.",
      cta: "View changelog & GitHub",
    },
    bug: {
      title: "Report a bug",
      desc: "Hit an issue? Open a ticket on GitHub so we can track and squash it fast.",
      cta: "Open a GitHub issue",
    },
    support: {
      title: "Support the project",
      desc: "FDP is free — donations keep it alive and unlock exclusive capes.",
      cta: "Donate",
    },
  },
  palette: {
    dialogAriaLabel: "Site search",
    resultsAriaLabel: "Results",
    placeholder: "Search pages, sections…",
    esc: "esc",
    emptyPrefix: "No results for “",
    emptySuffix: "”.",
    footer: {
      navigate: "navigate",
      open: "open",
      close: "close",
    },
  },
  redirectToast: {
    title: "Redirecting to the downloads page",
    sub: "Taking you to our official site…",
    stoppedTitle: "Redirect stopped",
    stoppedSub: "Browse the builds on this page.",
    goNow: "Go now",
    stop: "Stop",
  },
  notFound: {
    error404: "Error 404",
    title: "Page not found.",
    description:
      "The page you're looking for doesn't exist or has moved. Let's get you back on track.",
    community: "Community",
  },
  downloadPage: {
    eyebrow: "Download · Latest Beta",
    title: "Download FDP Client.",
    subtitle:
      "Download the latest FDP Client beta or get FDP Client Inject for ZAVZ. Both are free and open source.",
    cardTitle: "FDP Client — Latest Beta",
    cardSub: "Forge injection client · Windows, macOS & Linux",
    chipBuild: "Build",
    chipInjector: "Injector",
    chipMinecraft: "Minecraft 1.8 – 1.20.1",
    chipOnline: "● Online",
    downloads: "downloads",
    downloadBtn: "Download FDP Client",
    githubBtn: "View on GitHub",
    sourceBefore: "Source code is available on",
    sourceLink: "GitHub",
    sourceAfter:
      ". You'll be redirected to the official downloads automatically — hit ",
    stop: "Stop",
    sourceEnd: " to stay here.",
    aboutTitle: "What is FDP Client?",
    aboutBody:
      "FDP Client is a free, open-source Minecraft client that began as a replacement for LiquidBounce after it dropped 1.8.9 support. FDP Client Inject loads through ZAVZ. For new modules, bug fixes and performance updates,",
    aboutChangelog: "see everything that changed in the changelogs",
    howTitle: "How to install",
    step1: "Download the latest build with the button above.",
    step2: "Launch Minecraft (1.8 – 1.20.1) and run the FDP injector.",
    step3:
      "Pick your game instance and inject — FDP Client loads right into the running game.",
    injectTitle: "FDP Client — Inject",
    injectSub: "Loads with the ZAVZ injector",
    chipZavz: "ZAVZ",
    chipAvailable: "● Available",
    chipSoon: "Coming soon",
    injectBtn: "Download Latest Inject",
    injectSoonBtn: "Inject coming soon",
    injectGuideBtn: "Install with ZAVZ",
    injectInstallTitle: "FDP Client Inject with ZAVZ",
    sumLabel: "SHA-256",
    sumLoading: "Loading checksum…",
    sumError: "Checksum unavailable right now.",
    sumErrorLink: "See the official page",
    sumNone: "No checksum published for this build yet.",
    sumNoneLink: "See GitHub releases",
    sumPending: "Published with the first inject build.",
    sumCommit: "commit",
    scopeActionsZip: "GitHub Actions ZIP",
    scopeActionsJar: "GitHub Actions JAR",
    scopeReleaseJar: "Release JAR",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Copy failed",
    copyAriaForge: "Copy the Forge SHA-256",
    copyAriaInject: "Copy the Inject SHA-256",
  },
  juliaPage: {
    eyebrow: "Visual mod · Minecraft 1.8.9",
    title: "A new look for your Minecraft.",
    subtitle:
      "Animated skies, 3D weapons, trails and a HUD of your own. Only your screen changes, so the server doesn't need the mod.",
    downloadBtn: "Download Julia",
    works: "For PC · Forge, or Lunar Client on Windows",
    demoLabel:
      "The sky, the weapon in hand and the menu of Julia changing in a Minecraft 1.8.9 world",
    playClip: "Play preview",
    pauseClip: "Pause preview",
    downloadsTitle: "Choose your download",
    releaseTitle: "Latest release",
    releaseSub: "Recommended. One .jar for Forge and Lunar Client.",
    buildTitle: "Latest build",
    buildSub:
      "Made automatically from the newest code, before it becomes a release.",
    buildBtn: "Download latest build",
    buildsBtn: "See all builds",
    chipSame: "Same file as the release",
    copyAriaRelease: "Copy the SHA-256 of the release",
    copyAriaBuild: "Copy the SHA-256 of the latest build",
    featuresTitle: "What you can change",
    featuresText:
      "Each section is independent. Turn on only the ones you like.",
    features: [
      {
        title: "Skies",
        description:
          "35 animated skies, from liquid marble to code rain, or a picture of yours.",
      },
      {
        title: "Weapons",
        description:
          "36 weapons, smooth or as 3D pixel art, with inspects and dual wield. You can also import your own.",
      },
      {
        title: "Movement",
        description:
          "24 trails behind you and 24 effects where you land or jump.",
      },
      {
        title: "HUD",
        description:
          "Crosshair, hotbar, scoreboard, tab list, chat and nametags, plus a dynamic island with FPS, ping and time.",
      },
      {
        title: "Menu",
        description:
          "Pick a card, adjust it with sliders and see most changes in a live preview. Save presets, or send yours to a friend as a code.",
      },
    ],
    featuresMore:
      "There are also hit and kill effects, item glow, particles, motion blur, and wind, snow or fireflies around you.",
    installText:
      "The same .jar works both ways. Use only one of them at a time.",
    forgeTitle: "With Forge",
    forgeSteps: [
      "Install Java 8 and Forge 1.8.9. In the Minecraft launcher, choose Forge, open the game once and close it.",
      "Put the Julia .jar in the mods folder, inside %appdata%\\.minecraft. Updating? Delete the previous Julia .jar first.",
      "Open Forge again, join a world and press Right Shift (Right Ctrl if FDP Client is also installed), or type /zywl.",
    ],
    zavzTitle: "On Lunar Client, with ZAVZ",
    zavzSteps: [
      "Download ZAVZ and run its installer. It needs Windows.",
      "Open Lunar Client 1.8.9.",
      "In ZAVZ, click JAR, select Julia, choose the Julia .jar you downloaded and click Save selection.",
      "Click Start, then Detect, select the game and click Inject.",
      "Join a world and press Right Ctrl, or type /zywl, to open the menu.",
    ],
    installNote:
      "A new install starts with only the WaterMark on. Open a section in the menu and flip its switch to turn it on.",
    javaLink: "Download Java 8",
    forgeLink: "Download Forge 1.8.9",
    fullGuide: "Full guide on GitHub",
    troubleshooting: [
      {
        question: "The menu doesn't open",
        answer:
          "Join a world first. The key is Right Shift on Forge, and Right Ctrl on Lunar Client or with FDP Client installed. You can always type /zywl, and change the key in Options > Controls.",
      },
      {
        question: "Nothing changed after I updated",
        answer:
          "Close the game before replacing the .jar, because a running game keeps the old one. On Lunar Client, also open JAR in ZAVZ, choose the new file and click Save selection.",
      },
      {
        question: "Julia loaded twice",
        answer:
          "Use the mods folder or ZAVZ, never both.",
      },
      {
        question: "An effect doesn't show up",
        answer:
          "Check the switch at the top of its section. With OptiFine shaders on, some effects may not appear.",
      },
      {
        question: "ZAVZ shows an error",
        answer:
          "Copy the exact message and note your Lunar Client, ZAVZ and Julia versions. Send them with your bug report.",
      },
    ],
    officialLink: "Official page",
    legal:
      "Julia is not an official Minecraft product and is not associated with Mojang, Microsoft or Lunar Client.",
  },
  communityPage: {
    badge: "Community",
    heroTitle: "Where the FDP community lives.",
    heroSub:
      "Join thousands of players on Discord, follow every release and help shape the best Minecraft cheating solution.",
    joinDiscord: "Join the Discord",
    visitSite: "Visit lucas-lima.xyz",
    statMembers: "Community members",
    statUptime: "Client uptime",
    statFeedback: "Positive feedback",
    statSince: "Going strong since",
    hubTitle: "Everything FDP, in one place",
    hubSub: "Hang out, stay updated and support the project.",
  },
  changelogsPage: {
    badge: "Changelog",
    heroTitle: "Every update, release & note.",
    heroSubtitle:
      "The complete FDP Client changelog and known issues, newest first. Want the downloadable builds? Check the releases on GitHub.",
    viewOnGithub: "View on GitHub",
    changes: "changes",
    changelogTitle: "Changelog",
    changelogSub: "Every release of FDP Client, newest first.",
    issuesTitle: "Known issues & recent fixes",
    issuesSubBefore: "Tracked for",
    issuesSubAfter: "— found something else? Report it on Discord.",
    tags: {
      added: "Added",
      fixed: "Fixed",
      changed: "Changed",
      removed: "Removed",
    },
    stats: {
      latestBuild: "Latest build",
      versionsTracked: "Versions tracked",
      changesLogged: "Changes logged",
      trackedIssues: "Tracked issues",
    },
  },
  donatePage: {
    badge: "Donate & Plans",
    title: "Donations are off for now.",
    description:
      "Plans and donations are temporarily disabled while things get rebuilt. Want to support the project or get in touch? Everything lives at lucas-lima.xyz.",
    ctaLabel: "Go to lucas-lima.xyz",
  },
  legalPrivacy: {
    title: "FDP Client Privacy Policy ",
    effective: "Effective Date: 05/08/2024",
    h1: "1. Introduction",
    p1_0: "Welcome to FDP Client (\"the Platform,\" \"we,\" \"us,\" or \"our\"). We value your trust and respect your privacy. This Privacy Policy outlines the types of information we collect from users (\"you\" or \"your\") of the Platform and how we use, share, and protect that information. By using our Platform, you consent to the practices described in this Privacy Policy.",
    h2: "2. Information We Collect",
    p2_0: "1.0. Cookies: Our website uses cookies to enhance user experience and track user interactions. Cookies are small files stored on your device that contain data about your browsing behavior. We use cookies for purposes such as remembering user preferences, analyzing website traffic, and serving targeted advertisements. You can control the use of cookies through your browser settings.",
    p2_1: "1.1. Google AdSense: Our website contains advertisements served by Google AdSense. Google AdSense may collect information about your interactions with these ads to provide personalized ad experiences. Please refer to Google's Privacy Policy for more information about how they collect and use data.",
    p2_2: "1.2. Google Analytics: We use Google Analytics to analyze website traffic and gather information about user behavior. Google Analytics collects data such as your IP address, browser type, operating system, and pages visited on our website. This information helps us understand how users interact with our website and improve its functionality. Google's Privacy Policy governs the collection and use of data by Google Analytics.",
    p2_3: "1.3. Monetag: Our website contains advertisements served by Monetag. Monetag may collect information about your interactions with these ads to provide personalized ad experiences. Please refer to Monetag's Privacy Policy for more information about how they collect and use data.",
    p2_4: "1.4. Cloudflare: We utilize Cloudflare services to enhance website performance, security, and reliability. Cloudflare may collect data about your interactions with our website, such as IP addresses and device identifiers, to provide these services. Cloudflare's Privacy Policy governs the collection and use of data by Cloudflare services.",
    p2_5: "1.5. Server Logs: Our servers may automatically collect certain information when you access our website or mod, including but not limited to: Browser types and versions, Operating systems, Referrer URLs (the website from which you accessed our website), Accessed sub-websites, Date and time of access, Internet Protocol (IP) addresses, Internet Service Providers (ISPs) and other similar data and information used for security purposes, such as detecting and preventing unauthorized access or attacks on our information technology systems.",
    p2_6: "1.6. Donations: If you choose to make a donation to support our project, we may collect additional personal information from you, such as your name, address, email address, and payment details. We use this information to process your donation and communicate with you about your contribution. Payment providers may also collect and process your information in accordance with their own privacy policies.",
    h3: "3. GDPR Compliance",
    p3_0: "We are committed to complying with the General Data Protection Regulation (GDPR) and respect your rights regarding your personal data. Under the GDPR, you have the following rights:",
    p3_1: "Right to access: You have the right to request access to the personal data we hold about you.",
    p3_2: "Right to rectification: You have the right to request that we correct any inaccuracies in your personal data.",
    p3_3: "Right to erasure: You have the right to request the deletion of your personal data under certain circumstances.",
    p3_4: "Right to restrict processing: You have the right to request that we limit the processing of your personal data under certain circumstances.",
    p3_5: "Right to data portability: You have the right to request a copy of your personal data in a structured, machine-readable format.",
    p3_6: "Right to object: You have the right to object to the processing of your personal data under certain circumstances.",
    p3_7: "If you would like to exercise any of these rights or have any questions about how we process your personal data, please contact us at support@liquidbounce.net. We will respond to your request within a reasonable timeframe and in accordance with applicable data protection laws.",
    h4: "4. Information Security",
    p4_0: "We take the security of your information seriously and implement appropriate technical and organizational measures to protect it from unauthorized access, disclosure, alteration, or destruction. However, please be aware that no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee the absolute security of your information.",
    h5: "5. Changes to This Privacy Policy",
    p5_0: "We reserve the right to update or modify this Privacy Policy at any time without prior notice. Any changes to this Privacy Policy will be posted on this page, and the effective date will be updated accordingly. We encourage you to review this Privacy Policy periodically to stay informed about how we collect, use, and protect your information.",
    contactUs: "Contact Us",
    p5_1: "If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at support@liquidbounce.net. We are committed to addressing any inquiries or concerns you may have regarding your privacy and data protection rights.",
    p5_2: "By using the FDP website or mod, you acknowledge that you have read and understood this Privacy Policy and consent to the collection, use, and disclosure of your information as described herein.",
    lastUpdated: "Last Updated: 03/16/2024",
  },
  legalTos: {
    title: "FDP Terms of Service",
    section1Heading: "1. Terms",
    section1Body:
      "By accessing this site, you agree to be bound by these Terms and Conditions of Use of the site, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site. The materials contained on this site are protected by applicable copyright and trademark laws.",
    section2Heading: "2. Disclaimer",
    section2Body:
      "The materials on the FDP site are provided \"as is\". We do not offer warranties, express or implied, and hereby deny and disclaim all other warranties, including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights. Furthermore, FDP does not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on its Internet site or otherwise relating to such materials or on any sites linked to this site.",
    section3Heading: "3. Limitations",
    section3Body:
      "In no event shall FDP and its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the FDP Internet site, even if FDP or a FDP authorized representative has been notified orally or in writing of the possibility of such damage. Because some jurisdictions do not allow limitations on implied warranties, or limitations of liability for consequential or incidental damages, these limitations may not apply to you.",
    section4Heading: "4. Revisions and Errata",
    section4Body:
      "The materials displayed on the FDP site may include technical, typographical, or photographic errors. FDP does not warrant that any of the materials on its site are accurate, complete, or current. FDP may make changes to the materials contained on its site at any time without notice. However, FDP does not make any commitment to update the materials.",
    section5Heading: "5. Links",
    section5Body:
      "FDP has not reviewed all of the sites linked to its Internet site and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by FDP of the site. Use of any such linked website is at the user's own risk.",
    section6Heading: "6. Modifications to the Site's Terms of Use",
    section6Body:
      "We are aware of CCBlueX's terms and they may revise these terms of use to our site at any time without notice. By using this site, you agree to be bound by the then current version of these Terms and Conditions of Use.",
  },
  legalTerms: {
    title: "FDP Client Terms & Conditions",
    effective: "Effective Date: 05/08/2024",
    s1Heading: "1. Acceptance of These Terms",
    s1Body:
      "These Terms & Conditions (\"Terms\") form a binding agreement between you and FDP Client (\"FDP,\" \"we,\" \"us,\" or \"our\") and govern your access to and use of the FDP website, software, and related community resources (together, the \"Service\"). By downloading, installing, accessing, or using the Service you confirm that you have read, understood, and agree to be bound by these Terms. If you do not agree, you must not use the Service.",
    s2Heading: "2. Eligibility",
    s2Body:
      "You must be of legal age to form a binding contract in your jurisdiction, or have the consent of a parent or legal guardian, to use the Service. If Minecraft or a third-party server's own terms set a minimum age, you agree to comply with those as well. You are solely responsible for ensuring that your use of the Service is lawful where you live.",
    s3Heading: "3. License to Use the Software",
    s3Body:
      "FDP is a free and open-source Forge injection client. Subject to these Terms and the applicable open-source license, we grant you a personal, worldwide, royalty-free, non-exclusive, revocable license to download and use the Service for personal, non-commercial purposes. You may not sell, sublicense, rent, or otherwise commercialise the Service or present it as your own paid product. Where the source code is published, the accompanying license governs redistribution and modification.",
    s4Heading: "4. Acceptable Use & Your Responsibilities",
    s4Body:
      "FDP is provided for educational and personal use. You are solely and entirely responsible for how you choose to use it, including on any third-party game server. Many servers and platforms (such as Hypixel, CubeCraft, and others) prohibit third-party clients, and using FDP on them may result in warnings, suspensions, or permanent bans of your accounts. You accept that risk in full. You agree not to use the Service to harm others, to violate any law, or to infringe the rights of any third party.",
    s5Heading: "5. Intellectual Property",
    s5Body:
      "The FDP name, logo, designs, and original assets are the property of their respective owners and are protected by applicable copyright and trademark laws. Except for the rights expressly granted to you under the applicable open-source license, nothing in these Terms transfers any ownership of intellectual property to you. \"Minecraft\" is a trademark of Mojang Studios; FDP is not affiliated with, endorsed by, or sponsored by Mojang Studios or Microsoft.",
    s6Heading: "6. Third-Party Services & Links",
    s6Body:
      "The Service may reference or link to third-party websites, servers, or services that we do not control (for example Discord, GitHub, payment providers, or video platforms). We are not responsible for the content, policies, or practices of any third party. Your use of those services is governed by their own terms, and accessing them is at your own risk.",
    s7Heading: "7. Donations",
    s7Body:
      "All FDP products are free. Donations are entirely voluntary and are used to support continued development; certain donations may unlock cosmetic perks such as capes. Donations are handled by third-party payment providers and are subject to our Refund Policy. Making a donation does not create any additional warranty, service-level guarantee, or ownership right beyond what is described here.",
    s8Heading: "8. Disclaimer of Warranties",
    s8Body:
      "The Service is provided \"as is\" and \"as available,\" without warranties of any kind, whether express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the Service will be uninterrupted, error-free, secure, or that it will bypass any particular anti-cheat or work on any particular server or version.",
    s9Heading: "9. Limitation of Liability",
    s9Body:
      "To the maximum extent permitted by law, FDP and its contributors shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or for any loss of data, accounts, profits, or goodwill, arising out of or related to your use of (or inability to use) the Service — including account bans imposed by third-party servers — even if advised of the possibility of such damages.",
    s10Heading: "10. Indemnification",
    s10Body:
      "You agree to indemnify and hold harmless FDP and its contributors from any claims, damages, liabilities, and expenses (including reasonable legal fees) arising from your use of the Service, your violation of these Terms, or your violation of any rights of a third party.",
    s11Heading: "11. Changes to These Terms",
    s11Body:
      "We may update or modify these Terms at any time without prior notice. Any changes take effect when posted on this page, and the effective date will be updated accordingly. Your continued use of the Service after changes are posted constitutes acceptance of the revised Terms.",
    s12Heading: "12. Governing Law & Contact",
    s12Body:
      "These Terms are governed by the applicable laws of your place of residence to the extent required by mandatory consumer-protection rules, and otherwise without regard to conflict-of-law principles. If you have any questions about these Terms, please contact us at support@liquidbounce.net or through our community on Discord. By using the FDP website or software, you acknowledge that you have read and understood these Terms & Conditions and agree to be bound by them.",
    lastUpdated: "Last Updated: 03/16/2024",
  },
  legalRefund: {
    title: "FDP Client Refund Policy",
    effective: "Effective Date: 05/08/2024",
    s1Heading: "1. Overview",
    s1a: "FDP Client is completely free to download and use. We never charge for the software itself. The only payments associated with FDP are",
    s1Strong: "voluntary donations",
    s1b: "made to support continued development, some of which unlock cosmetic perks such as exclusive capes. This Refund Policy explains when and how a donation may be refunded.",
    s2Heading: "2. Nature of Digital Goods",
    s2a: "Donations and any associated cosmetic perks are digital goods that are delivered electronically and, in most cases, granted to your account or profile immediately. Because these items are intangible and made available right away, they are generally considered consumed upon delivery and are therefore",
    s2Strong: "non-refundable",
    s2b: ", except where required by applicable law or as expressly stated below.",
    s3Heading: "3. Eligibility for a Refund",
    s3: "You may request a refund of a donation if all of the following apply: (a) you submit the request within fourteen (14) days of the transaction; (b) the associated cosmetic perk or benefit has not yet been delivered, redeemed, or used; and (c) the request is not the result of a violation of our Terms & Conditions. Refunds outside of these conditions are granted only at our sole discretion.",
    s4Heading: "4. Non-Refundable Situations",
    s4: "Refunds will not be issued where: the perk has already been delivered or used; the request is made after the 14-day window; the donation was made knowingly as a gift or pure support with no associated deliverable; the request results from an account ban or penalty imposed by a third-party server (which is outside our control); or where granting a refund would breach the terms of our payment provider.",
    s5Heading: "5. How to Request a Refund",
    s5: "To request a refund, contact us at support@liquidbounce.net or open a ticket in our Discord community. Please include the email used for the donation, the approximate date and amount, the payment method, and the transaction or order ID if available. Providing accurate information helps us verify and process your request quickly.",
    s6Heading: "6. Processing Time",
    s6: "Approved refunds are processed back to the original payment method. Depending on your payment provider and bank, it may take up to 5–10 business days for the refunded amount to appear on your statement. We are not responsible for processing delays caused by the payment provider or your financial institution.",
    s7Heading: "7. Chargebacks",
    s7: "Please contact us before initiating a chargeback or payment dispute. Filing a chargeback without first reaching out may result in the revocation of any granted perks and the suspension of access to community services. We are committed to resolving legitimate refund requests fairly and promptly.",
    s8Heading: "8. Exceptions & Consumer Rights",
    s8: "Nothing in this policy is intended to limit any statutory rights you may have under applicable consumer-protection laws. Where such laws grant you a right to a refund that is broader than this policy, those laws prevail.",
    s9Heading: "9. Changes to This Policy",
    s9: "We may update this Refund Policy at any time without prior notice. Changes take effect when posted on this page, and the effective date will be updated accordingly. We encourage you to review this policy periodically.",
    s10Heading: "10. Contact",
    s10: "If you have any questions about this Refund Policy, please contact us at support@liquidbounce.net or through our Discord community. By making a donation, you acknowledge that you have read and understood this Refund Policy.",
    lastUpdated: "Last Updated: 03/16/2024",
  },
  search: {
    groupPages: "Pages",
    groupSections: "Sections",
    groupLinks: "Links",
    items: {
      home: { label: "Home", hint: "Page" },
      download: { label: "Download", hint: "Page" },
      julia: { label: "Julia", hint: "Page" },
      community: { label: "Community", hint: "Page" },
      changelogs: { label: "Changelogs", hint: "Page" },
      donate: { label: "Donate & Plans", hint: "Page" },
      privacy: { label: "Privacy policy", hint: "Legal" },
      tos: { label: "Terms of Service", hint: "Legal" },
      terms: { label: "Terms & Conditions", hint: "Legal" },
      refund: { label: "Refund policy", hint: "Legal" },
      secZavz: { label: "ZAVZ · FDP Client Inject", hint: "Home section" },
      secFeatures: { label: "Features", hint: "Home section" },
      secWhatIs: { label: "What is FDP?", hint: "Home section" },
      secShowcase: { label: "Showcase", hint: "Home section" },
      secStatistics: { label: "Statistics", hint: "Home section" },
      secPricing: { label: "Pricing", hint: "Home section" },
      secReviews: { label: "Reviews", hint: "Home section" },
      linkReleases: { label: "GitHub releases", hint: "GitHub" },
      linkSource: { label: "Source code", hint: "GitHub" },
      linkBug: { label: "Report a bug", hint: "GitHub" },
      linkDiscord: { label: "Discord server", hint: "External" },
    },
  },
};

export type Dict = typeof en;
