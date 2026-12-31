# Engine notes

What we learned building skim-it on Claude Code 2.1.325 and Claude Desktop, so you don't pay for it twice.
Each item was seen in practice; where a behavior may change with a new build, it says so.

## The engine scans the module before loading it

The engine reads the source before running it and refuses the **whole module** when one rule fails.
`tsc` and the Node checks catch none of these, so `claude plugin validate .` is the real gate: it reports one module error at a time, so run it until it passes.

- Atoms take literal references: `atom({ plugin: 'skim-it', key: 'git' } as const, init)`. A variable for `plugin` or `key` is refused.
- `read` and `update` only on an atom declared in the same file. Importing an atom from another file is refused; a second file that needs the same state declares the same reference with the same initial value.
- One hook without a matcher per event in the whole module (`turn.start`, `tool.call`, `ui.press`...). Other files export plain functions and the owner of the hook calls them. That is why `band.tsx` owns `ui.press` and routes presses by key prefix.
- `$` may be passed only to a `function` declaration (declared in the file or imported from a file that declares it so). `const f = ($) => ...` and a function received as a parameter are refused. That is why `tipografia.tsx` is its own file.
- No local name may be `on` (it shadows the `on` of `register`).
- Calls on `$` are spelled `$.noun.method(...)` at the call site.
- The contract `types/index.d.ts` is self-contained: types only, no `import`, no `export {}`. Hooks import their value types from `'../types'`, and every `$.state` key the module names must be declared there under `PluginState`.

## Drawing

- A `ui.render` hook never returns nothing: return an empty `Box`. With `isExpanded`, pass `next(e)` on.
- Writing `$.state` does not redraw rows that already finished drawing; `$.ui.invalidate('ui.render')` does.
- A button's `onPress` closure does not survive a redraw or a reload. Handle presses in one `ui.press` hook by the button's `key`.
- The Desktop's `Button` draws its `label` only; a plain button looks like text.
- `Box` has no per-side border. A rule is a one-line `Box` with a background, or an `Svg`.
- On the Desktop `dimColor` and the theme keys `inactive` and `subtle` draw at almost full strength over a backdrop; a raw `#hex` or `rgb()` is kept, and `light-dark()` is not. In the theme's `style`, a text color counts only over a nearly opaque `backgroundColor`.
- `style.ToolUse` reaches the app's own rows, its group headers and the spinner line, but not a hook's tree. A pill behind them was rejected on 2026-12-31: leave tool rows as the app draws them.
- `borderStyle="round"` uses the Desktop's own radius, close to 8 px.
- `backgroundColor` takes theme keys and raw colors, including translucent `#rrggbbaa`, which works in light and dark without knowing the mode.
- An `Svg` wider than its slot is **scaled down, not cropped**. Use SVG only for pieces whose size you know; let native flex and `Text wrap="truncate"` fill a line.
- The only width the mod gets is `bodyColumns`, in cells. Estimating 7 px per cell underestimates.
- A mod cannot know whether the Desktop is light or dark. SVGs carry both palettes and let `prefers-color-scheme` choose.
- On the Desktop, `Text size="heading"` renders at body size, only heavier; the visible step up is `title`.
- In a reply, `#` is the only native heading above body size (cap height 13 px against 11); `##` and `###` render at body size, bold.
- A mod's `Markdown` is not drawn like a reply: tighter line height (21.5 px against 23), about 5 px left of the reply's text, and `---` draws nothing.
- `next` with rewritten props hands a drawing back to the app. In one tree the app's own drawing of a message shows **once**: a second `next` result in the same tree is dropped on the Desktop, though `claude plugin test` accepts it.
- A command from `$.command.register` exists only once the session runs: the Desktop's new-session screen lists only commands on disk (skills, a plugin's `commands/*.md`, built-ins). A plugin command on disk is listed as `<plugin>:<name>`, and a `command.run` hook that answers it without `next` keeps its text from the model.
- `Box` `height` takes a number of cells or a percentage; `"1px"` fails the hook.
- `prompt.compose` does not reach a mod where the built-in `cc-plugin-sec-default` is seated: it runs first and sends the event past the person's plugins. A changed compose answer also waits for a new thread. To steer how the model writes, attach `context` at `prompt.submit` (read by the model, never shown).
- `Link` (`href`, `label`) opens a URL; Markdown from a mod makes only `http`, `https` and `file` links clickable.

