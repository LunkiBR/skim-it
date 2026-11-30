<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/logo-dark.png">
    <img alt="skim-it" src="docs/images/logo-light.png" width="320">
  </picture>
</p>

<p align="center">
  Um Claude Code Desktop mais calmo e fácil de escanear.
  <br>
  Uma linha para cada turno de trabalho, respostas que se leem de relance e uma band que mostra todas as sessões que você roda em paralelo.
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
- `git` no PATH para a linha do Git, e o [GitHub CLI](https://cli.github.com) com login para PRs e CI (opcional).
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
Ele muda como o Desktop inteiro se lê, em sete lugares:

1. [Todo o trabalho, numa linha](#todo-o-trabalho-numa-linha)
2. [Respostas que se escaneiam](#respostas-que-se-escaneiam)
3. [Uma band acima do prompt](#uma-band-acima-do-prompt)
4. [A sessão que precisa de você vem primeiro](#a-sessão-que-precisa-de-você-vem-primeiro)
5. [Todas as sessões, por estado](#todas-as-sessões-por-estado)
6. [Cada projeto, a sua cor](#cada-projeto-a-sua-cor)
7. [Um fundo que segue a sessão](#um-fundo-que-segue-a-sessão)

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

### Uma band acima do prompt

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="docs/images/band-light.png">
    <img alt="A band do skim-it acima do prompt: o projeto, o número da sessão, o assunto e o estado, aviso da sessão que precisa de você, as outras sessões por número e estado, e a linha do Git" src="docs/images/band-dark.png" width="820">
  </picture>
</p>

- **Quem sou eu.** O projeto na cor dele, o número da sessão ("3 de 10") e um assunto automático escrito pelo Haiku.
- **O que estou fazendo.** Um ícone e uma palavra: rodando, precisa de você, em segundo plano, pronta para revisar, sem sinal, parada.
- **O resto da frota.** Todas as outras sessões do projeto por número e estado, as que esperam primeiro.
- **Git.** Branch, alterações e PR com o CI. Um clique abre um painel com os PRs abertos, os arquivos alterados e as branches recentes.

<details>
<summary>Quatro larguras, e os estados</summary>
<br>
<p align="center">
  A band cabe em quatro larguras, de uma janela larga até uma linha só na tela dividida.
  <br><br>
  <img alt="A band numa largura média" src="docs/images/band-medium.png" width="420">
  <img alt="A band numa janela estreita" src="docs/images/band-narrow.png" width="300">
  <br><br>
  <img alt="Os estados e seus ícones, mais os dez números de sessão" src="docs/images/states.png" width="300">
</p>
</details>

### A sessão que precisa de você vem primeiro

<p align="center">
  <img alt="Outra sessão precisa de uma aprovação: uma linha âmbar diz que a sessão 2 precisa de você para aprovar um Bash, com um botão que abre a sessão 2" src="https://github.com/LunkiBR/skim-it/raw/media/gifs/needs-you.gif" width="880">
</p>

Quando outra sessão do projeto espera uma aprovação ou uma resposta, uma linha âmbar diz qual e o quê, com um botão que abre a sessão.
O âmbar não é usado para mais nada, então ele sempre quer dizer você.

### Todas as sessões, por estado

<p align="center">
  <img alt="O painel de sessões: precisa de você, rodando, em segundo plano, pronta para revisar, sem sinal e parada, cada grupo com as suas sessões" src="https://github.com/LunkiBR/skim-it/raw/media/frames/panel.jpg" width="880">
</p>

O painel de sessões lista todas as sessões do projeto agrupadas por estado, com quem espera no topo, sessão mãe e filha, e um arquivamento em lote seguro das paradas há mais de 30 dias.

### Cada projeto, a sua cor

<p align="center">
  <img alt="Três bands, uma por projeto: photo-collector em verde-água, LIA Task em azul e socialdesign-staging em violeta" src="docs/images/band-per-project.png" width="820">
</p>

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

> O filme e estas imagens redesenham o Claude Code Desktop a partir do desenho e do código do próprio mod (band, cores e fundos), numa frota de demonstração como a que o `/skim-it demo` mostra, em inglês.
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
| `/skim-it painel` | Abre ou fecha o painel de sessões |
| `/skim-it fundo arte nebulosa\|correntes\|nenhuma` | Arte em braille nas bordas do fundo, na cor do projeto (também no cartão de ajustes) |
| `/skim-it cor verde-água\|ciano\|azul-céu\|azul\|índigo\|violeta\|roxo\|magenta\|rosa\|#rrggbb\|auto` | A cor deste projeto, escolhida por você (também com um clique no cartão de ajustes); fica no armazenamento do plugin, então nenhum arquivo muda |
| `/skim-it importar` | Propõe um arquivo de marca a partir das cores do projeto; `importar aprovar` grava |
| `/skim-it idioma auto\|pt\|en` | O idioma do mod; `auto` segue o Claude Code |
| `/skim-it demo` | Mostra uma frota de exemplo com sete sessões, para prints e gravações |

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
| `tipo` | `projeto` (sessões por um objetivo: band, painel, mãe e filha) ou `espaço` (sessões soltas que só dividem a pasta: só cor e assunto) |
| `marca.primaria` | A cor do projeto; vira o acento e o matiz do look |
| `marca.secundaria`, `marca.neutra` | Cores extras da marca, opcionais |
| `areas` | Caminhos que mudam a intensidade (`vibrante` ou `denso`), nunca o matiz |

O `/skim-it importar` lê a configuração do Tailwind, variáveis CSS, `tokens.json`, `package.json`, `SKILL.md` e `README.md`, propõe o arquivo com a evidência que achou e não grava nada sem a sua aprovação.

## Privacidade e o que ele executa

- **Arquivos de sessão.** Cada sessão grava um JSON pequeno em `~/.claude/skim-it/fleet/` (raiz do projeto, assunto, estado, horários) para as outras a verem. Nada sai da sua máquina.
- **Prompt.** Com a tipografia ligada, no Desktop, uma nota curta vai com cada pedido seu, lida só pelo modelo, pedindo respostas em seções. Desligue a tipografia e ela para.
- **Assunto.** O assunto automático é uma chamada curta ao Haiku por turno, pelo acesso a modelos do próprio Claude Code, com o começo do seu pedido e da resposta.
- **Ferramentas do Desktop.** Títulos, sessão mãe e arquivamento passam pelas ferramentas de sessão do próprio Desktop. No terminal ou por SSH essas chamadas falham em silêncio e a band usa só os arquivos de sessão.
- **Processos.** `git` (status, branch, estatística do diff, branches recentes) e `gh` (lista de PRs e checks), só na pasta da sessão. Abrir outra sessão entrega um link `claude://` ou `https://` ao sistema.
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
