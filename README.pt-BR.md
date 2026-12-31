<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/logo-dark.png">
    <img alt="skim-it" src="docs/images/logo-light.png" width="320">
  </picture>
</p>

<p align="center">
  Um Claude Code Desktop mais calmo e fácil de escanear.
  <br>
  Uma linha para cada turno de trabalho, respostas que se leem de relance e uma band que avisa quando outra sessão tem novidade.
</p>

<p align="center">
  <a href="https://github.com/LunkiBR/skim-it/actions/workflows/checks.yml"><img alt="Checagens" src="https://github.com/LunkiBR/skim-it/actions/workflows/checks.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-2f8adc"></a>
  <a href="#requisitos"><img alt="Claude Code 2.1.325 ou mais novo" src="https://img.shields.io/badge/Claude%20Code-2.1.325%2B-555"></a>
  <a href="README.md"><img alt="Read in English" src="https://img.shields.io/badge/read%20in-English-555"></a>
</p>

<p align="center">
  <a href="https://lunkibr.github.io/skim-it/"><img alt="Assistir ao filme de lançamento do skim-it, 1 minuto e 27 segundos, com som" src="https://github.com/LunkiBR/skim-it/raw/media/frames/poster.jpg" width="880"></a>
  <br>
  <sub><a href="https://lunkibr.github.io/skim-it/">Assista ao filme de lançamento</a> · 1:27 · com som, em inglês</sub>
</p>

## Por quê

Rodar cinco ou dez sessões do Claude Code ao mesmo tempo virou normal.
O Desktop mostra cada uma isolada: para saber qual está esperando por você, é preciso abrir uma por uma.
Turnos longos enterram a resposta embaixo de ferramentas e narração.
O skim-it é um mod que resolve as duas coisas.

## Instalação

No prompt de uma sessão do Claude Code:

```
/plugin install skim-it --marketplace LunkiBR/skim-it
```

Responda `y` para adicionar o marketplace e escolha o escopo.
Pelo terminal:

```bash
claude plugin install skim-it --marketplace LunkiBR/skim-it
```

Abra uma sessão nova e digite `/skim-it` para ver os ajustes.
Antes da primeira mensagem de uma sessão o mod ainda não está rodando, então a lista mostra `/skim-it:ajustes`, que abre o mesmo cartão.

### Requisitos

- Claude Code 2.1.325 ou mais novo, na aba Code do Claude Desktop.
- Feito e usado todo dia no Windows; macOS e Linux devem funcionar, mas ainda não foram testados.

Se outro mod de tema (como o `/custom-theme`) estiver ligado no mesmo projeto, os dois trocam o look a cada mensagem.
Desligue o outro nesse projeto.

### Atualizar, desligar, desinstalar

```bash
claude plugin update skim-it
claude plugin disable skim-it
claude plugin uninstall skim-it
```

Depois de atualizar, feche o Claude Desktop por completo e abra de novo: o Desktop só carrega um mod quando inicia.

Cada sessão deixa um arquivo pequeno em `~/.claude/skim-it/fleet/`; apague `~/.claude/skim-it` depois de desinstalar para não sobrar nada.

## O que muda

O skim-it não é uma barra de status.
Ele muda como o Desktop inteiro se lê, em cinco lugares:

