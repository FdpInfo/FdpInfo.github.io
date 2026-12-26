# Build and deployment
```bash
npm ci
npm run check:messages
npm run build
npm run check:assets
```

The build checks the types and exports the website to `out/`. To see the result as it will be published, serve that folder with any static server, for example `npx serve out`.

## GitHub Actions
| Event | Result |
|---|---|
| Pull request to `main` | Checks the translations, builds the site and looks for broken files |
| Push to `main` | Does the same and publishes to GitHub Pages |
| Manual run | Builds the chosen branch. Outside `main`, the site becomes a file to download, `fdpinfo-preview` |

The build asks GitHub for the numbers of FDPClient with the token of the workflow itself. There is no secret to set up.

GitHub Pages has to use **GitHub Actions** as its source, in the repository settings. This repository is published at the root of [fdpinfo.github.io](https://fdpinfo.github.io/). In a fork with another name, the workflow fills in `NEXT_PUBLIC_BASE_PATH` with the name of the repository, and every address follows it.

[Workflow](.github/workflows/deploy.yml) · [Runs](https://github.com/FdpInfo/FdpInfo.github.io/actions/workflows/deploy.yml) · [Workspace](docs/WORKSPACE.md)
