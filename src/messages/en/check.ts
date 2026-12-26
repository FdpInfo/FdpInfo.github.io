const check = {
  title: "Check your file",
  lead: "Drop any FDP Client, Julia or ZAVZ file here and see which version it is. Your computer reads the file and nothing is uploaded.",
  slot: "Choose a file to check",
  idle: {
    name: "Empty slot",
    text: "Drag a file anywhere onto this page, or click the slot to choose one.",
    touch: "Tap the slot to choose a file.",
  },
  reading: {
    name: "Reading {name}",
    text: "Working out its SHA-256.",
  },
  release: {
    name: "{product} {version}",
    text: "Published on GitHub on {date}. It is the same file, byte for byte.",
  },
  build: {
    name: "{product}, newest build",
    text: "Made by GitHub Actions on {date}. It is the same file, byte for byte.",
  },
  unknown: {
    name: "Unknown file",
    text: "It matches none of the {count} files published so far. Delete it and download it again from this site.",
  },
  zip: "If this .jar came out of a .zip, drop the .zip instead.",
  offline: {
    name: "Could not finish checking",
    text: "Part of the version list did not load. This is the SHA-256 of {name}: try again in a moment, or compare it yourself.",
  },
  big: {
    name: "Too big",
    text: "No file of ours is over {size}.",
  },
  broken: {
    name: "Could not read {name}",
    text: "Drop one file at a time, not a folder.",
  },
  open: "See it on GitHub",
};

export default check;