1. [Todo o trabalho, numa linha](#todo-o-trabalho-numa-linha)
2. [Respostas que se escaneiam](#respostas-que-se-escaneiam)
3. [Uma band que só fala quando há novidade](#uma-band-que-só-fala-quando-há-novidade)
4. [Cada projeto, a sua cor](#cada-projeto-a-sua-cor)
5. [Um fundo que segue a sessão](#um-fundo-que-segue-a-sessão)

E um cartão guarda todos os ajustes: [`/skim-it`](#um-cartão-para-todos-os-ajustes).

### Todo o trabalho, numa linha

<p align="center">
  <img alt="Um turno longo de comandos, leituras e narração recolhe numa linha: trabalhou 7m 57s, 54 passos, 3 arquivos. A resposta fica à vista." src="https://github.com/LunkiBR/skim-it/raw/media/gifs/work-line.gif" width="880">
</p>

Quando o turno termina, uma linha resume todo o trabalho (comandos, leituras, narração, falhas): `Trabalhou 7m 57s · 54 passos · 3 arquivos · 1 falha ›`.
Um clique abre cada passo, e uma falha nunca some da linha.
No Desktop a linha fica logo acima da resposta e as linhas do turno ficam como o app desenha: os grupos de ferramentas e os resumos da narração do Desktop não estão ao alcance de um mod. No terminal as linhas recolhem na linha, como aqui.
Três densidades: compacto (uma linha por turno, o padrão), equilibrado (uma linha por tipo de trabalho) e detalhado (como o app desenha).

<details>
<summary>Antes, e a linha aberta</summary>
<br>
<p align="center">
  <img alt="Sem o skim-it: a resposta fica no fim de um muro de linhas de ferramenta" src="https://github.com/LunkiBR/skim-it/raw/media/frames/work-before.jpg" width="880">
  <img alt="Com o skim-it: um clique na linha lista cada passo do turno acima da resposta" src="https://github.com/LunkiBR/skim-it/raw/media/frames/work-open.jpg" width="880">
</p>
</details>

### Respostas que se escaneiam

<p align="center">
  <img alt="Uma resposta com os títulos um degrau maiores e uma régua antes da seção Tests" src="https://github.com/LunkiBR/skim-it/raw/media/frames/work-after.jpg" width="880">
</p>

Com a tipografia ligada, o mod pede ao modelo respostas longas em seções: um resumo de uma frase primeiro e um título para cada parte.
Cada título sai um degrau maior, com uma régua entre as seções; tabelas, código e listas ficam como o app desenha, e uma resposta curta fica como está.

### Uma band que só fala quando há novidade

A band fica vazia até outra sessão falhar, esperar por você ou terminar uma resposta que você não leu.
Aí ela é uma linha só, pintada na cor daquele projeto, com o projeto e uma manchete curta escrita pelo Haiku; o que pede resposta vem primeiro.
O `+N` abre a lista, com até cinco novidades e uma barra de cor em cada uma, e um clique abre a sessão.
Ela aparece só na janela em que você digitou por último, e precisa das ferramentas de sessão do Desktop: no terminal não há band.

Para dar nome e cor aos seus projetos nas notícias, crie `~/.claude/skim-it/projetos.json`:

```json
[{ "nome": "Loja", "matiz": 201, "apelidos": ["Vitrine"] }]
```

O projeto de cada sessão vem da seção dela na barra lateral, depois de um nome ou apelido no título, depois da sessão que a abriu.

### Cada projeto, a sua cor

Um look calmo e de alto contraste: cinzas tingidos, texto principal a 7:1 em toda superfície, cor só onde ela significa algo.
Cada projeto tem a sua cor e o look segue a sessão onde você digitou por último.
Vermelho, verde e âmbar nunca representam um projeto.

Escolha a cor com um clique: o cartão de ajustes tem um botão para cada uma de nove cores (verde-água, ciano, azul-céu, azul, índigo, violeta, roxo, magenta, rosa), e `/skim-it cor #4b63ce` aceita qualquer outra.
A escolha é só sua, só para aquele projeto, e fica no armazenamento do plugin: nenhum arquivo muda e não há nada para aprovar.
Ela vale mais que o arquivo de marca e funciona mesmo com "fundo segue" desligado; `auto` devolve a cor ao [arquivo de marca](#arquivo-de-marca) ou, sem ele, a um hash estável do repositório.
O motor de cor mantém as mesmas metas de contraste qualquer que seja a escolha, e as superfícies do look ganham um pouco do matiz do projeto.
O painel lateral direito (Arquivos, Alterações, Conversa paralela) mantém as cores do próprio Desktop: o tema de um mod não chega nele.

### Um fundo que segue a sessão

<p align="center">
  <img alt="Quatro fundos: a arte Nebulosa em repouso, em tons suaves do projeto, trabalhando na cor cheia do projeto, esperando você nas cores da aurora sobre um chão ameixa, e a arte Correntes trabalhando, com filamentos em diagonal nas laterais" src="https://github.com/LunkiBR/skim-it/raw/media/frames/background-art.jpg" width="880">
</p>

Atrás do vidro fosco, o fundo diz o estado da sessão de relance, legível mesmo quando a janela é pequena e os detalhes somem:

| Estado | Fundo |
|---|---|
| Repouso | Tons suaves da cor do projeto sobre uma luz leve, nem escuro nem claro |
| Trabalhando | A cor do projeto, cheia |
| Esperando você | O fundo inteiro passa para as cores da aurora (violeta, magenta, rosa, coral, pêssego) sobre um chão ameixa, igual em todo projeto |

Ele só vai para o repouso ou para a espera depois de 5 segundos firmes, e fica em trabalhando enquanto um agente em segundo plano ainda roda, então os turnos curtos entre tarefas em segundo plano não o fazem piscar.

**Arte do fundo.** Nas bordas fica uma arte em braille, os pontos de 400 colunas de braille em cinco tons da cor do projeto, com o meio da janela vazio para o texto.
Escolha no cartão de ajustes ou com `/skim-it fundo arte`: **Nebulosa** (nuvens subindo do rodapé e dos cantos, a padrão), **Correntes** (filamentos em diagonal nas laterais e no rodapé) ou **Nenhuma** (só cor e luz).
No modo claro a arte fica sobre um papel tingido da cor do projeto, em vez de branco.

**Parado, para poupar memória.** Nada no fundo se mexe: uma camada animada do tamanho da janela custava uns 15 MB a mais.
Medido num Edge sem janela em 1920×1080, o fundo simples soma uns 12 MB a uma página vazia, e a arte mais uns 36 MB (Nebulosa) ou 41 MB (Correntes), por janela que mostra o fundo.
Escolha **Nenhuma** se a memória estiver curta; a tela dividida não desenha fundo nenhum.

### Um cartão para todos os ajustes

<p align="center">
  <img alt="O cartão de ajustes do skim-it: look, fundo, tipografia, densidade do trabalho, cor do projeto, arquivo de marca, painel de sessões e idioma" src="https://github.com/LunkiBR/skim-it/raw/media/frames/settings.jpg" width="880">
</p>

Digite `/skim-it` e todos os ajustes estão num cartão; cada um também é um [comando](#comandos).
Desde a 0.4.3 o cartão também tem **Arte do fundo** (Nebulosa, Correntes, Nenhuma) e **Escolher cor** (nove cores e Automática); a imagem acima é de antes delas.

> O filme e estas imagens redesenham o Claude Code Desktop a partir do desenho e do código do próprio mod (cores e fundos), numa frota de demonstração; a band que aparece neles é a antiga.
> No app o mod desenha o mesmo layout com os componentes do próprio Desktop, então raio e tipografia seguem o seu Desktop.

## Comandos

Todo ajuste está no cartão que o `/skim-it` abre, e cada um também é um comando.
Os comandos aceitam palavras em português ou inglês (`densidade` ou `density`).

| Comando | O que faz |
|---|---|
| `/skim-it` | Abre o cartão de ajustes |
| `/skim-it:ajustes` | Também abre o cartão, e aparece na lista antes mesmo da primeira mensagem |
| `/skim-it tipografia on\|off` | Respostas em seções, com títulos maiores e régua entre elas |
| `/skim-it densidade compacto\|equilibrado\|detalhado` | Quanto do trabalho do turno fica visível |
| `/skim-it look on\|off` | O look do skim-it no Desktop |
| `/skim-it fundo segue on\|off` | O look segue o projeto da sessão onde você digitou por último |
| `/skim-it fundo arte nebulosa\|correntes\|nenhuma` | Arte em braille nas bordas do fundo, na cor do projeto (também no cartão de ajustes) |
| `/skim-it cor verde-água\|ciano\|azul-céu\|azul\|índigo\|violeta\|roxo\|magenta\|rosa\|#rrggbb\|auto` | A cor deste projeto, escolhida por você (também com um clique no cartão de ajustes); fica no armazenamento do plugin, então nenhum arquivo muda |
| `/skim-it importar` | Propõe um arquivo de marca a partir das cores do projeto; `importar aprovar` grava |
| `/skim-it idioma auto\|pt\|en` | O idioma do mod; `auto` segue o Claude Code |
| `/skim-it demo` | Mostra notícias de exemplo na band, para prints e gravações |

## Arquivo de marca

O jeito mais rápido de escolher uma cor é o cartão de ajustes (`/skim-it`): um botão por cor, e a janela inteira muda na hora. A cor que você escolhe vale mais que o arquivo de marca abaixo, e `auto` devolve a escolha a ele.

Para dar a um repositório uma cor que todos compartilham, coloque `.claude/skim-it.json` na raiz dele:

```json
{
  "tipo": "projeto",
  "marca": { "primaria": "#4b63ce", "secundaria": "#7db2ff" },
  "areas": [{ "caminho": "web/", "intensidade": "vibrante" }]
}
```

| Chave | Significado |
|---|---|
| `tipo` | `projeto` (sessões por um objetivo) ou `espaço` (sessões soltas que só dividem a pasta) |
| `marca.primaria` | A cor do projeto; vira o acento e o matiz do look |
| `marca.secundaria`, `marca.neutra` | Cores extras da marca, opcionais |
| `areas` | Caminhos que mudam a intensidade (`vibrante` ou `denso`), nunca o matiz |

O `/skim-it importar` lê a configuração do Tailwind, variáveis CSS, `tokens.json`, `package.json`, `SKILL.md` e `README.md`, propõe o arquivo com a evidência que achou e não grava nada sem a sua aprovação.

## Privacidade e o que ele executa

- **Arquivos de sessão.** Cada sessão grava um JSON pequeno em `~/.claude/skim-it/fleet/` (raiz do projeto, nome da pasta, horários) para a janela saber se é a que você está usando. Nada sai da sua máquina.
- **Prompt.** Com a tipografia ligada, no Desktop, uma nota curta vai com cada pedido seu, lida só pelo modelo, pedindo respostas em seções. Desligue a tipografia e ela para.
- **Manchetes.** Cada novidade é uma chamada curta ao Haiku, pelo acesso a modelos do próprio Claude Code, com o título da outra sessão, o começo e o fim da última resposta dela e os nomes dos seus projetos. A manchete fica no armazenamento do plugin.
- **Ferramentas do Desktop.** A lista de sessões e os últimos eventos das que têm novidade vêm das ferramentas de sessão do próprio Desktop. Sem elas não há band.
- **Processos.** `git`, só para achar a raiz do repositório da pasta da sessão. Abrir uma sessão pela band entrega um link `claude://` ao sistema.
- **Sem rede** própria e sem telemetria.

## Como funciona

O skim-it é um mod do Claude Code: um módulo de hooks em TypeScript que o motor carrega, sem DOM e sem Node.
Ele desenha por hooks de `ui.render`, aplica o look por `$.theme.set` e guarda o trabalho do turno a partir dos eventos `turn.*` e `tool.call`.
O [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) mapeia os módulos, o [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) guarda os tokens e as regras das cores e dos ícones, e o [docs/ENGINE-NOTES.md](docs/ENGINE-NOTES.md) lista o que o motor recusa e o que o Desktop desenha de fato.
A pesquisa que embasou estados e cores está em [docs/research/estados-e-cor.md](docs/research/estados-e-cor.md).

## Desenvolvimento

```bash
git clone https://github.com/LunkiBR/skim-it
cd skim-it
claude --plugin-dir .
npm test
```

Antes de um pull request, rode também `claude plugin test .`, `claude plugin validate .` e `npm run typecheck` (depois do primeiro carregamento, que grava os tipos em `.claude-plugin/types/`).
O [CONTRIBUTING.md](CONTRIBUTING.md) tem os detalhes.

## Licença

[MIT](LICENSE), exceto `hooks/make-colors.js` e `hooks/make-colors.d.ts`, que vêm do kit de autoria de plugins do Claude Code.

O skim-it é um projeto independente, sem vínculo com a Anthropic e sem endosso dela.
