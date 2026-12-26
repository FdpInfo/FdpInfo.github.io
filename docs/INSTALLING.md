# Installing FDP Client
Leia em [português](pt-BR/INSTALLING.md)

FDP Client runs on Minecraft 1.8.9, on Java Edition. There are two builds of the same client. Both are on the [download page](https://fdpinfo.github.io/download/), with their size, date, commit and SHA-256.

| Build | For whom | System |
|---|---|---|
| Forge | You play with Forge 1.8.9 | Windows, macOS and Linux |
| Inject | You play on Lunar Client 1.8.9 | Windows |

## Forge
1. Install [Java 8](https://www.java.com/download/) and [Forge 1.8.9](https://files.minecraftforge.net/net/minecraftforge/forge/index_1.8.9.html).
2. In the Minecraft launcher, choose Forge, open the game once and close it. That creates the `mods` folder.
3. Unzip the download and put the FDP Client `.jar` in `mods`, inside `%appdata%\.minecraft`. On macOS the folder is `~/Library/Application Support/minecraft/mods`, and on Linux it is `~/.minecraft/mods`.
4. Open Forge again and press **Right Shift** to see the menu.

Updating? Delete the previous FDP Client `.jar` first.

## Inject
1. Install [ZAVZ](https://fdpinfo.github.io/zavz/), the injector.
2. Open Lunar Client 1.8.9 and wait for the main menu.
3. In ZAVZ, click **JAR**, choose the FDP Client Inject `.jar` and click **Save selection**.
4. Click **Inject**, then **Inject into running Lunar**, select the game and click **Inject**.
5. Press **Right Ctrl** to see the menu.

The [Lunar Client guide](https://github.com/SkidderMC/FDPClient/blob/main/docs/ZAVZ.md#lunar-client-189) of FDPClient has more detail.

## Check the file
Compare the SHA-256 on the download page with the one of the file you downloaded. They have to be the same.

Use the name of the file that you downloaded:

| System | Command |
|---|---|
| Windows | `certutil -hashfile FDPClient.zip SHA256` |
| macOS and Linux | `shasum -a 256 FDPClient.zip` |

## Good to know
- Most public servers forbid hacked clients and can ban your account. Use it where it is allowed, or on an account you can lose.
- An antivirus may complain about ZAVZ: malware uses similar techniques, so injectors are often flagged. The source code of [ZAVZ](https://github.com/opZywl/Zavz) and [FDP Client](https://github.com/SkidderMC/FDPClient) is public.
- Julia, the visual mod, has its own [page and steps](https://fdpinfo.github.io/julia/).
