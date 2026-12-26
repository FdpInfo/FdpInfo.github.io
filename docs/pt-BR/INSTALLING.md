# Como instalar o FDP Client
Read it in [English](../INSTALLING.md)

O FDP Client roda no Minecraft 1.8.9, na edição Java. São duas builds do mesmo client. As duas ficam na [página de download](https://fdpinfo.github.io/pt/download/), com tamanho, data, commit e SHA-256.

| Build | Para quem | Sistema |
|---|---|---|
| Forge | Você joga com o Forge 1.8.9 | Windows, macOS e Linux |
| Inject | Você joga no Lunar Client 1.8.9 | Windows |

## Forge
1. Instale o [Java 8](https://www.java.com/download/) e o [Forge 1.8.9](https://files.minecraftforge.net/net/minecraftforge/forge/index_1.8.9.html).
2. No launcher do Minecraft, escolha o Forge, abra o jogo uma vez e feche. Isso cria a pasta `mods`.
3. Extraia o arquivo baixado e coloque o `.jar` do FDP Client em `mods`, dentro de `%appdata%\.minecraft`. No macOS a pasta é `~/Library/Application Support/minecraft/mods`, e no Linux é `~/.minecraft/mods`.
4. Abra o Forge de novo e aperte **Shift direito** para ver o menu.

Vai atualizar? Apague antes o `.jar` anterior do FDP Client.

## Inject
1. Instale o [ZAVZ](https://fdpinfo.github.io/pt/zavz/), o injetor.
2. Abra o Lunar Client 1.8.9 e espere o menu principal.
3. No ZAVZ, clique em **JAR**, escolha o `.jar` do FDP Client Inject e clique em **Save selection**.
4. Clique em **Inject**, depois em **Inject into running Lunar**, selecione o jogo e clique em **Inject**.
5. Aperte **Ctrl direito** para ver o menu.

O [guia do Lunar Client](https://github.com/SkidderMC/FDPClient/blob/main/docs/ZAVZ.md#lunar-client-189) do FDPClient tem mais detalhes, em inglês.

## Confira o arquivo
Compare o SHA-256 da página de download com o do arquivo que você baixou. Os dois precisam ser iguais.

Use o nome do arquivo que você baixou:

| Sistema | Comando |
|---|---|
| Windows | `certutil -hashfile FDPClient.zip SHA256` |
| macOS e Linux | `shasum -a 256 FDPClient.zip` |

## Bom saber
- A maioria dos servidores públicos proíbe hacked clients e pode banir a sua conta. Use onde é permitido, ou numa conta que você possa perder.
- O antivírus pode reclamar do ZAVZ: malwares usam técnicas parecidas, então injetores costumam ser sinalizados. O código do [ZAVZ](https://github.com/opZywl/Zavz) e do [FDP Client](https://github.com/SkidderMC/FDPClient) é público.
- A Julia, o mod visual, tem a [própria página, com o passo a passo](https://fdpinfo.github.io/pt/julia/).
