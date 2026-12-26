# Contributing
Leia em [português](pt-BR/CONTRIBUTING.md)

Fixes and translations are welcome. This repository is only the website:

| What | Where |
|---|---|
| A bug or an idea for the client | [FDPClient](https://github.com/SkidderMC/FDPClient/issues) |
| A bug in the injector | [ZAVZ](https://github.com/opZywl/Zavz/issues) |
| A bug in the visual mod | [Julia](https://github.com/opZywl/JuliaVisuals/issues) |
| A mistake on the website | A pull request here, or a message on [Discord](https://discord.gg/3XRFGeqEYD) |

## Fix a text or a translation
The texts are in [`src/messages`](../src/messages), one folder per language and one file per page. Keep the `{fields}` as they are, because the site fills them in. Then run:

```bash
npm run check:messages
```

What each module does comes from the client. To correct one of those texts, add it to [`corrections.json`](../src/data/descriptions/corrections.json) and run `npm run sync:client -- ../FDPClient`, or send the fix to FDPClient, so the game gets it too.

## Change the site
1. [Set up the workspace](WORKSPACE.md) and read the [architecture](ARCHITECTURE.md).
2. Keep each pull request about one thing.
3. Write new texts in the five languages.
4. Use [`asset()`](../src/lib/asset.ts) for the address of any file in `public`.
5. Check the page on a computer and on a phone, with the keyboard, and with the Fullbright module on.
6. Run `npm run check:messages`, `npm run build` and `npm run check:assets`.
7. Send screenshots of what changed.

Don't move or rename anything in `public/database`, `public/pictures` and `public/cloud`: the client reads those files while the game is open.

[Workspace](WORKSPACE.md) · [Architecture](ARCHITECTURE.md) · [License](../LICENSE)
