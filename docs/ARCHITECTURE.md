# Architecture
The website is a Next.js 15 project with the App Router, React 19 and TypeScript, exported as static files. There is no server: GitHub Pages only delivers the `out/` folder.

## Folders
| Path | What it holds |
|---|---|
| [`src/app`](../src/app) | Routes, metadata, sitemap and robots. `(en)` has the pages at the root, and `[lang]` the same pages in `/pt/`, `/es/`, `/ru/` and `/zh/` |
| [`src/views`](../src/views) | The content of each page, used by both trees |
| [`src/gui`](../src/gui) | ClickGUI, HUD, notifications, themes, SnakeGame and what each module does on the page |
| [`src/components`](../src/components) | Header, footer, search, dialogs, videos and other shared pieces |
| [`src/messages`](../src/messages) | Texts, one folder per language and one file per page |
| [`src/data`](../src/data) | Modules, themes, capes and descriptions, written by `npm run sync:client` |
| [`src/lib`](../src/lib) | Builds, changelog, GitHub numbers, languages, links, search and metadata |
| [`public/media`](../public/media) | Videos, images and icons of the site |
| [`public/options`](../public/options) | Options of every module, one file per category, written by `npm run sync:client` |

`public/database`, `public/pictures` and `public/cloud` are not part of the site. FDP Client reads them while the game is open, so their addresses can't change. The loose `.html` files in `public` keep old links working.

## Modules on the page
[`store.ts`](../src/gui/store.ts) keeps the modules that are on, the theme and the open dialog. Turning a module on does two things:

1. Its name goes into `data-mods`, on the `<html>` element. Most effects are only CSS, in the `fx` layer of [`globals.css`](../src/app/globals.css).
2. If the module needs code, its function in [`runners.ts`](../src/gui/runners.ts) runs, and returns how to undo it.

The ClickGUI with every module, the search and SnakeGame are separate files, downloaded shortly after the page opens.

A small script in the `<head>` applies the saved modules and theme before the first paint, so the page never flashes in the wrong colors.

To add a module to the page, put its name in [`live.ts`](../src/gui/live.ts), write what it does under `here` in [`common.ts`](../src/messages/en/common.ts) in the five languages, and add its CSS or its function.

## Module options
The options are the client's own, with the same names, limits and conditions. The browser downloads the file of a category only when someone opens one of its modules. The code is in [`src/gui/options`](../src/gui/options):

| File | What it does |
|---|---|
| `Options.tsx` | Draws the switches, sliders, lists and colors in the ClickGUI and on the modules page |
| `when.ts` | Decides which options show up, with the conditions read from the client |
| `values.ts` | Keeps what the visitor changed, saved in the browser |
| `acts.ts` | Lists the options that change the page, marked with a small square |
| `paint.ts` | Turns those options into CSS variables on the `<html>` element |

To make one more option change the page, add its name to `acts.ts` and read it with `given()` where the effect is drawn, or turn it into a variable in `paint.ts`.

A module can also show a live preview above its options: add it to `PREVIEWS` in `Options.tsx`. Animations does it with [`src/gui/sword`](../src/gui/sword), a small WebGL view of the sword in the hand. `poses.ts` repeats the math of the client's `Animations.kt` step by step, `mesh.ts` builds the sword from a 16×16 drawing and `hand.ts` paints it.

## HUD Designer
The home page has the client's HUD editor, with the same 20 elements, options and rules. The code is in [`src/views/home/hud`](../src/views/home/hud):

| File | What it does |
|---|---|
| `data.json` | The elements and their options, read from the client's source |
| `elements/` | Draws each element the way the client does |
| `geometry.ts` | Turns a place on the screen into the numbers that the client saves, and snaps the elements |
| `layouts.ts` | The four ready layouts. The first one is the client's default |
| `state.ts` and `save.ts` | Undo and redo, and the layout kept in the browser |

The editor only loads when the section is near.

## The skies of Julia
The page of Julia draws 14 of the mod's skies live, with WebGL. The code is in [`src/views/julia/skies`](../src/views/julia/skies):

| File | What it does |
|---|---|
| `shaders.json` | The mod's own shaders, adapted to WebGL |
| `catalog.ts` | The skies and their settings, with the same names, limits and default values as in the mod |
| `engine/` | Draws the sky and the small world in front of it |
| `preset.ts` | Writes the code that Julia's menu imports |
| `saved.ts` | Keeps the chosen sky and its settings in the browser |

The engine only loads when the section is near, and rests while nobody sees it. Without WebGL, the section shows pictures of the skies.

## Lists, colors and tooltips
The site draws its own controls, so they look like the ClickGUI on every system:

| Instead of | Use |
|---|---|
| `<select>` | [`Select`](../src/components/fields/Select.tsx) |
| `<input type="color">` | [`ColorField`](../src/components/fields/ColorField.tsx) |
| `title="Text"` | `data-tip="Text"`, shown by [`Tips.tsx`](../src/components/Tips.tsx) |
| A plain `<details>` | `<details className="fold">` |
| `<video controls>` | [`Bar`](../src/views/home/player/Bar.tsx), the player of the SkyWars video |

Lists and color pickers open above everything, follow their button when the page moves and work with the keyboard.

## Downloads
Every download button opens the official page on [lucas-lima.xyz](https://lucas-lima.xyz) after 4 seconds. The time is `SECONDS` in [`Leave.tsx`](../src/components/leave/Leave.tsx).

**Stay here** cancels the trip and lists the same files, so the visitor downloads them without leaving the site. The list comes from [`direct.ts`](../src/lib/direct.ts): the newest builds first and, if they don't answer, the newest release on GitHub.

## Themes
The 67 pairs of colors come from the client. From each pair, [`theme.ts`](../src/lib/theme.ts) derives the button shade, the text that goes on it and the accent for text on dark and light backgrounds, always with enough contrast to read.

## Client data
```bash
npm run sync:client -- ../FDPClient
```

The script reads the Kotlin source and the language files of a [FDPClient](https://github.com/SkidderMC/FDPClient) checkout and rewrites `src/data` and `public/options`. The Kotlin reader is in [`scripts/client`](../scripts/client). Texts that the client gets wrong, or doesn't translate, live in [`corrections.json`](../src/data/descriptions/corrections.json) and always win.

## Languages
- English has no prefix. On an English address, the page checks the saved language or the browser's and swaps the texts before showing them. The address of a translated page always wins.
- `?lang=pt` still works for old links.
- Every page has its own canonical address and points to its translations.

## Outside data
| Data | From | When |
|---|---|---|
| Stars, forks, commits, people and downloads | GitHub API | On each deploy, with the last known numbers as a fallback |
| Forge, Inject and Julia builds, with SHA-256 | lucas-lima.xyz | In the browser, when the page opens |
| Changelog and known issues | [`public/database`](../public/database), the same files that the client reads | On each deploy |

[Workspace](WORKSPACE.md) · [Build and deployment](../BUILD.md) · [Contributing](CONTRIBUTING.md)
