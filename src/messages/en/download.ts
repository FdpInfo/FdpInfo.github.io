const download = {
  title: "Download",
  lead: "Two builds of the same client, made by GitHub Actions straight from the source code. Pick the one that fits how you play.",
  forge: {
    title: "Forge",
    text: "For Minecraft Forge 1.8.9 on Windows, macOS and Linux.",
    button: "Download for Forge",
    copy: "Copy the SHA-256 of the Forge build",
  },
  inject: {
    title: "Inject",
    text: "For Lunar Client 1.8.9 with the game already open. Windows only, needs ZAVZ.",
    button: "Download Inject",
    soon: "Coming soon",
    zavz: "Download ZAVZ",
    copy: "Copy the SHA-256 of the Inject build",
  },
  steps: "How to install it",
  release: "Every release on GitHub",
  downloads: "{count} downloads on GitHub so far.",
  install: {
    title: "How to install",
    forge: "With Forge",
    forgeSteps: [
      "Install Java 8 and Forge 1.8.9. Choose Forge in the Minecraft launcher, open the game once and close it.",
      "Updating? Delete the previous FDP Client .jar first.",
      "Put the FDP Client .jar in the mods folder, inside %appdata%\\.minecraft. If you got a .zip, unzip it first.",
      "Open Forge again and press Right Shift to see the menu.",
    ],
    inject: "With ZAVZ, on Lunar Client",
    injectSteps: [
      "Download ZAVZ and open it. It needs Windows.",
      "Open Lunar Client 1.8.9 and wait for the main menu.",
      "In ZAVZ, click JAR, choose the FDP Client Inject .jar and click Save selection.",
      "Click Inject, then Inject into running Lunar, select the game and click Inject.",
      "Press Right Ctrl to see the menu.",
    ],
    java: "Download Java 8",
    forgeLink: "Download Forge 1.8.9",
    zavz: "Download ZAVZ",
    guide: "Full Lunar Client guide",
  },
  check: {
    title: "Rather use the terminal?",
    text: "Run this on the file you downloaded. The result has to be the SHA-256 shown next to that build.",
    windows: "Windows",
    unix: "macOS and Linux",
    copy: "Copy the command",
  },
  about: {
    title: "What is FDP Client?",
    text: "FDP Client is a free, open-source hacked client for Minecraft 1.8.9. It started from LiquidBounce when that project dropped 1.8.9 and grew into a client of its own, with {modules} modules, {themes} themes and a menu you can drag around. The full source code is on GitHub under the GPL-3.0 license.",
    ban: "Most public servers forbid hacked clients and can ban your account. Use it where it is allowed, or on an account you can lose.",
    changes: "See what is new",
    source: "Read the source code",
  },
};

export default download;
