# Architecture

skim-it is one hooks module for the Claude Code mod engine.
The engine loads `hooks/register.tsx` (named in `hooks/hooks.json`), runs `register(on)`, and from then on calls the hooks it registered.
There is no DOM and no Node: everything outside the module goes through `$` (state, clock, files, processes, model calls, MCP tools, theme, UI).
JSX compiles against the engine's global `h`, and the elements (`Box`, `Text`, `Button`, `Svg`, `Link`) come from `$.ui.resolve(e)`, so the same tree draws on the Desktop and, more plainly, in a terminal.

Code comments are in Portuguese; the public docs are in English.

## The rule that shapes the files

Most modules come in pairs: a **pure** file (no `$`, no engine import, tested by `scripts/check-*.mjs` in plain Node) and a **runtime** file that talks to the engine.
New logic goes into the pure side whenever it can, because the checks cannot paint the screen and the engine cannot be imported in Node.

| Area | Runtime | Pure | Check |
|---|---|---|---|
| News from other sessions | `news.ts` | `newscore.ts` | `check-news.mjs` |
| Open sessions | `fleet.ts` | `fleetcore.ts` | `check-fleet.mjs` |
| Project color | `projeto.ts`, `importar.ts` | `project.ts`, `lookgen.ts`, `importer.ts` | `check-project.mjs`, `check-look.mjs` |
| Work line | `work.tsx` | `worklog.ts` | `check-worklog.mjs` |
| Answer typography | `tipografia.tsx` | `blocks.ts` | `check-blocks.mjs` |
| Drawing | `desenhar.tsx` | `v4.ts`, `desenho.ts`, `measure.ts` | `check-v4.mjs`, `check-measure.mjs` |
| Strings | | `i18n.ts` | `check-i18n.mjs` |

## Modules

**Wiring.**
`register.tsx` registers every event the mod uses, once each: `session.start` and `session.attach` (look, command, fleet heartbeat, news), `prompt.submit` (look follows the project, this window becomes the one in use), `turn.start`, `turn.step`, `turn.complete` and `tool.call` (work line, states), `session.state` (the engine's own record: `waiting` while a prompt waits for the person is "needs you") and `tool.check` (a fallback guess, an ask still open after 5 s, until the first `session.state` arrives), `classic.Stop` (background work, where the host delivers it; background subagents also come from `$.agent.list()`), `command.run` (`/skim-it`, and `/skim-it:ajustes` from `commands/ajustes.md`, which the Desktop lists even before the session runs) and the `ui.render` hooks.
`ajustes.ts` holds what each setting does, so the command and the settings card call the same functions.

**Band.**
`band.tsx` draws the band above the prompt (`ui.render` on `AbovePrompt`), and only when another session has news: one line filled with that project's color, a question first, then the newest.
"+N" opens the list, up to five lines, each with a bar in its project's color; a click opens the session and takes its line away.
With no news the band draws nothing.
It also owns the only `ui.press` hook in the module and hands presses to `work.tsx` and `card.tsx` by key prefix (`skim-b-`, `skim-c-`, `skim-turno-`).
`card.tsx` is the settings card that `/skim-it` opens, placed in the transcript with `$.ui.place`.

**News from other sessions.**
`news.ts` asks the Desktop for its sessions every 15 s (`$.mcp.call`), only in the window you typed in last, and keeps the ones that failed, wait for you or have an answer you have not read, up to 24 hours old.
`newscore.ts` decides which are news, which project each belongs to (its sidebar section, a known name in the title, then its parent session) and in what order.
The headline comes from Haiku, once per answer, and is kept in the store; whether it is a question is decided in code, from how the answer ends, because the model invented questions.
Without the Desktop's tools (terminal, SSH) there is no news and no band.

**Open sessions.**
Each session writes `~/.claude/skim-it/fleet/<id>.json` and reads the others' (`fleet.ts`): that is how a window knows it is the one in use, and how `tom.ts` gives this session its tone among the live sessions of the project.

**Work line.**
`work.tsx` follows the turn (`turn.start`, `turn.step`, `tool.call`, `turn.complete`) and draws one line per finished turn that opens on a click: in a terminal it folds the turn's rows into that line, in the Desktop it sits above the final answer and leaves the rows as the app draws them.
`worklog.ts` keeps the turn record, the summary text and the density rules.
A running subagent's row stays visible, read from `$.agent.list()`.

**Typography.**
`tipografia.tsx` hands the final answer back to the app with its text rewritten by `blocks.ts`: `##` becomes `#`, the one native heading above body size, and the app's own rule (`---`) goes before each `##`.
The app draws the whole answer once, so size, line height, margins, tables, code and links stay native.
While typography is on in the Desktop, `register.tsx` attaches a note to each prompt at `prompt.submit` (`context`, read by the model and never shown; the text is `SECTIONS_PROMPT` in `tipografia.tsx`) asking the model to write longer answers in `##` sections, one short sentence between tool calls when the work moves on, and command descriptions in your language.

**Look and color.**
`look.ts` builds the base look, with the `style` that gives the conversation larger text, and sends it with `$.theme.set` on `session.start`, `session.attach` and each prompt.
`lookgen.ts` derives a project look from one hue with `makeColors` (`make-colors.js`, from the plugin kit).
`ambient.ts` draws the frosted background scene for the `Backdrop` hook; `palette.ts` holds its named color steps.
`braille.ts` adds the optional braille art (nebula or currents, store key `fundoArte`), coloring per project and state; the dots come ready from `arte-dados.ts`, generated by `scripts/gen-arte.mjs` (computing them in the hooks engine took seconds; `check-v4` fails if the file is stale).
`projeto.ts` finds the project root and reads `.claude/skim-it.json`; `project.ts` validates it and picks the hue (the color you chose, else the brand file, else a stable hash of the root into a palette away from red, green and amber). The chosen color lives in the plugin's store under `cor:<root>` (set by the card's buttons or `/skim-it cor`; `parseColorArg` reads names, `#rrggbb` and `auto`) and never touches a file.
`importer.ts` finds candidate brand colors in Tailwind, CSS, tokens and `SKILL.md`; `importar.ts` reads the files and writes the proposal.
`color.ts` converts OKLCH to sRGB.

**Drawing.**
`v4.ts` holds the design tokens (see [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)), and `svg()`, which writes both palettes into one SVG and lets `prefers-color-scheme` pick, since a mod cannot know whether the Desktop is light or dark.
`desenho.ts` builds the fixed-size SVG pieces (the project block and the rule of the settings card); `desenhar.tsx` turns a piece into an element with a full `alt`, and into text where there is no `Svg`.
`measure.ts` estimates text width for the pieces, because the only width the mod gets is `bodyColumns`.

**State.**
Values a drawing reads are atoms declared in `types/index.d.ts` under `PluginState`; the engine holds every `$.state` key to that contract.
`cache.ts` keeps module-level maps bounded.

## Data that leaves the module

- `~/.claude/skim-it/fleet/*.json`: one small file per live session.
- `~/.claude/skim-it/projetos.json`: read only, written by you: `[{ "nome", "matiz", "apelidos" }]`, the names and colors of your projects for the news.
- `.claude/skim-it.proposta.json` and `.claude/skim-it.json`: only on `/skim-it import` and `import approve`.
- `$.model.complete` with Haiku: one headline per piece of news, from the end of that session's last answer.
- `$.process.run`: `git` to find the repository root; a system opener for `claude://` links.
- `$.mcp.call`: the Desktop's `ccd_session_mgmt` tools (list sessions, read a session's last events).
