# Setting up a workspace
You need [Git](https://git-scm.com/downloads) and [Node.js 22](https://nodejs.org) or newer. The version used on GitHub is in [`.nvmrc`](../.nvmrc).

```bash
git clone https://github.com/FdpInfo/FdpInfo.github.io.git
cd FdpInfo.github.io
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). There is no database, no key and no `.env` file to fill in.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site for development |
| `npm run dev -- -p 3001` | Uses another port, when 3000 is busy |
| `npm run typecheck` | Checks the types |
| `npm run check:messages` | Makes sure that the five languages have the same texts and fields |
| `npm run build` | Exports the website to `out/` |
| `npm run check:assets` | Looks for broken references to files in `out/` |
| `npm run sync:client -- ../FDPClient` | Updates the client data from an FDPClient checkout |

## Good to know
- **Page not found:** the 404 page only shows up in the exported site. In development, Next.js shows its own error.
- **Language:** on an English address, the page follows the language saved in the browser. Use the globe in the header to change it, or open `/pt/`, `/es/`, `/ru/` or `/zh/`.
- **GitHub numbers:** without a `GITHUB_TOKEN`, GitHub limits the requests and the site shows its last known numbers.

[Architecture](ARCHITECTURE.md) · [Build and deployment](../BUILD.md) · [Contributing](CONTRIBUTING.md)