## Turns and rows

- Rows the Desktop draws (`AssistantMessage`, `ToolGroup`, `ToolUse`) carry no turn id. `e.requestId` is the message id or the `tool_use_id`, so the work line ties rows to turns by message id, never by text.
- Long intermediate narration is drawn as a summary whose text differs from what the model wrote, and on the Desktop that summary row never reaches the `AssistantMessage` hook: a mod can neither hide nor restyle it (traced on 2026-11-15).
- Since engine 2.1.358 (seen 2026-12-31) the Desktop draws what a `ToolGroup` hook returns in place of its own header ("Ran 2 commands, read a file ›"), and `next` with `isExpanded: true`, returned alone, unfolds the group into `ToolUse` rows. Older builds did neither (traced on 2026-11-15). The live group is still the app's: it joins it to the spinner line. `isCallsOnly` arrives undefined.
- That unfolded result nested inside the mod's own tree draws nothing: return it alone.
- Thinking rows are not a render component: no mod reaches them.
- A row a hook answers with an empty `Box` still keeps its vertical gap in the transcript.
- The work line opens a list the mod draws itself, not the native rows.
- `turn.complete` carries the final visible answer, `durationMs` and `turnId`.
- `TurnDuration` and `InfoNotice` exist only in the terminal.
- A background subagent's activity may not arrive through `classic.Stop` on every host; `$.agent.list()` is the reliable source.

## Look and background

- The look sent with `$.theme.set` is **global**: with several session windows open there is one look, not one per session. Per-session identity has to live in what the mod draws.
- The look does not come back by itself on `--resume`, and at `session.start` the Desktop may not be attached yet: send it again on `session.attach` and on each prompt.
- `colors` must come from `makeColors` (`hooks/make-colors.js`, copied unchanged from the plugin kit). A `problems` line starting with "Desktop won't paint" makes the Desktop ignore the whole theme.
- A still background did not paint on Desktop 5.11492.5; a scene (a `Backdrop` hook returning an `Svg`) did. `isDrawn: false` from `$.theme.set` does not decide it.
- In a split view the Desktop asks for no `Backdrop` at all, and only the focused session gets the frosted glass. Busy illustrations fight the text there, so the background is color only.
- Two theme mods on the same project (for example `/custom-theme`) overwrite each other on every message.
- The right side pane (Files, Changes, Side chat) does not take the mod's theme on Desktop (seen 2026-11-30): with a project look whose surfaces were tinted, the window's title bar turned the tinted gray-850 (#0f1e25) while the pane stayed #272822, a color the theme does not hold at all. The context panel there is glass and shows the backdrop.

## Who needs you

- `tool.check` answering `ask` does not mean a person is asked: in auto mode the classifier decides next, and it can take longer than 5 s. A timer on it showed "approve Bash" on sessions that were working alone (seen 2026-12-02).
- `session.state` (engine 2.1.334) is the engine's record: `waiting` with `waitingFor` ('permission prompt', 'input needed', 'dialog open', 'sandbox request'...) only while a prompt waits on the person. It is raised on change only, so a session that has not run yet has sent none.

## Desktop tools

- There is no engine API to list other sessions. The Desktop's `ccd_session_mgmt` tools through `$.mcp.call` cover it: `list_sessions` gives `state` (`needs_input`, `failed`, `working`, `unread`, `idle`) and the sidebar section, `list_events` a session's last events as text.
- Never await a Desktop tool inside `session.start`, `command.run` or `ui.press`: fire it with `void` and bound it with a timeout.
- Without the Desktop (terminal, SSH) those calls fail; the mod has to work from its own files alone.
