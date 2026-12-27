const julia = {
  title: "A new look for your Minecraft.",
  lead:
    "Animated skies, 3D weapons, trails and a HUD of your own. Only your screen changes, so the server doesn't need the mod.",
  download: "Download Julia",
  works: "For PC · Forge, or Lunar Client on Windows",
  demo:
    "The sky, the weapon in hand and the menu of Julia changing in a Minecraft 1.8.9 world",
  downloads: "Choose your download",
  release: {
    title: "Latest release",
    text: "Recommended. One .jar for Forge and Lunar Client.",
    copy: "Copy the SHA-256 of the release",
    github: "View on GitHub",
  },
  build: {
    title: "Latest build",
    text:
      "Made automatically from the newest code, before it becomes a release.",
    button: "Download latest build",
    all: "See all builds",
    same: "Same file as the release",
    copy: "Copy the SHA-256 of the latest build",
  },
  changeTitle: "What you can change",
  changeText: "Each section is independent. Turn on only the ones you like.",
  features: [
    {
      title: "Skies",
      text:
        "35 animated skies, from liquid marble to code rain, or a picture of yours.",
    },
    {
      title: "Weapons",
      text:
        "36 weapons, smooth or as 3D pixel art, with inspects and dual wield. You can also import your own.",
    },
    {
      title: "Cosmetics",
      text:
        "31 wings, 15 glasses, 14 halos and 13 capes that only you see. New: already in the latest build, coming in the next release.",
    },
    {
      title: "Movement",
      text: "24 trails behind you and 24 effects where you land or jump.",
    },
    {
      title: "Arrows and pearls",
      text:
        "20 of the trails also follow what you shoot or throw: arrows, pearls, snowballs, eggs, potions and the fishing hook. New: already in the latest build.",
    },
    {
      title: "Block outline",
      text:
        "24 looks for the block you aim at, from neon to dripping honey, that also show how close it is to breaking. New: already in the latest build.",
    },
    {
      title: "Music",
      text:
        "The island shows what is playing on Spotify, with the cover and bars that follow the sound. No login: it reads the media controls of Windows. New: already in the latest build.",
    },
    {
      title: "HUD",
      text:
        "Crosshair, hotbar, scoreboard, tab list, chat and nametags, plus a dynamic island with FPS, ping and time.",
    },
    {
      title: "Menu",
      text:
        "Pick a card, adjust it with sliders and see most changes in a live preview. Save presets, or send yours to a friend as a code.",
    },
  ],
  changeMore:
    "There are also hit and kill effects, item glow, particles, motion blur, and wind, snow or fireflies around you.",
  install: {
    title: "How to install",
    text: "The same .jar works both ways. Use only one of them at a time.",
    forge: "With Forge",
    forgeSteps: [
      "Install Java 8 and Forge 1.8.9. In the Minecraft launcher, choose Forge, open the game once and close it.",
      "Put the Julia .jar in the mods folder, inside %appdata%\\.minecraft. Updating? Delete the previous Julia .jar first.",
      "Open Forge again, join a world and press Right Shift (Right Ctrl if FDP Client is also installed), or type /zywl.",
    ],
    zavz: "On Lunar Client, with ZAVZ",
    zavzSteps: [
      "Download ZAVZ and run its installer. It needs Windows.",
      "Open Lunar Client 1.8.9.",
      "In ZAVZ, click JAR, select Julia, choose the Julia .jar you downloaded and click Save selection.",
      "Click Start, then Detect, select the game and click Inject.",
      "Join a world and press Right Ctrl, or type /zywl, to open the menu.",
    ],
    note:
      "A new install starts with only the WaterMark on. Open a section in the menu and flip its switch to turn it on.",
    java: "Download Java 8",
    forgeLink: "Download Forge 1.8.9",
    zavzLink: "Download ZAVZ",
    guide: "Full guide on GitHub",
  },
  help: {
    title: "Troubleshooting",
    items: [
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
        answer: "Use the mods folder or ZAVZ, never both.",
      },
      {
        question: "An effect doesn't show up",
        answer:
          "Check the switch at the top of its section. With OptiFine shaders on, some effects may not appear.",
      },
      {
        question: "ZAVZ shows an error",
        answer:
          "Copy the exact message and note your Lunar Client, ZAVZ and Julia versions. Send them with a [bug report for ZAVZ](zavzBug).",
      },
    ],
    bug: "Report a bug",
    community: "Ask on Discord",
    source: "Source code",
    official: "Official page",
  },
};

export default julia;
