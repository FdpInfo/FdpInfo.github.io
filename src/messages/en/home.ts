const home = {
  hero: {
    lead: "The free, open-source hacked client for Minecraft 1.8.9.",
    download: "Download",
    gui: "This menu works. Turn a module on and watch the page.",
  },
  servers: "Minecraft servers",
  stats: {
    title: "FDP Client in numbers",
    downloads: "Downloads",
    stars: "Stars",
    commits: "Commits",
    contributors: "Contributors",
  },
  numbers:
    "{downloads}\u00a0downloads, {stars}\u00a0stars and {commits}\u00a0commits by {people}\u00a0people. All of it in the open.",
  install: {
    title: "Two ways in",
    lead: "Same client, same modules. Pick the one that fits how you play.",
    forge: {
      title: "Forge",
      text: "One .jar in the mods folder.",
      steps: [
        "Install Java 8 and Forge 1.8.9, open the game once and close it.",
        "Put the .jar in the mods folder, inside %appdata%\\.minecraft. If you got a .zip, unzip it first.",
        "Open Forge again and press Right Shift.",
      ],
      button: "Get the Forge build",
    },
    inject: {
      title: "Inject",
      text: "Loads into Lunar Client while the game is open. Windows only.",
      steps: [
        "Open Lunar Client 1.8.9 and wait for the main menu.",
        "In ZAVZ, click JAR, choose the FDP Client Inject .jar and save the selection.",
        "Click Inject, then Inject into running Lunar, select the game, click Inject and press Right Ctrl.",
      ],
      button: "Get the Inject build",
      zavz: "Download ZAVZ",
    },
    guide: "Full guide",
  },
  themes: {
    title: "{count} themes",
    lead: "Every pair of colors on this wheel comes from the client. The site goes through a few on its own until you pick yours.",
    label: "Client themes",
    current: "You are wearing",
    random: "Spin the wheel",
  },
  modules: {
    title: "{count} modules",
    lead: "Point at a name to see what it does. The bright ones also work right here: click them.",
    leadTouch: "Tap a name to see what it does. The bright ones also work right here.",
    all: "Open the full list",
  },
  capes: {
    title: "{count} capes",
    lead: "They all come in the Cape Manager. Drag the player to turn it around.",
    label: "Choose a cape",
    turn: "Turn the player wearing the {name} cape",
    own: {
      title: "Try them on your own skin",
      name: "Your Minecraft name",
      wear: "Wear it",
      loading: "Looking for {name}…",
      missing: "No skin found for {name}. Check the name and try again.",
      worn: "Wearing the skin of {name}.",
      reset: "Back to the first skin",
      note: "The skin comes from mc-heads.net.",
    },
  },
  video: {
    title: "One minute of SkyWars",
    lead: "Recorded in game with FDP Client.",
    play: "Play the video",
    label: "SkyWars gameplay recorded with FDP Client",
    failed: "The video did not load. Try again.",
    controls: "Video controls",
    pause: "Pause",
    resume: "Play",
    mute: "Mute",
    sound: "Turn the sound on",
    volume: "Volume",
    full: "Full screen",
    small: "Leave full screen",
    position: "Position in the video",
    time: "{at} of {length}",
  },
  changes: {
    title: "New in {version}",
    lead: "{count} changes so far, and {total} since B4.",
    count: "{count} changes",
    all: "Read the changelog",
    get: "Get this build",
  },
  julia: {
    title: "Only here for the looks?",
    lead: "Julia is a visual mod for the same Minecraft 1.8.9: animated skies, 3D weapons, trails and a HUD of your own.",
    button: "Meet Julia",
    label: "Julia changing the sky and the weapon in Minecraft 1.8.9",
  },
  zavz: {
    title: "Game already open?",
    lead: "ZAVZ loads FDP Client or Julia into a Minecraft 1.8.9 that is already running. Free, open source and only for Windows.",
    button: "Meet ZAVZ",
    label: "ZAVZ loading FDP Client Inject into Lunar Client",
  },
  questions: {
    title: "Questions",
    items: [
      {
        question: "What is FDP Client?",
        answer:
          "A free, open-source hacked client for Minecraft 1.8.9. It started from LiquidBounce when that project dropped 1.8.9, and it is now developed on its own under the GPL-3.0 license.",
      },
      {
        question: "Which versions does it run on?",
        answer:
          "Minecraft 1.8.9. Use the [Forge build](/download/#forge) with Forge 1.8.9, or the [Inject build](/download/#inject) with [ZAVZ](/zavz/) on Lunar Client 1.8.9.",
      },
      {
        question: "Is it really free?",
        answer:
          "Yes. There is no paid version, and the full source code is [on GitHub](fdp).",
      },
      {
        question: "Can I be banned for using it?",
        answer:
          "Yes. Most public servers forbid hacked clients and can ban your account. Use it where it is allowed, or on an account you can lose.",
      },
      {
        question: "My antivirus complains about ZAVZ. Is that normal?",
        answer:
          "Injectors are often flagged because malware uses similar techniques. The source code of ZAVZ and FDP Client is public, and every build here comes with its SHA-256 so you can [check the file you downloaded](/download/#check).",
      },
      {
        question: "How do I open the menu in the game?",
        answer:
          "Right Shift with Forge, Right Ctrl with the Inject build. You can change the key inside the client.",
      },
      {
        question: "Which languages does the client speak?",
        answer:
          "The interface has English, Portuguese from Brazil and from Portugal, Russian, Bulgarian, and Simplified and Traditional Chinese.",
      },
    ],
    more: "Have more questions? Ask on",
  },
};

export default home;
