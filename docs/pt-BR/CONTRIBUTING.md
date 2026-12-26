# Como contribuir
Read it in [English](../CONTRIBUTING.md)

Correções e traduções são bem-vindas. Este repositório é só o site:

| O quê | Onde |
|---|---|
| Um bug ou uma ideia para o client | [FDPClient](https://github.com/SkidderMC/FDPClient/issues) |
| Um bug no injetor | [ZAVZ](https://github.com/opZywl/Zavz/issues) |
| Um bug no mod visual | [Julia](https://github.com/opZywl/JuliaVisuals/issues) |
| Um erro no site | Um pull request aqui, ou uma mensagem no [Discord](https://discord.gg/3XRFGeqEYD) |

## Corrigir um texto ou uma tradução
Os textos ficam em [`src/messages`](../../src/messages), uma pasta por idioma e um arquivo por página. Mantenha os `{campos}` como estão, porque o site preenche cada um. Depois rode:

```bash
npm run check:messages
```

O que cada módulo faz vem do client. Para corrigir um desses textos, coloque a versão certa em [`corrections.json`](../../src/data/descriptions/corrections.json) e rode `npm run sync:client -- ../FDPClient`, ou mande a correção para o FDPClient, e ela chega no jogo também.

## Mudar o site
1. [Prepare o ambiente](../WORKSPACE.md) e leia a [arquitetura](../ARCHITECTURE.md), em inglês.
2. Trate de um assunto só em cada pull request.
3. Escreva os textos novos nos cinco idiomas.
4. Use [`asset()`](../../src/lib/asset.ts) no endereço de qualquer arquivo de `public`.
5. Confira a página no computador e no celular, com o teclado, e com o módulo Fullbright ligado.
6. Rode `npm run check:messages`, `npm run build` e `npm run check:assets`.
7. Mande imagens do que mudou.

Não mova nem renomeie nada em `public/database`, `public/pictures` e `public/cloud`: o client lê esses arquivos com o jogo aberto.

[Ambiente](../WORKSPACE.md) · [Arquitetura](../ARCHITECTURE.md) · [Licença](../../LICENSE)
