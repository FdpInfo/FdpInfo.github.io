const zavz = {
  title: "Load a mod while the game is open.",
  lead:
    "ZAVZ puts FDP Client or Julia into a Minecraft 1.8.9 that is already running. No mods folder and no extra profile in the launcher.",
  download: "Download ZAVZ",
  works: "Free and open source · Windows only",
  video: "ZAVZ finding Lunar Client, loading FDP Client Inject and finishing",
  featuresTitle: "From the .jar to the game",
  features: [
    {
      title: "Pick what to load",
      text:
        "Choose the .jar of FDP Client Inject or of Julia. ZAVZ checks which one it is and remembers it for next time.",
    },
    {
      title: "It finds the game",
      text:
        "Auto detect looks for Lunar Client, Badlion Client, CheatBreaker, CMCLIENT, Forge and the official Minecraft 1.8.9. The open ones show up in a list for you to choose.",
    },
    {
      title: "Or waits for it",
      text:
        "Turn on the watcher, open Lunar Client whenever you like, and FDP Client is loaded as soon as the game starts.",
    },
    {
      title: "Set it up once",
      text:
        "Choose the process and the injection method for Julia, hide your nickname while you stream and let the app close by itself at the end.",
    },
  ],
  downloads: "Choose your download",
  installer: {
    title: "Installer",
    text: "Recommended. Installs ZAVZ like any other Windows app.",
    button: "Download installer",
    copy: "Copy the SHA-256 of the installer",
  },
  portable: {
    title: "Portable",
    text: "A single .exe that opens without installing anything.",
    button: "Download portable",
    copy: "Copy the SHA-256 of the portable version",
  },
  beta: {
    title: "Latest beta",
    text: "Made automatically from the newest code, so it comes before the next version and can have bugs. The .zip has the installer and the portable .exe.",
    button: "Download latest beta",
    changes: "What changed since {version}",
    copy: "Copy the SHA-256 of the beta",
  },
  install: {
    title: "How to use it",
    fdp: "With FDP Client",
    fdpSteps: [
      "Download the Inject build of FDP Client.",
      "Open Lunar Client 1.8.9 and wait for the main menu.",
      "In ZAVZ, click JAR, choose the FDP Client Inject .jar and click Save selection.",
      "Click Inject, then Inject into running Lunar, select the game and click Inject.",
      "Press Right Ctrl to see the menu.",
    ],
    julia: "With Julia",
    juliaSteps: [
      "Download the Julia .jar.",
      "Open Lunar Client 1.8.9.",
      "In ZAVZ, click JAR, select Julia, choose its .jar and click Save selection.",
      "Click Start, then Detect, select the game and click Inject.",
      "Join a world and press Right Ctrl, or type /zywl, to open the menu.",
    ],
    getFdp: "Download FDP Client",
    getJulia: "Download Julia",
  },
  demo: {
    lead: "This window works like the real app. Click through it: nothing here is downloaded, installed or injected.",
    label: "ZAVZ window you can click",
    restart: "Start over",
    progress: "Step {step} of {total}",
    key: "Right Ctrl",
    menu: "The Julia menu open in the game",
    open: "Open",
    name: "Name",
    size: "Size",
    cancel: "Cancel",
    jar: "Click JAR to choose what ZAVZ loads.",
    first: "Choose a .jar first: click JAR.",
    folder: "Click the open folder on {name}.",
    file: "Pick the .jar you downloaded: {file}.",
    forge: "That one goes in the Forge mods folder. Click the folder again and pick the .jar with “inject” in its name.",
    save: "ZAVZ recognized the file. Click Save selection.",
    launch: "Lunar Client is open. Click {button}.",
    mode: "Click {button}.",
    scan: "ZAVZ is looking for the game.",
    list: "ZAVZ found the game. Click Inject.",
    waitFdp: "In the real app, this can take up to five minutes.",
    waitJulia: "In the real app, this can take up to 30 seconds.",
    done: "Done. Click Close and go back to the game.",
  },
  help: {
    title: "Troubleshooting",
    items: [
      {
        question: "My antivirus blocks ZAVZ",
        answer:
          "Injectors are often flagged because malware uses similar techniques. The [source code](zavz) is public, and the SHA-256 of each file is on this page, so you can [check that yours is the original](/zavz/#check).",
      },
      {
        question: "The game is not in the list",
        answer:
          "Open Minecraft 1.8.9 itself, not only the launcher, wait for the main menu and refresh the list. In this version, FDP Client Inject only loads into Lunar Client.",
      },
      {
        question: "I want to switch to the other mod",
        answer:
          "Close Minecraft and open it again before you load a different project. ZAVZ doesn't load twice into the same game.",
      },
      {
        question: "I use macOS or Linux",
        answer:
          "ZAVZ needs Windows. On other systems, use the [Forge build of FDP Client](/download/#forge) or [put the Julia .jar](/julia/#install) in the mods folder.",
      },
      {
        question: "Can I be banned?",
        answer:
          "That depends on what you load. Most public servers forbid hacked clients like FDP Client and can ban your account.",
      },
    ],
    bug: "Report a bug",
    community: "Ask on Discord",
    source: "Source code",
    official: "Official page",
  },
  legal:
    "ZAVZ is not an official Minecraft product and is not associated with Mojang, Microsoft or any of the clients it detects.",
};

export default zavz;
